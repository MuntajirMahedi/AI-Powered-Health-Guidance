import { X, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WidgetHeaderProps {
  onClose: () => void;
  step: string;
}

const STEP_TITLES: Record<string, string> = {
  user_info: 'Tell us about yourself',
  problem: 'Describe your concern',
  questions: 'A few more questions',
  report: 'Your Health Summary',
};

export function WidgetHeader({ onClose, step }: WidgetHeaderProps) {
  return (
    <div className="bg-primary px-5 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
          <Heart className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="font-heading font-semibold text-primary-foreground text-base">
            Health Assistant
          </h2>
          <p className="text-primary-foreground/80 text-xs">
            {STEP_TITLES[step] || 'Welcome'}
          </p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
      >
        <X className="w-5 h-5" />
      </Button>
    </div>
  );
}
