import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Question, Answer } from '@/types/medical';
import { ArrowLeft, ArrowRight, Check, Circle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuestionsStepProps {
  questions: Question[];
  answers: Answer[];
  onAnswer: (questionId: string, questionText: string, answer: string) => void;
  onNext: () => void;
  onBack: () => void;
  isLoading: boolean;
}

export function QuestionsStep({ 
  questions, 
  answers, 
  onAnswer, 
  onNext, 
  onBack,
  isLoading 
}: QuestionsStepProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers.find(a => a.question_id === currentQuestion?.id);
  const allAnswered = questions.length > 0 && answers.length === questions.length;
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  // Auto-next only for YES/NO and MULTI CHOICE
  const handleAnswer = (answer: string) => {
    if (!currentQuestion) return;

    onAnswer(currentQuestion.id, currentQuestion.text, answer);

    if (currentQuestion.type !== "numeric") {
      if (currentIndex < questions.length - 1) {
        setTimeout(() => setCurrentIndex(currentIndex + 1), 200);
      }
    }
  };

  const goNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (isLoading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[300px] fade-in">
        <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
        <p className="text-sm text-muted-foreground text-center">
          Preparing personalized questions based on your symptoms...
        </p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[300px] fade-in">
        <p className="text-sm text-muted-foreground text-center">
          No questions available. Please go back and try again.
        </p>
        <Button variant="outline" onClick={onBack} className="mt-4">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full fade-in">
      
      {/* Progress bar */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>{answers.length} answered</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Block */}
      <div className="flex-1 p-5">
        <div className="bg-question-card border border-border rounded-xl p-5 shadow-sm">
          <p className="text-sm font-medium text-foreground mb-4 leading-relaxed">
            {currentQuestion.text}
          </p>

          {/* YES/NO/MAYBE */}
          {currentQuestion.type === 'yes_no' && (
            <div className="grid grid-cols-3 gap-3">
              {['Yes', 'No', 'Maybe'].map(option => {
                const value =
                  option === 'Yes' ? 'yes' :
                  option === 'No' ? 'no' :
                  'maybe';

                const isSelected = currentAnswer?.answer === value;

                return (
                  <button
                    key={option}
                    onClick={() => handleAnswer(value)}
                    className={cn(
                      'flex items-center justify-center gap-2 p-3 rounded-lg border-2 text-center text-xs sm:text-sm transition-all duration-200',
                      isSelected
                        ? 'border-primary bg-accent text-primary'
                        : 'border-border hover:border-primary/50 hover:bg-accent/50'
                    )}
                  >
                    {isSelected ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Circle className="w-4 h-4" />
                    )}
                    <span className="font-medium">{option}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* MULTI-CHOICE */}
          {currentQuestion.type === 'multi_choice' && currentQuestion.options && (
            <div className="space-y-2">
              {currentQuestion.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className={cn(
                    'w-full flex items-center gap-3 p-3 rounded-lg border-2 text-left transition-all duration-200',
                    currentAnswer?.answer === option
                      ? 'border-primary bg-accent text-primary'
                      : 'border-border hover:border-primary/50 hover:bg-accent/50'
                  )}
                >
                  {currentAnswer?.answer === option ? (
                    <Check className="w-4 h-4 flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 flex-shrink-0" />
                  )}
                  <span className="text-sm">{option}</span>
                </button>
              ))}
            </div>
          )}

          {/* NUMERIC (No Auto Next) */}
          {currentQuestion.type === 'numeric' && (
            <Input
              type="number"
              placeholder="Enter a number"
              value={currentAnswer?.answer || ''}
              onChange={(e) =>
                onAnswer(currentQuestion.id, currentQuestion.text, e.target.value)
              }
              className="text-center text-lg"
            />
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="p-5 pt-0 space-y-3">
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            onClick={currentIndex === 0 ? onBack : goPrev}
            className="flex-1"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            {currentIndex === 0 ? 'Back' : 'Previous'}
          </Button>
          
          {currentIndex < questions.length - 1 ? (
            <Button 
              variant="medical-outline"
              onClick={goNext}
              disabled={!currentAnswer}
              className="flex-1"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button 
              variant="medical"
              onClick={onNext}
              disabled={!allAnswered}
              className="flex-1"
            >
              Get Report
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>

        {/* Quick Dots */}
        <div className="flex justify-center gap-1.5 flex-wrap">
          {questions.map((q, i) => {
            const isAnswered = answers.some(a => a.question_id === q.id);
            return (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(i)}
                className={cn(
                  'w-2 h-2 rounded-full transition-all',
                  i === currentIndex && 'w-4 bg-primary',
                  i !== currentIndex && isAnswered && 'bg-step-complete',
                  i !== currentIndex && !isAnswered && 'bg-muted-foreground/30'
                )}
              />
            );
          })}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-2">
          Developed by <span className="font-semibold text-primary">DOT IT Services</span>
        </p>
      </div>
    </div>
  );
}
