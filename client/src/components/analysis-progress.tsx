import { useEffect, useState } from "react";
import { Cog, Check, Clock } from "lucide-react";

const progressSteps = [
  { id: 1, label: "Parsing resume content", duration: 1000 },
  { id: 2, label: "Analyzing formatting", duration: 1500 },
  { id: 3, label: "Checking ATS compatibility", duration: 2000 },
  { id: 4, label: "Generating recommendations", duration: 1500 },
];

export default function AnalysisProgress() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let stepIndex = 0;
    let totalDuration = 0;

    const advanceStep = () => {
      if (stepIndex < progressSteps.length) {
        setCurrentStep(stepIndex + 1);
        totalDuration += progressSteps[stepIndex].duration;
        setProgress(((stepIndex + 1) / progressSteps.length) * 100);
        
        stepIndex++;
        if (stepIndex < progressSteps.length) {
          setTimeout(advanceStep, progressSteps[stepIndex - 1].duration);
        }
      }
    };

    const timer = setTimeout(advanceStep, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-12 bg-background" data-testid="analysis-progress">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-card rounded-lg p-8 shadow-sm border border-border">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Cog className="text-primary text-2xl animate-spin" size={32} />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Analyzing Your Resume</h3>
            <p className="text-muted-foreground mb-6">Our AI is examining your resume for ATS compatibility...</p>
            
            <div className="w-full bg-muted rounded-full h-3 mb-4">
              <div 
                className="progress-bar h-3 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${progress}%` }}
                data-testid="progress-bar"
              />
            </div>
            
            <div className="space-y-2 text-left">
              {progressSteps.map((step, index) => (
                <div 
                  key={step.id} 
                  className={`flex items-center text-sm transition-colors duration-300 ${
                    index < currentStep 
                      ? 'text-foreground' 
                      : index === currentStep 
                        ? 'text-primary' 
                        : 'text-muted-foreground'
                  }`}
                  data-testid={`progress-step-${step.id}`}
                >
                  {index < currentStep ? (
                    <Check className="text-green-500 mr-2" size={16} />
                  ) : index === currentStep ? (
                    <Cog className="animate-spin mr-2" size={16} />
                  ) : (
                    <Clock className="mr-2" size={16} />
                  )}
                  <span>{step.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
