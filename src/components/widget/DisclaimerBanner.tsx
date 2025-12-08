import { AlertTriangle, Phone } from 'lucide-react';

interface DisclaimerBannerProps {
  variant?: 'warning' | 'info';
  compact?: boolean;
}

export function DisclaimerBanner({ variant = 'warning', compact = false }: DisclaimerBannerProps) {
  if (compact) {
    return (
      <div className="bg-warning-bg border border-warning-border rounded-lg p-3 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-warning-text flex-shrink-0 mt-0.5" />
        <p className="text-xs text-warning-text leading-relaxed">
          <strong>Not medical advice.</strong> For emergencies, call your local emergency services.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-warning-bg border border-warning-border rounded-lg p-4 space-y-2">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-warning-text flex-shrink-0 mt-0.5" />
        <div className="space-y-2">
          <p className="text-sm text-warning-text font-medium">
            Important Disclaimer
          </p>
          <p className="text-xs text-warning-text/90 leading-relaxed">
            This tool does not provide a medical diagnosis or treatment. It is for general information only. 
            Always consult a qualified doctor for medical advice.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 pt-1 pl-8">
        <Phone className="w-3.5 h-3.5 text-warning-text" />
        <span className="text-xs text-warning-text font-medium">
          In case of emergency, contact local emergency services immediately.
        </span>
      </div>
    </div>
  );
}
