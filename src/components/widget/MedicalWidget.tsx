import { useState, useCallback } from 'react';
import { WidgetHeader } from './WidgetHeader';
import { StepIndicator } from './StepIndicator';
import { UserInfoStep } from './UserInfoStep';
import { ProblemStep } from './ProblemStep';
import { QuestionsStep } from './QuestionsStep';
import { ReportStep } from './ReportStep';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle } from 'lucide-react';
import { WidgetState, UserInfo, ProblemInfo, Question, Answer } from '@/types/medical';
import { cn } from '@/lib/utils';

// Mock questions for demo - in production these would come from AI
const MOCK_QUESTIONS: Question[] = [
  { id: 'q1', type: 'yes_no', text: 'Do you currently have a fever (feeling hot with or without a thermometer)?' },
  { id: 'q2', type: 'yes_no', text: 'Are you experiencing any difficulty breathing or shortness of breath?' },
  { id: 'q3', type: 'multi_choice', text: 'How would you rate your pain level?', options: ['No pain', 'Mild (1-3)', 'Moderate (4-6)', 'Severe (7-10)'] },
  { id: 'q4', type: 'yes_no', text: 'Have your symptoms suddenly become much worse in the last 24 hours?' },
  { id: 'q5', type: 'yes_no', text: 'Are you experiencing nausea or vomiting?' },
  { id: 'q6', type: 'multi_choice', text: 'How is your appetite?', options: ['Normal', 'Slightly reduced', 'Significantly reduced', 'No appetite at all'] },
  { id: 'q7', type: 'yes_no', text: 'Have you taken any medication for this issue?' },
  { id: 'q8', type: 'yes_no', text: 'Do you have any known allergies to medications?' },
  { id: 'q9', type: 'multi_choice', text: 'How is your sleep quality?', options: ['Normal', 'Slightly disturbed', 'Very disturbed', 'Unable to sleep'] },
  { id: 'q10', type: 'yes_no', text: 'Are you experiencing any dizziness or lightheadedness?' },
];

const MOCK_REPORT = `# Your Health Information Summary (Not a Diagnosis)

## 1. Summary of Your Inputs
Based on the information you provided, here's a summary of your health concern:
- **Main concern**: You've reported symptoms that you'd like more information about
- **Duration**: Your symptoms have been present for the time period you specified
- **Additional factors**: We've noted your responses to our follow-up questions

## 2. What This Might Mean (General Information)
Based on the general nature of your symptoms, there are several possible explanations. In general, these kinds of symptoms can sometimes be related to:
- Common viral infections that typically resolve on their own
- Stress or fatigue-related conditions
- Environmental factors or seasonal changes
- Various other conditions that a healthcare provider can properly evaluate

**Important**: This is general educational information only. Many conditions share similar symptoms, and only a qualified healthcare provider can properly evaluate your specific situation.

## 3. Self-Care and Home Measures (If Suitable for You)
General self-care measures that many people find helpful include:
- Getting adequate rest and sleep
- Staying well-hydrated with water and clear fluids
- Eating light, nutritious meals as tolerated
- Avoiding strenuous activities until you feel better
- Monitoring your symptoms and noting any changes

**Note**: These are general suggestions and may not be suitable for everyone. Please consult with a healthcare provider, especially if you have other health conditions.

## 4. Possible Over-the-Counter Options (General Information Only)
Some people find relief from common symptoms using over-the-counter remedies. However:
- Always read and follow package instructions
- Check with a pharmacist if you're unsure about interactions
- Some medications may not be suitable for certain age groups or conditions
- Never exceed recommended dosages

## 5. Warning Signs – When to Seek Immediate Help
Seek immediate medical attention if you experience any of the following:
- Severe difficulty breathing or shortness of breath
- Chest pain or pressure
- Confusion or difficulty staying awake
- Severe or sudden worsening of symptoms
- High fever that doesn't respond to treatment
- Signs of dehydration (extreme thirst, dark urine, dizziness)
- Any symptom that concerns you significantly

**When in doubt, always seek medical advice.**

## 6. Next Steps With a Doctor
When you visit a healthcare provider, consider sharing:
- When your symptoms first started
- What makes symptoms better or worse
- Any medications you've tried
- Your complete medical history
- Any recent travel or exposures

## 7. Legal Disclaimer and Safety Notice
**This tool does not provide a medical diagnosis or treatment.** It is for general information only and may not cover all possibilities. Always consult a qualified doctor for personal medical advice. In case of emergency or rapidly worsening symptoms, contact local emergency services immediately.`;

const STEP_MAP = {
  user_info: 1,
  problem: 2,
  questions: 3,
  report: 4,
};

const initialUserInfo: UserInfo = {
  name: '',
  age: '',
  gender: 'prefer_not_to_say',
  email: '',
  region: '',
};

const initialProblem: ProblemInfo = {
  duration: '',
  disease_type: '',
  user_description: '',
};

export function MedicalWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState<WidgetState>({
    step: 'user_info',
    userInfo: initialUserInfo,
    problem: initialProblem,
    questions: [],
    answers: [],
    report: '',
    isLoading: false,
  });

  const updateUserInfo = useCallback((data: Partial<UserInfo>) => {
    setState(prev => ({
      ...prev,
      userInfo: { ...prev.userInfo, ...data },
    }));
  }, []);

  const updateProblem = useCallback((data: Partial<ProblemInfo>) => {
    setState(prev => ({
      ...prev,
      problem: { ...prev.problem, ...data },
    }));
  }, []);

  const handleAnswer = useCallback((questionId: string, questionText: string, answer: string) => {
    setState(prev => {
      const existingIndex = prev.answers.findIndex(a => a.question_id === questionId);
      const newAnswer: Answer = { question_id: questionId, question_text: questionText, answer };
      
      if (existingIndex >= 0) {
        const newAnswers = [...prev.answers];
        newAnswers[existingIndex] = newAnswer;
        return { ...prev, answers: newAnswers };
      }
      
      return { ...prev, answers: [...prev.answers, newAnswer] };
    });
  }, []);

  const goToStep = useCallback((step: WidgetState['step']) => {
    setState(prev => ({ ...prev, step }));
  }, []);

  const handleProblemNext = useCallback(() => {
    setState(prev => ({ ...prev, step: 'questions', isLoading: true }));
    
    // Simulate API call to get questions
    setTimeout(() => {
      setState(prev => ({
        ...prev,
        questions: MOCK_QUESTIONS,
        isLoading: false,
      }));
    }, 1500);
  }, []);

  const handleQuestionsNext = useCallback(() => {
    setState(prev => ({ ...prev, step: 'report', isLoading: true }));
    
    // Simulate API call to generate report
    setTimeout(() => {
      setState(prev => ({
        ...prev,
        report: MOCK_REPORT,
        isLoading: false,
      }));
    }, 2000);
  }, []);

  const handleRestart = useCallback(() => {
    setState({
      step: 'user_info',
      userInfo: initialUserInfo,
      problem: initialProblem,
      questions: [],
      answers: [],
      report: '',
      isLoading: false,
    });
  }, []);

  const currentStepNumber = STEP_MAP[state.step];

  return (
    <>
      {/* Floating trigger button */}
      <Button
        variant="widget"
        size="icon-lg"
        onClick={() => setIsOpen(true)}
        className={cn(
          'fixed bottom-6 right-6 z-50',
          isOpen && 'scale-0 opacity-0'
        )}
      >
        <MessageCircle className="w-6 h-6" />
      </Button>

      {/* Widget overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div 
            className="w-full max-w-md bg-widget-bg rounded-2xl widget-shadow overflow-hidden slide-up flex flex-col max-h-[85vh] sm:max-h-[700px]"
            onClick={(e) => e.stopPropagation()}
          >
            <WidgetHeader onClose={() => setIsOpen(false)} step={state.step} />
            <StepIndicator currentStep={currentStepNumber} totalSteps={4} />
            
            <div className="flex-1 overflow-y-auto">
              {state.step === 'user_info' && (
                <UserInfoStep
                  data={state.userInfo}
                  onUpdate={updateUserInfo}
                  onNext={() => goToStep('problem')}
                />
              )}
              
              {state.step === 'problem' && (
                <ProblemStep
                  data={state.problem}
                  onUpdate={updateProblem}
                  onNext={handleProblemNext}
                  onBack={() => goToStep('user_info')}
                />
              )}
              
              {state.step === 'questions' && (
                <QuestionsStep
                  questions={state.questions}
                  answers={state.answers}
                  onAnswer={handleAnswer}
                  onNext={handleQuestionsNext}
                  onBack={() => goToStep('problem')}
                  isLoading={state.isLoading}
                />
              )}
              
              {state.step === 'report' && (
                <ReportStep
                  report={state.report}
                  isLoading={state.isLoading}
                  onBack={() => goToStep('questions')}
                  onRestart={handleRestart}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
