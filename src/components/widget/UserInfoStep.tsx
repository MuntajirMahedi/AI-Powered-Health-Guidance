import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DisclaimerBanner } from './DisclaimerBanner';
import { UserInfo, GENDER_OPTIONS } from '@/types/medical';
import { ArrowRight, User, Mail, Calendar, MapPin } from 'lucide-react';

interface UserInfoStepProps {
  data: UserInfo;
  onUpdate: (data: Partial<UserInfo>) => void;
  onNext: () => void;
}

export function UserInfoStep({ data, onUpdate, onNext }: UserInfoStepProps) {
  const [errors, setErrors] = useState<Partial<Record<keyof UserInfo, string>>>({});

  const validate = () => {
    const newErrors: Partial<Record<keyof UserInfo, string>> = {};
    
    if (!data.name.trim()) newErrors.name = 'Name is required';
    if (!data.age || Number(data.age) < 1 || Number(data.age) > 120) {
      newErrors.age = 'Please enter a valid age';
    }
    if (!data.gender) newErrors.gender = 'Please select your gender';
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Please enter a valid email';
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
      <DisclaimerBanner compact />
      
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium flex items-center gap-2">
            <User className="w-4 h-4 text-muted-foreground" />
            Full Name
          </Label>
          <Input
            id="name"
            placeholder="Enter your name"
            value={data.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="age" className="text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              Age
            </Label>
            <Input
              id="age"
              type="number"
              placeholder="Age"
              min={1}
              max={120}
              value={data.age}
              onChange={(e) => onUpdate({ age: e.target.value })}
              className={errors.age ? 'border-destructive' : ''}
            />
            {errors.age && <p className="text-xs text-destructive">{errors.age}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="gender" className="text-sm font-medium">
              Gender
            </Label>
            <Select value={data.gender} onValueChange={(value) => onUpdate({ gender: value as UserInfo['gender'] })}>
              <SelectTrigger className={errors.gender ? 'border-destructive' : ''}>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {GENDER_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.gender && <p className="text-xs text-destructive">{errors.gender}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
            <Mail className="w-4 h-4 text-muted-foreground" />
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={data.email}
            onChange={(e) => onUpdate({ email: e.target.value })}
            className={errors.email ? 'border-destructive' : ''}
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="region" className="text-sm font-medium flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            Country / Region <span className="text-muted-foreground font-normal">(optional)</span>
          </Label>
          <Input
            id="region"
            placeholder="e.g., United States"
            value={data.region}
            onChange={(e) => onUpdate({ region: e.target.value })}
          />
        </div>
      </div>

      {/* CONTINUE BUTTON */}
      <Button 
        variant="medical" 
        className="w-full" 
        size="lg"
        onClick={handleNext}
      >
        Continue
        <ArrowRight className="w-4 h-4 ml-1" />
      </Button>

      {/* 🌟 DEVELOPED BY DOT IT — ADDED HERE */}
      <p className="text-center text-xs text-muted-foreground mt-2">
        Developed by <span className="font-semibold text-primary">DOT IT Services</span>
      </p>
    </div>
  );
}
