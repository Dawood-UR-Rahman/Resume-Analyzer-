import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

interface HeaderProps {
  onNewAnalysis?: () => void;
}

export default function Header({ onNewAnalysis }: HeaderProps) {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <FileText className="text-primary-foreground text-lg" size={18} />
            </div>
            <h1 className="text-xl font-bold text-primary">ATS Resume Checker</h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Features</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Pricing</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Help</a>
          </nav>
          <div className="flex items-center space-x-3">
            {onNewAnalysis && (
              <Button 
                variant="outline" 
                onClick={onNewAnalysis}
                data-testid="button-new-analysis"
              >
                New Analysis
              </Button>
            )}
            <Button variant="ghost" className="text-primary hover:bg-accent" data-testid="button-sign-in">
              Sign In
            </Button>
            <Button className="bg-primary text-primary-foreground hover:opacity-90" data-testid="button-get-started">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
