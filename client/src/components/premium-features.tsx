import { Button } from "@/components/ui/button";
import { Crosshair, Wand2, TrendingUp } from "lucide-react";

export default function PremiumFeatures() {
  return (
    <section className="py-16 bg-background" data-testid="premium-features">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Unlock Advanced ATS Insights</h2>
            <p className="text-xl text-muted-foreground">Get detailed analysis and optimization tools with our premium features</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Job Match Analysis */}
            <div className="feature-card premium-feature bg-card rounded-xl p-8 shadow-sm border border-border transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Crosshair className="text-primary text-2xl" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Job Match Analysis</h3>
              <p className="text-muted-foreground mb-6">Compare your resume against specific job descriptions and get targeted optimization suggestions.</p>
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Match Score</span>
                  <span className="text-sm font-semibold blur-sm">87%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full blur-sm" style={{ width: '87%' }}></div>
                </div>
              </div>
              <Button 
                className="w-full bg-primary text-primary-foreground hover:opacity-90"
                data-testid="upgrade-job-match"
              >
                Upgrade to Premium
              </Button>
            </div>

            {/* Keyword Optimization */}
            <div className="feature-card premium-feature bg-card rounded-xl p-8 shadow-sm border border-border transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Wand2 className="text-primary text-2xl" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">AI Keyword Optimization</h3>
              <p className="text-muted-foreground mb-6">Get AI-powered suggestions for the most effective keywords for your industry and role.</p>
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="blur-sm">Python</span>
                    <span className="text-green-600 blur-sm">+15%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="blur-sm">Machine Learning</span>
                    <span className="text-green-600 blur-sm">+12%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="blur-sm">Data Analysis</span>
                    <span className="text-green-600 blur-sm">+8%</span>
                  </div>
                </div>
              </div>
              <Button 
                className="w-full bg-primary text-primary-foreground hover:opacity-90"
                data-testid="upgrade-keyword-optimization"
              >
                Upgrade to Premium
              </Button>
            </div>

            {/* Industry Benchmarking */}
            <div className="feature-card premium-feature bg-card rounded-xl p-8 shadow-sm border border-border transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="text-primary text-2xl" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Industry Benchmarking</h3>
              <p className="text-muted-foreground mb-6">See how your resume compares to top performers in your field and get competitive insights.</p>
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary blur-sm">Top 25%</div>
                  <div className="text-sm text-muted-foreground">in your industry</div>
                </div>
              </div>
              <Button 
                className="w-full bg-primary text-primary-foreground hover:opacity-90"
                data-testid="upgrade-benchmarking"
              >
                Upgrade to Premium
              </Button>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-primary to-green-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Optimize Your Resume?</h3>
              <p className="text-lg opacity-90 mb-6">Join thousands of job seekers who've improved their ATS scores</p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button 
                  className="px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-gray-50"
                  data-testid="start-free-trial"
                >
                  Start Free Trial
                </Button>
                <Button 
                  variant="outline"
                  className="px-8 py-4 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10"
                  data-testid="view-pricing"
                >
                  View Pricing
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
