import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, FileText, Key, List, TrendingUp } from "lucide-react";
import type { ResumeAnalysis } from "@shared/schema";

interface ResultsDashboardProps {
  analysis: ResumeAnalysis;
}

export default function ResultsDashboard({ analysis }: ResultsDashboardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreStatus = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    return "Needs Work";
  };

  const getOverallStatus = (score: number) => {
    if (score >= 80) return "Excellent ATS Compatibility";
    if (score >= 60) return "Good ATS Compatibility";
    return "Needs Improvement";
  };

  return (
    <section className="py-12 bg-background" data-testid="results-dashboard">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Your ATS Analysis Results</h2>
          <p className="text-muted-foreground">Based on comprehensive analysis of your resume</p>
        </div>

        {/* Overall Score */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-card rounded-xl p-8 shadow-sm border border-border text-center">
            <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12">
              <div className="relative">
                <div 
                  className="w-32 h-32 rounded-full flex items-center justify-center"
                  style={{
                    background: `conic-gradient(var(--primary) 0deg, var(--primary) ${analysis.overallScore * 3.6}deg, var(--muted) ${analysis.overallScore * 3.6}deg, var(--muted) 360deg)`
                  }}
                >
                  <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center">
                    <span 
                      className={`text-3xl font-bold ${getScoreColor(analysis.overallScore)}`}
                      data-testid="overall-score"
                    >
                      {analysis.overallScore}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-2">ATS Score</p>
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-semibold text-foreground mb-2">
                  {getOverallStatus(analysis.overallScore)}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {analysis.overallScore >= 80 
                    ? "Your resume shows excellent ATS compatibility with room for minor improvements."
                    : analysis.overallScore >= 60
                      ? "Your resume shows strong potential but has room for improvement in key areas."
                      : "Your resume needs significant improvements to be ATS-friendly."
                  }
                </p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    <span className="text-sm">Readable format</span>
                  </div>
                  {analysis.missingKeywords.length > 0 && (
                    <div className="flex items-center">
                      <AlertTriangle className="text-yellow-500 mr-2" size={16} />
                      <span className="text-sm">Missing keywords</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Scores */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center" data-testid="format-score-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FileText className="text-green-600 text-xl" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Format</h4>
              <div className={`text-2xl font-bold mb-1 ${getScoreColor(analysis.formatScore)}`} data-testid="format-score">
                {analysis.formatScore}
              </div>
              <p className="text-sm text-muted-foreground">{getScoreStatus(analysis.formatScore)}</p>
            </CardContent>
          </Card>

          <Card className="text-center" data-testid="keyword-score-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Key className="text-yellow-600 text-xl" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Keywords</h4>
              <div className={`text-2xl font-bold mb-1 ${getScoreColor(analysis.keywordScore)}`} data-testid="keyword-score">
                {analysis.keywordScore}
              </div>
              <p className="text-sm text-muted-foreground">{getScoreStatus(analysis.keywordScore)}</p>
            </CardContent>
          </Card>

          <Card className="text-center" data-testid="content-score-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <List className="text-blue-600 text-xl" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Content</h4>
              <div className={`text-2xl font-bold mb-1 ${getScoreColor(analysis.contentScore)}`} data-testid="content-score">
                {analysis.contentScore}
              </div>
              <p className="text-sm text-muted-foreground">{getScoreStatus(analysis.contentScore)}</p>
            </CardContent>
          </Card>

          <Card className="text-center" data-testid="impact-score-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-purple-600 text-xl" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Impact</h4>
              <div className={`text-2xl font-bold mb-1 ${getScoreColor(analysis.impactScore)}`} data-testid="impact-score">
                {analysis.impactScore}
              </div>
              <p className="text-sm text-muted-foreground">{getScoreStatus(analysis.impactScore)}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
