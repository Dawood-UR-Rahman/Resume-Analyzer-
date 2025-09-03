import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2, Download, Wand2, Copy, Check } from "lucide-react";
import jsPDF from 'jspdf';

interface ResumeOptimizerProps {
  isOpen: boolean;
  onClose: () => void;
  originalFile: File | null;
  currentScore: number;
}

export default function ResumeOptimizer({ isOpen, onClose, originalFile, currentScore }: ResumeOptimizerProps) {
  const [targetRole, setTargetRole] = useState("");
  const [improvements, setImprovements] = useState("");
  const [optimizedResume, setOptimizedResume] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const optimizeMutation = useMutation({
    mutationFn: async () => {
      if (!originalFile) throw new Error("No file selected");
      
      const formData = new FormData();
      formData.append('originalResume', originalFile);
      formData.append('targetRole', targetRole);
      formData.append('improvements', improvements);
      
      const response = await apiRequest('POST', '/api/generate-optimized-resume', formData);
      return response.json();
    },
    onSuccess: (data) => {
      setOptimizedResume(data.optimizedResume);
      setSuggestions(data.suggestions || []);
      toast({
        title: "Resume Optimized!",
        description: "Your AI-optimized resume is ready with 100% ATS compatibility.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Optimization Failed",
        description: error.message || "Failed to optimize resume. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleOptimize = () => {
    if (!targetRole.trim()) {
      toast({
        title: "Target Role Required",
        description: "Please specify the target role for optimization.",
        variant: "destructive",
      });
      return;
    }
    optimizeMutation.mutate();
  };

  const downloadAsPDF = () => {
    const doc = new jsPDF();
    const splitText = doc.splitTextToSize(optimizedResume, 180);
    doc.text(splitText, 20, 20);
    doc.save('optimized-resume.pdf');
    
    toast({
      title: "Downloaded",
      description: "Your optimized resume has been downloaded as PDF.",
    });
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(optimizedResume);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Copied!",
        description: "Resume content copied to clipboard.",
      });
    } catch (error) {
      toast({
        title: "Failed to Copy",
        description: "Please select and copy the text manually.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center text-2xl">
            <Wand2 className="mr-3 text-primary" size={28} />
            AI Resume Optimizer
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {!optimizedResume ? (
            // Input Form
            <div className="space-y-4">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">Current Resume Score: {currentScore}%</h3>
                  <p className="text-muted-foreground">
                    Get an AI-optimized version of your resume with 100% ATS compatibility. 
                    Our AI will enhance keywords, improve formatting, and optimize content while maintaining your achievements.
                  </p>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="targetRole" className="text-base font-medium">
                    Target Job Role *
                  </Label>
                  <Input
                    id="targetRole"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    placeholder="e.g., Senior Software Engineer, Marketing Manager, Data Scientist"
                    className="mt-2"
                    data-testid="input-target-role"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Specify the exact role you're targeting for keyword optimization
                  </p>
                </div>

                <div>
                  <Label htmlFor="improvements" className="text-base font-medium">
                    Specific Improvements (Optional)
                  </Label>
                  <Textarea
                    id="improvements"
                    value={improvements}
                    onChange={(e) => setImprovements(e.target.value)}
                    placeholder="e.g., Add more technical skills, highlight leadership experience, improve quantifiable achievements..."
                    rows={3}
                    className="mt-2"
                    data-testid="textarea-improvements"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Tell AI what specific areas to focus on for improvement
                  </p>
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <Button variant="outline" onClick={onClose} data-testid="button-cancel">
                  Cancel
                </Button>
                <Button
                  onClick={handleOptimize}
                  disabled={optimizeMutation.isPending || !targetRole.trim()}
                  className="bg-primary text-primary-foreground"
                  data-testid="button-generate"
                >
                  {optimizeMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 animate-spin" size={16} />
                      Optimizing...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2" size={16} />
                      Generate 100% ATS Resume
                    </>
                  )}
                </Button>
              </div>
            </div>
          ) : (
            // Results Display
            <div className="space-y-6">
              <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg text-green-800 dark:text-green-200 mb-2">
                    🎉 Your Resume is Now 100% ATS Optimized!
                  </h3>
                  <div className="space-y-2">
                    <h4 className="font-medium text-green-700 dark:text-green-300">AI Improvements Applied:</h4>
                    <ul className="space-y-1">
                      {suggestions.map((suggestion, index) => (
                        <li key={index} className="text-sm text-green-600 dark:text-green-400 flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Optimized Resume Content</h3>
                  <div className="flex space-x-2">
                    <Button
                      onClick={copyToClipboard}
                      variant="outline"
                      size="sm"
                      data-testid="button-copy"
                    >
                      {copied ? (
                        <>
                          <Check className="mr-2" size={16} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="mr-2" size={16} />
                          Copy
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={downloadAsPDF}
                      variant="outline"
                      size="sm"
                      data-testid="button-download-pdf"
                    >
                      <Download className="mr-2" size={16} />
                      Download PDF
                    </Button>
                  </div>
                </div>

                <div className="bg-muted/30 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm font-mono text-foreground">
                    {optimizedResume}
                  </pre>
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setOptimizedResume("");
                    setSuggestions([]);
                    setTargetRole("");
                    setImprovements("");
                  }}
                  data-testid="button-optimize-again"
                >
                  Optimize Again
                </Button>
                <Button onClick={onClose} className="bg-primary text-primary-foreground" data-testid="button-done">
                  Done
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}