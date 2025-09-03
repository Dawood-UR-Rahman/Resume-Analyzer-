import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  Key, 
  List, 
  TrendingUp,
  Target,
  BarChart3,
  Clock,
  Award,
  XCircle,
  CheckCircle2,
  AlertCircle,
  Eye,
  PieChart,
  Wand2,
  Download,
  Edit
} from "lucide-react";
import type { ResumeAnalysis } from "@shared/schema";

interface ResultsDashboardProps {
  analysis: ResumeAnalysis;
  onOptimizeResume?: () => void;
  onEditResume?: () => void;
}

export default function ResultsDashboard({ analysis, onOptimizeResume, onEditResume }: ResultsDashboardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreColorBg = (score: number) => {
    if (score >= 80) return "bg-green-100";
    if (score >= 60) return "bg-yellow-100";
    return "bg-red-100";
  };

  const getScoreStatus = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    return "Needs Work";
  };

  const getOverallGrade = (score: number) => {
    if (score >= 90) return "A+";
    if (score >= 85) return "A";
    if (score >= 80) return "A-";
    if (score >= 75) return "B+";
    if (score >= 70) return "B";
    if (score >= 65) return "B-";
    if (score >= 60) return "C+";
    if (score >= 55) return "C";
    return "D";
  };

  const detailed = analysis.detailedAnalysis;

  return (
    <section className="py-12 bg-background" data-testid="results-dashboard">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Award className="text-primary mr-3" size={32} />
            <h2 className="text-3xl font-bold text-foreground">Resume Analysis Report</h2>
          </div>
          <p className="text-muted-foreground text-lg">Detailed ATS compatibility assessment for <strong>{analysis.fileName}</strong></p>
          <p className="text-sm text-muted-foreground mt-2">
            Analysis completed on {new Date(analysis.createdAt!).toLocaleDateString()}
          </p>
        </div>

        {/* Overall Score Section */}
        <div className="max-w-5xl mx-auto mb-12">
          <Card className="overflow-hidden">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0">
                {/* Score Circle */}
                <div className="flex items-center space-x-8">
                  <div className="relative">
                    <div 
                      className="w-40 h-40 rounded-full flex items-center justify-center border-8 border-muted"
                      style={{
                        background: `conic-gradient(hsl(158, 60%, 45%) 0deg, hsl(158, 60%, 45%) ${analysis.overallScore * 3.6}deg, hsl(210, 20%, 90%) ${analysis.overallScore * 3.6}deg, hsl(210, 20%, 90%) 360deg)`
                      }}
                    >
                      <div className="w-28 h-28 bg-card rounded-full flex flex-col items-center justify-center shadow-sm">
                        <span 
                          className={`text-4xl font-bold ${getScoreColor(analysis.overallScore)}`}
                          data-testid="overall-score"
                        >
                          {analysis.overallScore}
                        </span>
                        <span className="text-sm text-muted-foreground font-medium">
                          Grade {getOverallGrade(analysis.overallScore)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-left">
                    <div className="flex items-center mb-3">
                      <Badge 
                        variant={analysis.overallScore >= 80 ? "default" : analysis.overallScore >= 60 ? "secondary" : "destructive"}
                        className="text-sm font-semibold"
                      >
                        {getScoreStatus(analysis.overallScore)} ATS Score
                      </Badge>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">
                      {analysis.overallScore >= 80 
                        ? "ATS Optimized Resume"
                        : analysis.overallScore >= 60
                          ? "Good Foundation, Room for Growth"
                          : "Significant Improvements Needed"
                      }
                    </h3>
                    <p className="text-muted-foreground mb-4 max-w-md">
                      {analysis.overallScore >= 80 
                        ? "Your resume demonstrates excellent ATS compatibility and is likely to pass initial screening filters."
                        : analysis.overallScore >= 60
                          ? "Your resume shows strong potential but requires targeted improvements to maximize ATS success."
                          : "Your resume needs substantial optimization to improve visibility in applicant tracking systems."
                      }
                    </p>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-foreground">{detailed.contentQuality.wordCount}</div>
                    <div className="text-sm text-muted-foreground">Words</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-foreground">{detailed.keywordAnalysis.found.length}</div>
                    <div className="text-sm text-muted-foreground">Keywords</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-foreground">{detailed.contentQuality.actionVerbsCount}</div>
                    <div className="text-sm text-muted-foreground">Action Verbs</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-foreground">{detailed.contentQuality.quantifiableAchievements}</div>
                    <div className="text-sm text-muted-foreground">Metrics</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        {analysis.overallScore < 100 && (
          <div className="max-w-5xl mx-auto mb-12">
            <Card className="bg-gradient-to-r from-primary/5 to-green-50 dark:from-primary/10 dark:to-green-950/20">
              <CardContent className="p-8">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Improve Your Resume Score</h3>
                  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                    Get an AI-optimized version of your resume with a 100% ATS compatibility score, 
                    or edit your resume with smart suggestions to improve specific sections.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                    {onOptimizeResume && (
                      <Button 
                        onClick={onOptimizeResume}
                        className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 shadow-md"
                        size="lg"
                        data-testid="button-optimize-resume"
                      >
                        <Wand2 className="mr-2" size={20} />
                        Generate 100% ATS Resume
                      </Button>
                    )}
                    {onEditResume && (
                      <Button 
                        onClick={onEditResume}
                        variant="outline"
                        className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground shadow-md"
                        size="lg"
                        data-testid="button-edit-resume"
                      >
                        <Edit className="mr-2" size={20} />
                        Edit Resume with AI Suggestions
                      </Button>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    💡 AI will analyze your content and create an optimized version with improved keywords, formatting, and ATS compatibility
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Detailed Score Breakdown */}
        <div className="max-w-6xl mx-auto mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="mr-3 text-primary" size={24} />
                Score Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-3" data-testid="format-score-details">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FileText className="text-blue-600 mr-2" size={20} />
                      <span className="font-medium">Format</span>
                    </div>
                    <span className={`text-lg font-bold ${getScoreColor(analysis.formatScore)}`}>
                      {analysis.formatScore}%
                    </span>
                  </div>
                  <Progress value={analysis.formatScore} className="h-3" />
                  <p className="text-sm text-muted-foreground">Document structure and organization</p>
                </div>

                <div className="space-y-3" data-testid="keyword-score-details">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Key className="text-yellow-600 mr-2" size={20} />
                      <span className="font-medium">Keywords</span>
                    </div>
                    <span className={`text-lg font-bold ${getScoreColor(analysis.keywordScore)}`}>
                      {analysis.keywordScore}%
                    </span>
                  </div>
                  <Progress value={analysis.keywordScore} className="h-3" />
                  <p className="text-sm text-muted-foreground">Industry-relevant keyword coverage</p>
                </div>

                <div className="space-y-3" data-testid="content-score-details">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <List className="text-purple-600 mr-2" size={20} />
                      <span className="font-medium">Content</span>
                    </div>
                    <span className={`text-lg font-bold ${getScoreColor(analysis.contentScore)}`}>
                      {analysis.contentScore}%
                    </span>
                  </div>
                  <Progress value={analysis.contentScore} className="h-3" />
                  <p className="text-sm text-muted-foreground">Content quality and completeness</p>
                </div>

                <div className="space-y-3" data-testid="impact-score-details">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <TrendingUp className="text-green-600 mr-2" size={20} />
                      <span className="font-medium">Impact</span>
                    </div>
                    <span className={`text-lg font-bold ${getScoreColor(analysis.impactScore)}`}>
                      {analysis.impactScore}%
                    </span>
                  </div>
                  <Progress value={analysis.impactScore} className="h-3" />
                  <p className="text-sm text-muted-foreground">Quantified achievements and results</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ATS Compatibility Check */}
        <div className="max-w-6xl mx-auto mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="mr-3 text-primary" size={24} />
                ATS Compatibility Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Strengths */}
                <div>
                  <h4 className="font-semibold text-green-600 mb-4 flex items-center">
                    <CheckCircle2 className="mr-2" size={20} />
                    Strengths ({detailed.atsCompatibility.strengths.length})
                  </h4>
                  <div className="space-y-3">
                    {detailed.atsCompatibility.strengths.map((strength, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle className="text-green-500 mr-3 mt-0.5 flex-shrink-0" size={16} />
                        <span className="text-sm text-foreground">{strength}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Issues */}
                <div>
                  <h4 className="font-semibold text-red-600 mb-4 flex items-center">
                    <XCircle className="mr-2" size={20} />
                    Issues to Address ({detailed.atsCompatibility.issues.length})
                  </h4>
                  <div className="space-y-3">
                    {detailed.atsCompatibility.issues.map((issue, index) => (
                      <div key={index} className="flex items-start">
                        <AlertCircle className="text-red-500 mr-3 mt-0.5 flex-shrink-0" size={16} />
                        <span className="text-sm text-foreground">{issue}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Format Analysis */}
        <div className="max-w-6xl mx-auto mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Eye className="mr-3 text-primary" size={24} />
                Format & Structure Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                    detailed.formatChecks.hasStandardSections ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {detailed.formatChecks.hasStandardSections ? (
                      <CheckCircle className="text-green-600" size={24} />
                    ) : (
                      <XCircle className="text-red-600" size={24} />
                    )}
                  </div>
                  <h4 className="font-medium text-sm text-foreground mb-1">Standard Sections</h4>
                  <p className="text-xs text-muted-foreground">
                    {detailed.formatChecks.hasStandardSections ? "Complete" : "Missing"}
                  </p>
                </div>

                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                    detailed.formatChecks.hasContactInfo ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {detailed.formatChecks.hasContactInfo ? (
                      <CheckCircle className="text-green-600" size={24} />
                    ) : (
                      <XCircle className="text-red-600" size={24} />
                    )}
                  </div>
                  <h4 className="font-medium text-sm text-foreground mb-1">Contact Info</h4>
                  <p className="text-xs text-muted-foreground">
                    {detailed.formatChecks.hasContactInfo ? "Present" : "Missing"}
                  </p>
                </div>

                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                    detailed.formatChecks.hasProperHeadings ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {detailed.formatChecks.hasProperHeadings ? (
                      <CheckCircle className="text-green-600" size={24} />
                    ) : (
                      <XCircle className="text-red-600" size={24} />
                    )}
                  </div>
                  <h4 className="font-medium text-sm text-foreground mb-1">Proper Headings</h4>
                  <p className="text-xs text-muted-foreground">
                    {detailed.formatChecks.hasProperHeadings ? "Optimized" : "Needs Work"}
                  </p>
                </div>

                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                    detailed.formatChecks.hasBulletPoints ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {detailed.formatChecks.hasBulletPoints ? (
                      <CheckCircle className="text-green-600" size={24} />
                    ) : (
                      <XCircle className="text-red-600" size={24} />
                    )}
                  </div>
                  <h4 className="font-medium text-sm text-foreground mb-1">Bullet Points</h4>
                  <p className="text-xs text-muted-foreground">
                    {detailed.formatChecks.hasBulletPoints ? "Used" : "Missing"}
                  </p>
                </div>

                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${getScoreColorBg(detailed.formatChecks.readabilityScore)}`}>
                    <PieChart className={`${getScoreColor(detailed.formatChecks.readabilityScore)}`} size={24} />
                  </div>
                  <h4 className="font-medium text-sm text-foreground mb-1">Readability</h4>
                  <p className="text-xs text-muted-foreground">{detailed.formatChecks.readabilityScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Keyword Analysis */}
        <div className="max-w-6xl mx-auto mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <Key className="mr-3 text-primary" size={24} />
                  Keyword Optimization
                </div>
                <Badge variant="outline" className="text-sm">
                  {detailed.keywordAnalysis.density}% density
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Found Keywords */}
                <div>
                  <h4 className="font-semibold text-green-600 mb-4 flex items-center">
                    <CheckCircle className="mr-2" size={18} />
                    Found Keywords ({detailed.keywordAnalysis.found.length})
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {detailed.keywordAnalysis.found.slice(0, 12).map((keyword, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="bg-green-100 text-green-800 hover:bg-green-200"
                        data-testid={`found-keyword-${index}`}
                      >
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                  {detailed.keywordAnalysis.found.length > 12 && (
                    <p className="text-sm text-muted-foreground">
                      +{detailed.keywordAnalysis.found.length - 12} more keywords found
                    </p>
                  )}
                </div>

                {/* Missing Keywords */}
                <div>
                  <h4 className="font-semibold text-red-600 mb-4 flex items-center">
                    <AlertTriangle className="mr-2" size={18} />
                    Missing Keywords ({detailed.keywordAnalysis.missing.length})
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {detailed.keywordAnalysis.missing.slice(0, 8).map((keyword, index) => (
                      <Badge 
                        key={index} 
                        variant="outline" 
                        className="border-red-300 text-red-700 hover:bg-red-50"
                        data-testid={`missing-keyword-${index}`}
                      >
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <h5 className="font-medium text-foreground mb-2">Quick Wins:</h5>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {detailed.keywordAnalysis.suggestions.slice(0, 3).map((suggestion, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-primary mr-1">•</span>
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Quality Analysis */}
        <div className="max-w-6xl mx-auto mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="mr-3 text-primary" size={24} />
                Content Quality Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {detailed.contentQuality.wordCount}
                  </div>
                  <div className="text-sm font-medium text-foreground mb-1">Word Count</div>
                  <div className="text-xs text-muted-foreground">
                    {detailed.contentQuality.wordCount > 400 ? "Optimal length" : "Consider expanding"}
                  </div>
                </div>

                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {detailed.contentQuality.readingLevel}
                  </div>
                  <div className="text-sm font-medium text-foreground mb-1">Reading Level</div>
                  <div className="text-xs text-muted-foreground">Professional clarity</div>
                </div>

                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {detailed.contentQuality.actionVerbsCount}
                  </div>
                  <div className="text-sm font-medium text-foreground mb-1">Action Verbs</div>
                  <div className="text-xs text-muted-foreground">
                    {detailed.contentQuality.actionVerbsCount > 5 ? "Strong usage" : "Add more"}
                  </div>
                </div>

                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {detailed.contentQuality.quantifiableAchievements}
                  </div>
                  <div className="text-sm font-medium text-foreground mb-1">Metrics</div>
                  <div className="text-xs text-muted-foreground">
                    {detailed.contentQuality.quantifiableAchievements > 3 ? "Well quantified" : "Add numbers"}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Items Summary */}
        <div className="max-w-6xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="mr-3 text-primary" size={24} />
                Next Steps to Improve Your Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                {/* Immediate Actions */}
                <div>
                  <h4 className="font-semibold text-red-600 mb-4">🚨 Fix Immediately</h4>
                  <div className="space-y-3">
                    {analysis.recommendations.high.slice(0, 3).map((rec, index) => (
                      <div key={index} className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                        <h5 className="font-medium text-foreground text-sm mb-1">{rec.title}</h5>
                        <p className="text-xs text-muted-foreground">{rec.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Improvements */}
                <div>
                  <h4 className="font-semibold text-yellow-600 mb-4">⚡ Quick Wins</h4>
                  <div className="space-y-3">
                    {analysis.recommendations.medium.slice(0, 3).map((rec, index) => (
                      <div key={index} className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                        <h5 className="font-medium text-foreground text-sm mb-1">{rec.title}</h5>
                        <p className="text-xs text-muted-foreground">{rec.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Long-term Goals */}
                <div>
                  <h4 className="font-semibold text-blue-600 mb-4">🎯 Long-term Goals</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <h5 className="font-medium text-foreground text-sm mb-1">Keyword Optimization</h5>
                      <p className="text-xs text-muted-foreground">Increase keyword density to 3-5% for better visibility</p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <h5 className="font-medium text-foreground text-sm mb-1">Impact Metrics</h5>
                      <p className="text-xs text-muted-foreground">Add 5-7 quantified achievements with specific numbers</p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <h5 className="font-medium text-foreground text-sm mb-1">Professional Polish</h5>
                      <p className="text-xs text-muted-foreground">Enhance formatting and visual appeal</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}