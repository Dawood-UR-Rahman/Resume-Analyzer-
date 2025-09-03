export interface AnalysisResult {
  overallScore: number;
  formatScore: number;
  keywordScore: number;
  contentScore: number;
  impactScore: number;
  recommendations: {
    high: Array<{
      title: string;
      description: string;
      type: string;
      keywords?: string[];
    }>;
    medium: Array<{
      title: string;
      description: string;
      type: string;
    }>;
  };
  missingKeywords: string[];
}

// Common industry keywords for ATS analysis
const commonKeywords = [
  "project management", "agile", "scrum", "leadership", "teamwork",
  "communication", "problem solving", "analytical", "strategic",
  "innovative", "results-driven", "collaboration", "optimization",
  "development", "implementation", "analysis", "planning", "execution"
];

// Simple text extraction from buffer (in real implementation, would use pdf-parse or similar)
function extractTextFromBuffer(buffer: Buffer, mimetype: string): Promise<string> {
  return new Promise((resolve) => {
    // Simulate text extraction - in real implementation, use libraries like:
    // - pdf-parse for PDFs
    // - mammoth for DOCX
    // - textract for DOC
    const simulatedText = `
      John Doe
      Software Engineer
      
      Experience:
      - Developed web applications using React and Node.js
      - Worked with team of 5 developers on various projects
      - Managed project timelines and deliverables
      - Created user interfaces and improved user experience
      
      Skills:
      JavaScript, React, Node.js, HTML, CSS, Git, MongoDB
      
      Education:
      Bachelor of Science in Computer Science
    `;
    
    // Add some delay to simulate processing
    setTimeout(() => resolve(simulatedText), 1000);
  });
}

// Analyze format compatibility
function analyzeFormat(text: string): number {
  let score = 70; // Base score
  
  // Check for standard sections
  const hasExperience = /experience|work|employment/i.test(text);
  const hasEducation = /education|degree|university/i.test(text);
  const hasSkills = /skills|technologies|competencies/i.test(text);
  
  if (hasExperience) score += 10;
  if (hasEducation) score += 10;
  if (hasSkills) score += 10;
  
  return Math.min(score, 100);
}

// Analyze keyword optimization
function analyzeKeywords(text: string): { score: number; missing: string[] } {
  const textLower = text.toLowerCase();
  const foundKeywords = commonKeywords.filter(keyword => 
    textLower.includes(keyword.toLowerCase())
  );
  
  const score = Math.round((foundKeywords.length / commonKeywords.length) * 100);
  const missing = commonKeywords.filter(keyword => 
    !textLower.includes(keyword.toLowerCase())
  ).slice(0, 8); // Return first 8 missing keywords
  
  return { score, missing };
}

// Analyze content quality
function analyzeContent(text: string): number {
  let score = 60; // Base score
  
  // Check for bullet points or structured content
  const hasBullets = /[-*•]/.test(text);
  if (hasBullets) score += 15;
  
  // Check for contact information
  const hasEmail = /@/.test(text);
  if (hasEmail) score += 10;
  
  // Check for reasonable length
  if (text.length > 500) score += 15;
  
  return Math.min(score, 100);
}

// Analyze impact and achievements
function analyzeImpact(text: string): number {
  let score = 50; // Base score
  
  // Check for quantifiable achievements (numbers, percentages)
  const hasNumbers = /\d+/.test(text);
  if (hasNumbers) score += 20;
  
  // Check for action verbs
  const actionVerbs = ['developed', 'created', 'managed', 'implemented', 'improved', 'achieved', 'led'];
  const hasActionVerbs = actionVerbs.some(verb => 
    text.toLowerCase().includes(verb)
  );
  if (hasActionVerbs) score += 20;
  
  // Check for impact words
  const impactWords = ['increased', 'decreased', 'improved', 'optimized', 'enhanced'];
  const hasImpactWords = impactWords.some(word => 
    text.toLowerCase().includes(word)
  );
  if (hasImpactWords) score += 10;
  
  return Math.min(score, 100);
}

// Generate recommendations based on analysis
function generateRecommendations(
  formatScore: number,
  keywordScore: number,
  contentScore: number,
  impactScore: number,
  missingKeywords: string[]
): AnalysisResult['recommendations'] {
  const high: AnalysisResult['recommendations']['high'] = [];
  const medium: AnalysisResult['recommendations']['medium'] = [];
  
  // High priority recommendations
  if (keywordScore < 70 && missingKeywords.length > 0) {
    high.push({
      title: "Add Industry Keywords",
      description: `Your resume is missing ${missingKeywords.length} important keywords commonly found in your target roles.`,
      type: "keywords",
      keywords: missingKeywords.slice(0, 5)
    });
  }
  
  if (impactScore < 70) {
    high.push({
      title: "Quantify Achievements",
      description: "Add specific numbers and metrics to demonstrate your impact and results.",
      type: "impact"
    });
  }
  
  // Medium priority recommendations
  if (formatScore < 80) {
    medium.push({
      title: "Improve Section Headers",
      description: "Use standard section headers that ATS systems can easily recognize.",
      type: "headers"
    });
  }
  
  if (contentScore < 80) {
    medium.push({
      title: "Bullet Point Format",
      description: "Use consistent bullet points for better readability and ATS parsing.",
      type: "bullets"
    });
  }
  
  return { high, medium };
}

// Main analysis function
export async function analyzeResume(
  buffer: Buffer,
  mimetype: string,
  fileName: string
): Promise<AnalysisResult> {
  try {
    // Extract text from the uploaded file
    const text = await extractTextFromBuffer(buffer, mimetype);
    
    // Perform various analyses
    const formatScore = analyzeFormat(text);
    const { score: keywordScore, missing: missingKeywords } = analyzeKeywords(text);
    const contentScore = analyzeContent(text);
    const impactScore = analyzeImpact(text);
    
    // Calculate overall score (weighted average)
    const overallScore = Math.round(
      (formatScore * 0.25) + 
      (keywordScore * 0.35) + 
      (contentScore * 0.20) + 
      (impactScore * 0.20)
    );
    
    // Generate recommendations
    const recommendations = generateRecommendations(
      formatScore, keywordScore, contentScore, impactScore, missingKeywords
    );
    
    return {
      overallScore,
      formatScore,
      keywordScore,
      contentScore,
      impactScore,
      recommendations,
      missingKeywords
    };
  } catch (error) {
    console.error('Analysis error:', error);
    throw new Error('Failed to analyze resume content');
  }
}
