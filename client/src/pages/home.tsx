import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import FileUpload from "@/components/file-upload";
import AnalysisProgress from "@/components/analysis-progress";
import ResultsDashboard from "@/components/results-dashboard";
import Recommendations from "@/components/recommendations";
import PremiumFeatures from "@/components/premium-features";
import ResumeOptimizer from "@/components/resume-optimizer";
import ResumeEditor from "@/components/resume-editor";
import { Button } from "@/components/ui/button";
import { FileText, Zap, Shield } from "lucide-react";

export default function Home() {
  const [analysisState, setAnalysisState] = useState<"upload" | "analyzing" | "results">("upload");
  const [currentAnalysis, setCurrentAnalysis] = useState<any>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showOptimizer, setShowOptimizer] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  const handleAnalysisStart = () => {
    setAnalysisState("analyzing");
  };

  const handleAnalysisComplete = (analysis: any) => {
    setCurrentAnalysis(analysis);
    setAnalysisState("results");
  };

  const handleNewAnalysis = () => {
    setAnalysisState("upload");
    setCurrentAnalysis(null);
    setUploadedFile(null);
  };

  const handleOptimizeResume = () => {
    setShowOptimizer(true);
  };

  const handleEditResume = () => {
    setShowEditor(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onNewAnalysis={handleNewAnalysis} />
      
      {analysisState === "upload" && (
        <>
          {/* Hero Section */}
          <section className="py-16 bg-gradient-to-br from-secondary/30 to-accent/20">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Get Your Resume <span className="text-primary">ATS-Ready</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                Upload your resume and get instant feedback on ATS compatibility, formatting, and optimization suggestions to land more interviews.
              </p>
              
              <div className="max-w-2xl mx-auto">
                <FileUpload 
                  onAnalysisStart={handleAnalysisStart}
                  onAnalysisComplete={handleAnalysisComplete}
                  onFileSelected={setUploadedFile}
                />
              </div>
            </div>
          </section>

          {/* Features Overview */}
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose ATS Resume Checker?</h2>
                  <p className="text-xl text-muted-foreground">Professional-grade analysis trusted by job seekers worldwide</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-16">
                  <div className="text-center" data-testid="feature-ai-analysis">
                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <FileText className="text-primary text-3xl" size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">AI-Powered Analysis</h3>
                    <p className="text-muted-foreground">Advanced algorithms analyze your resume just like real ATS systems do.</p>
                  </div>

                  <div className="text-center" data-testid="feature-instant-results">
                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Zap className="text-primary text-3xl" size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">Instant Results</h3>
                    <p className="text-muted-foreground">Get comprehensive feedback in seconds, not hours or days.</p>
                  </div>

                  <div className="text-center" data-testid="feature-privacy-secure">
                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Shield className="text-primary text-3xl" size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">Privacy Secure</h3>
                    <p className="text-muted-foreground">Your documents are processed securely and deleted after analysis.</p>
                  </div>
                </div>

                {/* Sample Images Section */}
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-card rounded-lg overflow-hidden shadow-sm border border-border">
                    <img 
                      src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                      alt="Professional resume template layouts" 
                      className="w-full h-48 object-cover" 
                    />
                    <div className="p-6">
                      <h4 className="font-semibold text-foreground mb-2">Professional Templates</h4>
                      <p className="text-muted-foreground text-sm">Choose from ATS-optimized templates designed by experts.</p>
                    </div>
                  </div>

                  <div className="bg-card rounded-lg overflow-hidden shadow-sm border border-border">
                    <img 
                      src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                      alt="Business professionals reviewing and discussing documents in a meeting" 
                      className="w-full h-48 object-cover" 
                    />
                    <div className="p-6">
                      <h4 className="font-semibold text-foreground mb-2">Expert Validation</h4>
                      <p className="text-muted-foreground text-sm">Analysis based on real hiring manager and recruiter insights.</p>
                    </div>
                  </div>

                  <div className="bg-card rounded-lg overflow-hidden shadow-sm border border-border">
                    <img 
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                      alt="Clean, modern office workspace with laptop and organized desk setup" 
                      className="w-full h-48 object-cover" 
                    />
                    <div className="p-6">
                      <h4 className="font-semibold text-foreground mb-2">Professional Support</h4>
                      <p className="text-muted-foreground text-sm">Get help from our career experts when you need it most.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {analysisState === "analyzing" && (
        <AnalysisProgress />
      )}

      {analysisState === "results" && currentAnalysis && (
        <>
          <ResultsDashboard 
            analysis={currentAnalysis} 
            onOptimizeResume={handleOptimizeResume}
            onEditResume={handleEditResume}
          />
          <Recommendations analysis={currentAnalysis} />
          <PremiumFeatures />
        </>
      )}

      {/* Modal Components */}
      <ResumeOptimizer
        isOpen={showOptimizer}
        onClose={() => setShowOptimizer(false)}
        originalFile={uploadedFile}
        currentScore={currentAnalysis?.overallScore || 0}
      />

      <ResumeEditor
        isOpen={showEditor}
        onClose={() => setShowEditor(false)}
        analysis={currentAnalysis}
      />

      <Footer />
    </div>
  );
}
