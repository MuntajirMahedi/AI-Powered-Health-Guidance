import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DisclaimerBanner } from './DisclaimerBanner';
import {
  ArrowLeft,
  Download,
  RefreshCw,
  FileText,
  AlertTriangle,
  Heart,
  Mail,
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import jsPDF from 'jspdf';
import emailjs from '@emailjs/browser';
import type { UserInfo, ProblemInfo } from '@/types/medical';
import { useToast } from '@/components/ui/use-toast';

// 🔐 EmailJS config from env (fill these in .env)
const EMAILJS_SERVICE_ID = import.meta.env
  .VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env
  .VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env
  .VITE_EMAILJS_PUBLIC_KEY as string | undefined;

if (EMAILJS_PUBLIC_KEY) {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

interface ReportStepProps {
  report: string;
  isLoading: boolean;
  onBack: () => void;
  onRestart: () => void;
  userInfo: UserInfo;
  problem: ProblemInfo;
}

export function ReportStep({
  report,
  isLoading,
  onBack,
  onRestart,
  userInfo,
  problem,
}: ReportStepProps) {
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();

  // 🧾 Build the PDF (used by both download + email)
  const createPdfDoc = () => {
    const doc = new jsPDF({
      unit: 'pt',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    let y = 60;

    // Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('Health Assistant Report', pageWidth / 2, y, {
      align: 'center',
    });

    y += 24;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(60);

    // User info block
    const userLines = [
      `Name: ${userInfo.name || '-'}`,
      `Age: ${userInfo.age || '-'}`,
      `Gender: ${userInfo.gender || '-'}`,
      `Email: ${userInfo.email || '-'}`,
      `Region: ${userInfo.region || '-'}`,
      `Duration: ${problem.duration || '-'}`,
      `Main concern: ${problem.disease_type || '-'}`,
    ];
    userLines.forEach(line => {
      doc.text(line, 50, y);
      y += 14;
    });

    y += 10;
    doc.setDrawColor(200);
    doc.line(40, y, pageWidth - 40, y);
    y += 24;

    // Convert markdown-ish report to plain-ish text for PDF
    let plainReport = report
      .replace(/^#\s+/gm, '')
      .replace(/^##\s+/gm, '')
      .replace(/^###\s+/gm, '')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/^\-\s+/gm, '• ')
      .replace(/```[\s\S]*?```/g, '');

    const marginX = 50;
    const maxWidth = pageWidth - marginX * 2;
    const lineHeight = 14;

    const lines = doc.splitTextToSize(plainReport, maxWidth);

    doc.setFontSize(11);
    doc.setTextColor(30);

    lines.forEach(line => {
      if (y > pageHeight - 60) {
        // Footer before new page
        doc.setFontSize(9);
        doc.setTextColor(130);
        doc.text(
          'Developed by dotit services',
          pageWidth / 2,
          pageHeight - 30,
          { align: 'center' },
        );

        doc.addPage();
        y = 60;
        doc.setFontSize(11);
        doc.setTextColor(30);
      }

      doc.text(line, marginX, y);
      y += lineHeight;
    });

    // Footer on last page
    doc.setFontSize(9);
    doc.setTextColor(130);
    doc.text('Developed by dotit services', pageWidth / 2, pageHeight - 30, {
      align: 'center',
    });

    return doc;
  };

  const handleDownloadPdf = () => {
    if (!report) return;
    const doc = createPdfDoc();
    doc.save('health-summary.pdf');
  };




  
  // 📧 Send report via EmailJS as PDF ATTACHMENT
const handleSendEmail = async () => {
  if (!report || !userInfo.email) {
    toast({
      variant: "destructive",
      title: "Missing Information",
      description: "Please enter user email or generate report first.",
    });
    return;
  }

  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    toast({
      variant: "destructive",
      title: "Email configuration missing",
      description: "EmailJS environment variables are not set.",
    });
    return;
  }

  setIsSending(true);




//    Patient Details  
// -------------------  
// Name: ${userInfo.name}  
// Age: ${userInfo.age}  
// Gender: ${userInfo.gender}  
// Email: ${userInfo.email}  
// Region: ${userInfo.region || "Not Provided"}  

// 🩺 Report Summary  
// -------------------  




  try {
    // Format nicely for email body
    const emailBody = `
${report.replace(/\*\*/g, "")}  
`;




// ⚠️ Disclaimer  
// -------------------  
// This tool does not provide medical diagnosis or treatment. Always consult a qualified professional.


    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: userInfo.email,
        to_name: userInfo.name || "User",
        age: userInfo.age,
        gender: userInfo.gender,
        region: userInfo.region,

        message: emailBody,
      },
      EMAILJS_PUBLIC_KEY
    );

    toast({
      title: "Email Sent Successfully 📩",
      description: "The report has been emailed to the provided address.",
    });
  } catch (error) {
    console.error(error);
    toast({
      variant: "destructive",
      title: "Email Failed",
      description: "There was an issue sending the email. Try again.",
    });
  } finally {
    setIsSending(false);
  }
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

  // Same renderReport you already have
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

    const html = report
      .replace(
        /^# (.*$)/gim,
        '<h1 class="text-xl font-heading font-bold text-foreground mb-4 mt-6 first:mt-0">$1</h1>',
      )
      .replace(
        /^## (.*$)/gim,
        '<h2 class="text-lg font-heading font-semibold text-foreground mb-3 mt-5 flex items-center gap-2">$1</h2>',
      )
      .replace(
        /^### (.*$)/gim,
        '<h3 class="text-base font-semibold text-foreground mb-2 mt-4">$1</h3>',
      )
      .replace(
        /^\- (.*$)/gim,
        '<li class="ml-4 mb-1 text-sm text-foreground/90">$1</li>',
      )
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(
        /\n\n/g,
        '</p><p class="mb-3 text-sm text-foreground/90 leading-relaxed">',
      )
      .replace(
        /^(?!<[hlu])/gm,
        '<p class="mb-3 text-sm text-foreground/90 leading-relaxed">',
      )
      .replace(
        /<\/p><p class="mb-3[^"]*"><li/g,
        '<ul class="mb-4 space-y-1"><li',
      )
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
            onClick={handleDownloadPdf}
            className="flex-1"
            disabled={!report}
          >
            <Download className="w-4 h-4 mr-1" />
            Download PDF
          </Button>

          <Button
            variant="medical"
            onClick={handleSendEmail}
            className="flex-1"
            disabled={!report || isSending || !userInfo.email}
          >
            {isSending ? (
              <>
                <RefreshCw className="w-4 h-4 mr-1 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Mail className="w-4 h-4 mr-1" />
                Email Report
              </>
            )}
          </Button>
        </div>

        <Button variant="outline" onClick={onRestart} className="w-full">
          <RefreshCw className="w-4 h-4 mr-1" />
          Start Over
        </Button>

        <Button
          variant="ghost"
          onClick={onBack}
          className="w-full text-muted-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Questions
        </Button>
        
      {/* 🌟 DEVELOPED BY DOT IT — ADDED HERE */}
      <p className="text-center text-xs text-muted-foreground mt-2">
        Developed by <span className="font-semibold text-primary">DOT IT Services</span>
      </p>  
      </div>
    </div>
  );
}
