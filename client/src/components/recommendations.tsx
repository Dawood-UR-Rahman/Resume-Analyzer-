import { AlertCircle, Info, Key, BarChart, AlignLeft, List } from "lucide-react";
import type { ResumeAnalysis } from "@shared/schema";

interface RecommendationsProps {
  analysis: ResumeAnalysis;
}

export default function Recommendations({ analysis }: RecommendationsProps) {
  return (
    <section className="py-12 bg-muted/50" data-testid="recommendations-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Recommendations for Improvement</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* High Priority */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-foreground flex items-center">
                <AlertCircle className="text-red-500 mr-3" size={24} />
                High Priority
              </h3>
              
              {analysis.recommendations.high.map((rec, index) => (
                <div key={index} className="bg-card rounded-lg p-6 shadow-sm border border-border" data-testid={`high-priority-${index}`}>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {rec.type === 'keywords' && <Key className="text-red-600" size={16} />}
                      {rec.type === 'impact' && <BarChart className="text-red-600" size={16} />}
                      {rec.type === 'format' && <AlignLeft className="text-red-600" size={16} />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">{rec.title}</h4>
                      <p className="text-muted-foreground text-sm mb-3">{rec.description}</p>
                      {rec.keywords && rec.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {rec.keywords.slice(0, 3).map((keyword, keyIndex) => (
                            <span 
                              key={keyIndex}
                              className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-md"
                              data-testid={`keyword-${keyIndex}`}
                            >
                              {keyword}
                            </span>
                          ))}
                          {rec.keywords.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                              +{rec.keywords.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Medium Priority */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-foreground flex items-center">
                <Info className="text-yellow-500 mr-3" size={24} />
                Medium Priority
              </h3>
              
              {analysis.recommendations.medium.map((rec, index) => (
                <div key={index} className="bg-card rounded-lg p-6 shadow-sm border border-border" data-testid={`medium-priority-${index}`}>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {rec.type === 'headers' && <AlignLeft className="text-yellow-600" size={16} />}
                      {rec.type === 'bullets' && <List className="text-yellow-600" size={16} />}
                      {rec.type === 'format' && <AlignLeft className="text-yellow-600" size={16} />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">{rec.title}</h4>
                      <p className="text-muted-foreground text-sm">{rec.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
