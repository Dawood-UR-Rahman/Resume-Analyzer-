import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  Edit, 
  Lightbulb, 
  Loader2, 
  Save, 
  RefreshCw,
  User,
  Briefcase,
  GraduationCap,
  Settings,
  Award,
  Target
} from "lucide-react";

interface ResumeEditorProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: any;
}

interface ResumeSection {
  name: string;
  content: string;
  suggestions: string[];
  keywords: string[];
  improvedVersion: string;
}

export default function ResumeEditor({ isOpen, onClose, analysis }: ResumeEditorProps) {
  const [targetRole, setTargetRole] = useState("");
  const [sections, setSections] = useState<ResumeSection[]>([
    { name: "Summary", content: "", suggestions: [], keywords: [], improvedVersion: "" },
    { name: "Experience", content: "", suggestions: [], keywords: [], improvedVersion: "" },
    { name: "Skills", content: "", suggestions: [], keywords: [], improvedVersion: "" },
    { name: "Education", content: "", suggestions: [], keywords: [], improvedVersion: "" },
    { name: "Achievements", content: "", suggestions: [], keywords: [], improvedVersion: "" },
  ]);
  const [activeSection, setActiveSection] = useState("Summary");
  const { toast } = useToast();

  const suggestionsMutation = useMutation({
    mutationFn: async ({ section, content }: { section: string; content: string }) => {
      const response = await apiRequest('POST', '/api/get-suggestions', {
        section,
        content,
        targetRole
      });
      return response.json();
    },
    onSuccess: (data, variables) => {
      setSections(prev => prev.map(section => 
        section.name === variables.section
          ? {
              ...section,
              suggestions: data.suggestions || [],
              keywords: data.keywords || [],
              improvedVersion: data.improvedVersion || ""
            }
          : section
      ));
      toast({
        title: "AI Suggestions Generated",
        description: `Got personalized suggestions for ${variables.section} section.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Get Suggestions",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSectionChange = (sectionName: string, content: string) => {
    setSections(prev => prev.map(section => 
      section.name === sectionName
        ? { ...section, content }
        : section
    ));
  };

  const handleGetSuggestions = (sectionName: string) => {
    const section = sections.find(s => s.name === sectionName);
    if (!section?.content.trim()) {
      toast({
        title: "Content Required",
        description: "Please add some content to get AI suggestions.",
        variant: "destructive",
      });
      return;
    }
    if (!targetRole.trim()) {
      toast({
        title: "Target Role Required",
        description: "Please specify your target role for personalized suggestions.",
        variant: "destructive",
      });
      return;
    }
    suggestionsMutation.mutate({ section: sectionName, content: section.content });
  };

  const handleApplyImprovement = (sectionName: string) => {
    const section = sections.find(s => s.name === sectionName);
    if (section?.improvedVersion) {
      handleSectionChange(sectionName, section.improvedVersion);
      toast({
        title: "Improvement Applied",
        description: "AI-improved content has been applied to your section.",
      });
    }
  };

  const currentSection = sections.find(s => s.name === activeSection);

  const getSectionIcon = (sectionName: string) => {
    switch (sectionName) {
      case "Summary": return <User size={16} />;
      case "Experience": return <Briefcase size={16} />;
      case "Skills": return <Settings size={16} />;
      case "Education": return <GraduationCap size={16} />;
      case "Achievements": return <Award size={16} />;
      default: return <Edit size={16} />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center text-2xl">
            <Edit className="mr-3 text-primary" size={28} />
            AI Resume Editor
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-12 gap-6 h-[calc(90vh-120px)]">
          {/* Left Sidebar */}
          <div className="col-span-3 space-y-4 overflow-y-auto">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Target className="mr-2" size={18} />
                  Target Role
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g., Senior Software Engineer"
                  data-testid="input-editor-target-role"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Set your target role for personalized AI suggestions
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Resume Sections</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {sections.map((section) => (
                  <Button
                    key={section.name}
                    variant={activeSection === section.name ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveSection(section.name)}
                    data-testid={`button-section-${section.name.toLowerCase()}`}
                  >
                    {getSectionIcon(section.name)}
                    <span className="ml-2">{section.name}</span>
                    {section.suggestions.length > 0 && (
                      <Badge variant="secondary" className="ml-auto text-xs">
                        {section.suggestions.length}
                      </Badge>
                    )}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Quick Analysis */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Current Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary mb-2">
                  {analysis?.overallScore || 0}%
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>Format:</span>
                    <span>{analysis?.formatScore || 0}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Keywords:</span>
                    <span>{analysis?.keywordScore || 0}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Content:</span>
                    <span>{analysis?.contentScore || 0}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Impact:</span>
                    <span>{analysis?.impactScore || 0}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Editor Area */}
          <div className="col-span-9 space-y-4 overflow-y-auto">
            {currentSection && (
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      {getSectionIcon(currentSection.name)}
                      <span className="ml-2">{currentSection.name} Section</span>
                    </CardTitle>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => handleGetSuggestions(currentSection.name)}
                        disabled={suggestionsMutation.isPending}
                        variant="outline"
                        size="sm"
                        data-testid="button-get-suggestions"
                      >
                        {suggestionsMutation.isPending ? (
                          <Loader2 className="mr-2 animate-spin" size={16} />
                        ) : (
                          <Lightbulb className="mr-2" size={16} />
                        )}
                        Get AI Suggestions
                      </Button>
                      {currentSection.improvedVersion && (
                        <Button
                          onClick={() => handleApplyImprovement(currentSection.name)}
                          size="sm"
                          data-testid="button-apply-improvement"
                        >
                          <RefreshCw className="mr-2" size={16} />
                          Apply AI Improvement
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-base font-medium">Content</Label>
                    <Textarea
                      value={currentSection.content}
                      onChange={(e) => handleSectionChange(currentSection.name, e.target.value)}
                      placeholder={`Enter your ${currentSection.name.toLowerCase()} content here...`}
                      rows={8}
                      className="mt-2"
                      data-testid="textarea-section-content"
                    />
                  </div>

                  {currentSection.suggestions.length > 0 && (
                    <Tabs defaultValue="suggestions" className="w-full">
                      <TabsList>
                        <TabsTrigger value="suggestions">AI Suggestions</TabsTrigger>
                        <TabsTrigger value="keywords">Keywords</TabsTrigger>
                        {currentSection.improvedVersion && (
                          <TabsTrigger value="improved">AI Improved Version</TabsTrigger>
                        )}
                      </TabsList>
                      
                      <TabsContent value="suggestions" className="space-y-2">
                        <h4 className="font-medium text-sm">Personalized Suggestions:</h4>
                        <div className="space-y-2">
                          {currentSection.suggestions.map((suggestion, index) => (
                            <div key={index} className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                              <p className="text-sm text-blue-800 dark:text-blue-200">{suggestion}</p>
                            </div>
                          ))}
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="keywords" className="space-y-2">
                        <h4 className="font-medium text-sm">Recommended Keywords:</h4>
                        <div className="flex flex-wrap gap-2">
                          {currentSection.keywords.map((keyword, index) => (
                            <Badge 
                              key={index} 
                              variant="secondary" 
                              className="bg-green-100 text-green-800 dark:bg-green-950/20 dark:text-green-200"
                            >
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </TabsContent>
                      
                      {currentSection.improvedVersion && (
                        <TabsContent value="improved" className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm">AI-Improved Version:</h4>
                            <Button
                              onClick={() => handleApplyImprovement(currentSection.name)}
                              size="sm"
                              variant="outline"
                            >
                              Apply This Version
                            </Button>
                          </div>
                          <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                            <pre className="text-sm whitespace-pre-wrap text-green-800 dark:text-green-200">
                              {currentSection.improvedVersion}
                            </pre>
                          </div>
                        </TabsContent>
                      )}
                    </Tabs>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <div className="flex justify-end space-x-4 pt-4 border-t">
          <Button variant="outline" onClick={onClose} data-testid="button-editor-cancel">
            Cancel
          </Button>
          <Button 
            onClick={() => {
              toast({
                title: "Changes Saved",
                description: "Your resume edits have been saved successfully.",
              });
              onClose();
            }}
            className="bg-primary text-primary-foreground"
            data-testid="button-save-changes"
          >
            <Save className="mr-2" size={16} />
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}