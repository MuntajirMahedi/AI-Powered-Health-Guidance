import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ProblemInfo, DISEASE_TYPES, DURATION_OPTIONS } from '@/types/medical';
import { ArrowLeft, ArrowRight, Clock, Stethoscope, FileText } from 'lucide-react';

interface ProblemStepProps {
  data: ProblemInfo;
  onUpdate: (data: Partial<ProblemInfo>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function ProblemStep({ data, onUpdate, onNext, onBack }: ProblemStepProps) {
  const [errors, setErrors] = useState<Partial<Record<keyof ProblemInfo, string>>>({});

  const validate = () => {
    const newErrors: Partial<Record<keyof ProblemInfo, string>> = {};
    
    if (!data.duration) newErrors.duration = 'Please select duration';
    if (!data.disease_type) newErrors.disease_type = 'Please select a category';
    if (!data.user_description.trim() || data.user_description.length < 10) {
      newErrors.user_description = 'Please describe your symptoms (at least 10 characters)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <div className="p-5 space-y-5 fade-in">
      <div className="bg-info-bg border border-info-border rounded-lg p-3">
        <p className="text-xs text-info-text">
          Please describe your health concern in detail. This helps us ask the right follow-up questions.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            How long have you had this issue?
          </Label>
          <Select 
            value={data.duration} 
            onValueChange={(value) => onUpdate({ duration: value as ProblemInfo['duration'] })}
          >
            <SelectTrigger className={errors.duration ? 'border-destructive' : ''}>
              <SelectValue placeholder="Select duration" />
            </SelectTrigger>
            <SelectContent>
              {DURATION_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.duration && <p className="text-xs text-destructive">{errors.duration}</p>}
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-muted-foreground" />
            Type of concern
          </Label>
          <Select 
            value={data.disease_type} 
            onValueChange={(value) => onUpdate({ disease_type: value })}
          >
            <SelectTrigger className={errors.disease_type ? 'border-destructive' : ''}>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {DISEASE_TYPES.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.disease_type && <p className="text-xs text-destructive">{errors.disease_type}</p>}
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2">
            <FileText className="w-4 h-4 text-muted-foreground" />
            Describe your symptoms
          </Label>
          <Textarea
            placeholder="Please describe what you're experiencing in detail. Include when symptoms started, what makes them better or worse, and any other relevant information..."
            value={data.user_description}
            onChange={(e) => onUpdate({ user_description: e.target.value })}
            className={`min-h-[120px] resize-none ${errors.user_description ? 'border-destructive' : ''}`}
          />
          <div className="flex justify-between">
            {errors.user_description && (
              <p className="text-xs text-destructive">{errors.user_description}</p>
            )}
            <p className="text-xs text-muted-foreground ml-auto">
              {data.user_description.length} characters
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="flex-1"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <Button 
          variant="medical" 
          className="flex-1" 
          onClick={handleNext}
        >
          Continue
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
      {/* 🌟 DEVELOPED BY DOT IT — ADDED HERE */}
      <p className="text-center text-xs text-muted-foreground mt-2">
        Developed by <span className="font-semibold text-primary">DOT IT Services</span>
      </p>
    </div>
  );
}
