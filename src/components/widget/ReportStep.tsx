import { Button } from '@/components/ui/button';
import { DisclaimerBanner } from './DisclaimerBanner';
import { ArrowLeft, Download, RefreshCw, Loader2, FileText, AlertTriangle, Heart, Pill, Stethoscope, Phone } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ReportStepProps {
  report: string;
  isLoading: boolean;
  onBack: () => void;
  onRestart: () => void;
}

export function ReportStep({ report, isLoading, onBack, onRestart }: ReportStepProps) {
  const handleDownload = () => {
    const blob = new Blob([report], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'health-summary.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[400px] fade-in">
        <div className="relative">
          <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mb-4">
            <FileText className="w-10 h-10 text-primary" />
          </div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
        <p className="text-sm font-medium text-foreground mt-4">
          Generating your health summary...
        </p>
        <p className="text-xs text-muted-foreground text-center mt-2">
          This may take a moment as we analyze your responses
        </p>
      </div>
    );
  }

  // Simple markdown-like rendering
  const renderReport = () => {
    if (!report) {
      return (
        <div className="text-center py-8">
          <AlertTriangle className="w-12 h-12 text-warning-text mx-auto mb-4" />
          <p className="text-muted-foreground">
            Unable to generate report. Please try again.
          </p>
        </div>
      );
    }

    // Basic markdown to HTML conversion
    const html = report
      .replace(/^# (.*$)/gim, '<h1 class="text-xl font-heading font-bold text-foreground mb-4 mt-6 first:mt-0">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 class="text-lg font-heading font-semibold text-foreground mb-3 mt-5 flex items-center gap-2">$1</h2>')
      .replace(/^### (.*$)/gim, '<h3 class="text-base font-semibold text-foreground mb-2 mt-4">$1</h3>')
      .replace(/^\- (.*$)/gim, '<li class="ml-4 mb-1 text-sm text-foreground/90">$1</li>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n\n/g, '</p><p class="mb-3 text-sm text-foreground/90 leading-relaxed">')
      .replace(/^(?!<[hlu])/gm, '<p class="mb-3 text-sm text-foreground/90 leading-relaxed">')
      .replace(/<\/p><p class="mb-3[^"]*"><li/g, '<ul class="mb-4 space-y-1"><li')
      .replace(/<\/li><\/p>/g, '</li></ul>');

    return (
      <div 
        className="prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  };

  return (
    <div className="flex flex-col h-full fade-in">
      {/* Header */}
      <div className="p-4 border-b border-border bg-success-bg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-step-complete rounded-full flex items-center justify-center">
            <Heart className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              Your Health Summary
            </h3>
            <p className="text-xs text-muted-foreground">
              Based on your responses
            </p>
          </div>
        </div>
      </div>

      {/* Report content */}
      <ScrollArea className="flex-1 p-5">
        <div className="space-y-4">
          {renderReport()}
          
          <div className="mt-6">
            <DisclaimerBanner />
          </div>
        </div>
      </ScrollArea>

      {/* Actions */}
      <div className="p-4 border-t border-border bg-muted/30 space-y-3">
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            onClick={handleDownload}
            className="flex-1"
            disabled={!report}
          >
            <Download className="w-4 h-4 mr-1" />
            Download
          </Button>
          <Button 
            variant="medical" 
            onClick={onRestart}
            className="flex-1"
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            Start Over
          </Button>
        </div>
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="w-full text-muted-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Questions
        </Button>
      </div>
    </div>
  );
}
