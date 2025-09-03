import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { CloudUpload, FileText, AlertCircle } from "lucide-react";

interface FileUploadProps {
  onAnalysisStart: () => void;
  onAnalysisComplete: (analysis: any) => void;
  onFileSelected?: (file: File) => void;
}

export default function FileUpload({ onAnalysisStart, onAnalysisComplete, onFileSelected }: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const analyzeMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('resume', file);
      
      const response = await apiRequest('POST', '/api/analyze-resume', formData);
      return response.json();
    },
    onSuccess: (data) => {
      onAnalysisComplete(data);
      toast({
        title: "Analysis Complete",
        description: "Your resume has been successfully analyzed!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to analyze resume. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please select a file smaller than 10MB.",
          variant: "destructive",
        });
        return;
      }
      setSelectedFile(file);
      onFileSelected?.(file);
    }
  }, [toast, onFileSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    multiple: false,
  });

  const handleAnalyze = () => {
    if (!selectedFile) return;
    
    onAnalysisStart();
    analyzeMutation.mutate(selectedFile);
  };

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`upload-area border-2 border-dashed border-primary/30 rounded-lg p-12 text-center cursor-pointer transition-all duration-300 ${
          isDragActive ? 'border-primary scale-105' : ''
        }`}
        data-testid="upload-area"
      >
        <input {...getInputProps()} data-testid="file-input" />
        <div className="flex flex-col items-center">
          <CloudUpload className="text-6xl text-primary mb-4" size={96} />
          <h3 className="text-2xl font-semibold text-foreground mb-2">
            {selectedFile ? selectedFile.name : "Upload Your Resume"}
          </h3>
          <p className="text-muted-foreground mb-6">
            {isDragActive 
              ? "Drop your file here..."
              : "Drag and drop your file here or click to browse"
            }
          </p>
          
          {!selectedFile && (
            <Button 
              type="button" 
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
              data-testid="button-choose-file"
            >
              Choose File
            </Button>
          )}
          
          <p className="text-sm text-muted-foreground mt-4 flex items-center">
            <FileText className="mr-1" size={16} />
            Supports PDF, DOC, DOCX • Max size 10MB
          </p>
        </div>
      </div>

      {selectedFile && (
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="flex items-center text-sm text-muted-foreground">
              <FileText className="mr-2" size={16} />
              <span>{selectedFile.name}</span>
            </div>
            <div className="text-sm text-muted-foreground">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </div>
          </div>
          
          <div className="flex justify-center space-x-4">
            <Button 
              variant="outline" 
              onClick={() => setSelectedFile(null)}
              data-testid="button-remove-file"
            >
              Remove File
            </Button>
            <Button 
              onClick={handleAnalyze}
              disabled={analyzeMutation.isPending}
              className="bg-primary text-primary-foreground hover:opacity-90"
              data-testid="button-analyze-resume"
            >
              {analyzeMutation.isPending ? "Analyzing..." : "Analyze Resume"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
