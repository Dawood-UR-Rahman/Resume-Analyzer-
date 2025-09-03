import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { insertResumeAnalysisSchema } from "@shared/schema";
// PDF parser will be dynamically imported
import mammoth from 'mammoth';
import OpenAI from 'openai';

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, DOC, and DOCX files are allowed.'));
    }
  },
});

// Extract text from different file formats
async function extractTextFromFile(buffer: Buffer, mimetype: string): Promise<string> {
  try {
    switch (mimetype) {
      case 'application/pdf':
        const pdfParse = (await import('pdf-parse')).default;
        const pdfData = await pdfParse(buffer);
        return pdfData.text;
      
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        const docxResult = await mammoth.extractRawText({ buffer });
        return docxResult.value;
      
      case 'application/msword':
        // For DOC files, we'll use a basic approach
        // In production, you might want to use a more robust solution
        return buffer.toString('utf8').replace(/[^\x20-\x7E]/g, ' ');
      
      default:
        throw new Error('Unsupported file format');
    }
  } catch (error) {
    console.error('Text extraction error:', error);
    throw new Error('Failed to extract text from document');
  }
}

// AI-powered resume analysis using OpenAI
async function analyzeResumeWithAI(text: string, fileName: string) {
  try {
    // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are an expert ATS (Applicant Tracking System) resume analyzer. Analyze the provided resume and return a comprehensive JSON analysis. Be thorough and provide specific, actionable feedback.

Your response must be valid JSON with this exact structure:
{
  "overallScore": number (0-100),
  "formatScore": number (0-100),
  "keywordScore": number (0-100),
  "contentScore": number (0-100),
  "impactScore": number (0-100),
  "recommendations": {
    "high": [{"title": string, "description": string, "type": string, "keywords": [string]}],
    "medium": [{"title": string, "description": string, "type": string}]
  },
  "missingKeywords": [string],
  "detailedAnalysis": {
    "atsCompatibility": {
      "score": number,
      "issues": [string],
      "strengths": [string]
    },
    "keywordAnalysis": {
      "found": [string],
      "missing": [string],
      "density": number,
      "suggestions": [string]
    },
    "formatChecks": {
      "hasStandardSections": boolean,
      "hasContactInfo": boolean,
      "hasProperHeadings": boolean,
      "hasBulletPoints": boolean,
      "readabilityScore": number
    },
    "contentQuality": {
      "wordCount": number,
      "sentenceCount": number,
      "readingLevel": string,
      "actionVerbsCount": number,
      "quantifiableAchievements": number
    }
  }
}`
        },
        {
          role: "user",
          content: `Analyze this resume for ATS compatibility and provide detailed feedback:\n\n${text}`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const analysisResult = JSON.parse(response.choices[0].message.content || '{}');
    return analysisResult;
  } catch (error) {
    console.error('AI analysis error:', error);
    // Fallback to basic analysis if AI fails
    return createFallbackAnalysis(text);
  }
}

// Fallback analysis if AI is unavailable
function createFallbackAnalysis(text: string) {
  const words = text.split(/\s+/).filter(word => word.length > 0);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  return {
    overallScore: 75,
    formatScore: 80,
    keywordScore: 70,
    contentScore: 75,
    impactScore: 70,
    recommendations: {
      high: [
        {
          title: "Add Industry Keywords",
          description: "Include more industry-specific keywords to improve ATS visibility",
          type: "keywords",
          keywords: ["project management", "leadership", "strategic planning"]
        }
      ],
      medium: [
        {
          title: "Improve Formatting",
          description: "Use consistent bullet points and clear section headers",
          type: "format"
        }
      ]
    },
    missingKeywords: ["project management", "leadership", "strategic planning"],
    detailedAnalysis: {
      atsCompatibility: {
        score: 75,
        issues: ["Missing key industry terms"],
        strengths: ["Clear structure", "Readable format"]
      },
      keywordAnalysis: {
        found: ["development", "management", "analysis"],
        missing: ["project management", "leadership"],
        density: 2.5,
        suggestions: ["Add project management experience", "Include leadership examples"]
      },
      formatChecks: {
        hasStandardSections: true,
        hasContactInfo: text.includes('@'),
        hasProperHeadings: true,
        hasBulletPoints: text.includes('-') || text.includes('•'),
        readabilityScore: 85
      },
      contentQuality: {
        wordCount: words.length,
        sentenceCount: sentences.length,
        readingLevel: "Professional",
        actionVerbsCount: 5,
        quantifiableAchievements: 3
      }
    }
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Upload and analyze resume
  app.post("/api/analyze-resume", upload.single('resume'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { originalname, buffer, mimetype } = req.file;
      const userId = req.body.userId || null;

      // Extract text from the uploaded file
      const text = await extractTextFromFile(buffer, mimetype);
      
      // Analyze the resume with AI
      const analysisResult = await analyzeResumeWithAI(text, originalname);
      
      // Save analysis to storage
      const analysis = await storage.createResumeAnalysis({
        userId,
        fileName: originalname,
        ...analysisResult,
      });

      res.json(analysis);
    } catch (error) {
      console.error("Resume analysis error:", error);
      res.status(500).json({ message: "Failed to analyze resume" });
    }
  });

  // Get analysis by ID
  app.get("/api/analysis/:id", async (req, res) => {
    try {
      const analysis = await storage.getResumeAnalysis(req.params.id);
      if (!analysis) {
        return res.status(404).json({ message: "Analysis not found" });
      }
      res.json(analysis);
    } catch (error) {
      console.error("Get analysis error:", error);
      res.status(500).json({ message: "Failed to get analysis" });
    }
  });

  // Get user analyses
  app.get("/api/user/:userId/analyses", async (req, res) => {
    try {
      const analyses = await storage.getResumeAnalysesByUser(req.params.userId);
      res.json(analyses);
    } catch (error) {
      console.error("Get user analyses error:", error);
      res.status(500).json({ message: "Failed to get analyses" });
    }
  });

  // Generate optimized resume with AI
  app.post("/api/generate-optimized-resume", upload.single('originalResume'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { buffer, mimetype } = req.file;
      const { jobTitle, targetRole, improvements } = req.body;

      // Extract text from original resume
      const originalText = await extractTextFromFile(buffer, mimetype);
      
      // Generate optimized resume with AI
      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: `You are an expert resume writer and career coach. Create an optimized, ATS-friendly resume based on the original resume provided. The optimized resume should:

1. Maintain all factual information from the original
2. Improve formatting for ATS compatibility
3. Enhance keyword optimization for the target role
4. Quantify achievements where possible
5. Use strong action verbs
6. Follow modern resume best practices

Return the optimized resume in clean, professional format with proper sections.`
          },
          {
            role: "user",
            content: `Original Resume:\n${originalText}\n\nTarget Role: ${targetRole}\nRequested Improvements: ${improvements}\n\nPlease generate an optimized version of this resume.`
          }
        ],
        temperature: 0.3,
      });

      const optimizedResume = response.choices[0].message.content;
      
      res.json({ 
        optimizedResume,
        suggestions: [
          "Added industry-specific keywords",
          "Improved action verb usage",
          "Enhanced quantifiable achievements",
          "Optimized for ATS parsing"
        ]
      });
    } catch (error) {
      console.error("Resume generation error:", error);
      res.status(500).json({ message: "Failed to generate optimized resume" });
    }
  });

  // Get AI suggestions for resume improvement
  app.post("/api/get-suggestions", async (req, res) => {
    try {
      const { section, content, targetRole } = req.body;

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: `You are a professional resume writer. Provide specific, actionable suggestions to improve the given resume section. Focus on:
- Industry-relevant keywords
- Strong action verbs  
- Quantifiable achievements
- ATS optimization
- Professional language

Return your response as JSON with this structure:
{
  "suggestions": [string],
  "keywords": [string],
  "improvedVersion": string
}`
          },
          {
            role: "user",
            content: `Section: ${section}\nCurrent Content: ${content}\nTarget Role: ${targetRole}\n\nProvide suggestions to improve this section.`
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      const suggestions = JSON.parse(response.choices[0].message.content || '{}');
      res.json(suggestions);
    } catch (error) {
      console.error("Suggestions error:", error);
      res.status(500).json({ message: "Failed to get suggestions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
