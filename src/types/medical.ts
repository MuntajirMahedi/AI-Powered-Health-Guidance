export interface UserInfo {
  name: string;
  age: number | string;
  gender: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  email: string;
  region: string;
}

export interface ProblemInfo {
  duration: 'less_than_24_hours' | '24_to_72_hours' | 'more_than_72_hours' | '';
  disease_type: string;
  user_description: string;
}

export interface Question {
  id: string;
  type: 'yes_no' | 'multi_choice' | 'numeric';
  text: string;
  options?: string[];
}

export interface Answer {
  question_id: string;
  question_text: string;
  answer: string;
}

export interface WidgetState {
  step: 'user_info' | 'problem' | 'questions' | 'report';
  userInfo: UserInfo;
  problem: ProblemInfo;
  questions: Question[];
  answers: Answer[];
  report: string;
  isLoading: boolean;
}

export const DISEASE_TYPES = [
  { value: 'common_cold', label: 'Common Cold / Flu-like symptoms' },
  { value: 'fever', label: 'Fever' },
  { value: 'headache', label: 'Headache / Migraine' },
  { value: 'stomach_pain', label: 'Stomach Pain / Digestive Issues' },
  { value: 'respiratory', label: 'Respiratory Issues (Cough, Breathing)' },
  { value: 'skin', label: 'Skin Problems' },
  { value: 'pain', label: 'General Pain / Aches' },
  { value: 'fatigue', label: 'Fatigue / Tiredness' },
  { value: 'other', label: 'Other' },
] as const;

export const DURATION_OPTIONS = [
  { value: 'less_than_24_hours', label: 'Less than 24 hours' },
  { value: '24_to_72_hours', label: '1-3 days' },
  { value: 'more_than_72_hours', label: 'More than 3 days' },
] as const;

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say' },
] as const;
