import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { insertResumeAnalysisSchema } from "@shared/schema";
import { analyzeResume } from "../client/src/lib/analysis-engine";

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

export async function registerRoutes(app: Express): Promise<Server> {
  // Upload and analyze resume
  app.post("/api/analyze-resume", upload.single('resume'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { originalname, buffer, mimetype } = req.file;
      const userId = req.body.userId || null;

      // Analyze the resume
      const analysisResult = await analyzeResume(buffer, mimetype, originalname);
      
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

  const httpServer = createServer(app);
  return httpServer;
}
