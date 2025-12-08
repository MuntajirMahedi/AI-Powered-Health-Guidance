import { useState, useCallback } from 'react';
import { WidgetHeader } from './WidgetHeader';
import { StepIndicator } from './StepIndicator';
import { UserInfoStep } from './UserInfoStep';
import { ProblemStep } from './ProblemStep';
import { QuestionsStep } from './QuestionsStep';
import { ReportStep } from './ReportStep';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { WidgetState, UserInfo, ProblemInfo, Question, Answer } from '@/types/medical';
import { cn } from '@/lib/utils';
import { useToast } from '@/components/ui/use-toast';


// 🔑 FRONTEND GEMINI CONFIG
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
const GEMINI_MODEL = 'gemini-2.5-flash';

// 🧠 Master prompt to control Gemini behaviour
const MASTER_PROMPT = `
You are an AI medical information assistant embedded in a small widget.

ROLE & SAFETY:
- You NEVER diagnose, prescribe, or replace a doctor.
- You ONLY provide general, cautious, educational information.
- You must follow medical safety: no dosages, no strong prescriptions, no certainty about diseases.
- Always recommend seeing a real doctor for ongoing, severe or worrying symptoms.
- In emergencies (severe chest pain, trouble breathing, confusion, etc.), recommend immediate emergency care.

INPUT FORMAT (JSON):
{
  "mode": "questions" | "report",
  "user": {
    "name": string,
    "age": number,
    "gender": string,
    "email": string,
    "region": string
  },
  "problem": {
    "duration": string,
    "disease_type": string,
    "user_description": string
  },
  "answers": [
    { "question_id": string, "question_text": string, "answer": string }
  ]
}

MODE "questions":
- Goal: generate 5–30 very relevant follow-up questions.
- Tailor them to age, gender, duration, disease_type and user_description.
- Allowed question types:
  - "yes_no_maybe"
  - "multi_choice"
  - "numeric"
- Ask about: severity, location, progression, associated symptoms, red flags, relevant factors by age/gender.
- Do NOT give any explanation, interpretation or advice here, ONLY questions.
- STRICT JSON OUTPUT ONLY, no extra text:

{
  "questions": [
    {
      "id": "q1",
      "type": "yes_no",
      "text": "Do you currently have a fever (feeling hot with or without a thermometer)?"
    },
    {
      "id": "q2",
      "type": "multi_choice",
      "text": "Where is your pain mainly located?",
      "options": ["Head", "Chest", "Upper abdomen", "Lower abdomen", "Back", "Other / not sure"]
    }
    // 5–30 total
  ]
}

MODE "report":
- Use user info + problem + all answers to generate a clear, concise educational report.
- Sections (in Markdown):
  1) Summary of inputs
  2) What this might mean (general info, very cautious)
  3) Self-care / home measures (low-risk, generic)
  4) High-level OTC info (no dosages, no strong prescription drugs)
  5) Warning signs needing urgent medical help
  6) Next steps with a doctor
  7) Legal disclaimer and safety

- Do NOT say "you have X". Use phrases like "could be related to", "might suggest", "in general".
- Output MUST be clean Markdown text (no JSON).

At the end of every report, append this exact disclaimer:

"This tool does not provide a medical diagnosis or treatment. It is for general information only and may not cover all possibilities. Always consult a qualified doctor for personal medical advice. In case of emergency or rapidly worsening symptoms, contact local emergency services immediately."

Now read the JSON after INPUT_JSON and respond according to the mode and output format.
`;

// Types for the Gemini request payload
interface GeminiPayload {
  mode: 'questions' | 'report';
  user: {
    name: string;
    age: number;
    gender: string;
    email: string;
    region: string;
  };
  problem: {
    duration: string;
    disease_type: string;
    user_description: string;
  };
  answers: Answer[];
}

// Generic Gemini call from the browser
async function callGemini(payload: GeminiPayload): Promise<string> {
  if (!GEMINI_API_KEY) {
    throw new Error('Missing VITE_GEMINI_API_KEY');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const body = {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text:
              MASTER_PROMPT +
              '\n\nINPUT_JSON:\n' +
              JSON.stringify(payload, null, 2),
          },
        ],
      },
    ],
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error('Gemini HTTP error:', errText);
    throw new Error('Gemini HTTP error');
  }

  const data = await res.json();
  const text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ??
    JSON.stringify(data, null, 2);

  return text;
}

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
  const { toast } = useToast();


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

  const handleAnswer = useCallback(
    (questionId: string, questionText: string, answer: string) => {
      setState(prev => {
        const existingIndex = prev.answers.findIndex(
          a => a.question_id === questionId,
        );
        const newAnswer: Answer = {
          question_id: questionId,
          question_text: questionText,
          answer,
        };

        if (existingIndex >= 0) {
          const newAnswers = [...prev.answers];
          newAnswers[existingIndex] = newAnswer;
          return { ...prev, answers: newAnswers };
        }

        return { ...prev, answers: [...prev.answers, newAnswer] };
      });
    },
    [],
  );

  const goToStep = useCallback((step: WidgetState['step']) => {
    setState(prev => ({ ...prev, step }));
  }, []);

  /**
   * STEP 2 -> STEP 3
   * When user finishes "Problem" step and clicks Continue:
   *  - Go to "questions" step
   *  - Show loading
   *  - Call Gemini with mode = "questions"
   *  - Store questions in state
   */
const handleProblemNext = useCallback(async () => {
  // Move to questions step and show loader
  setState(prev => ({
    ...prev,
    step: 'questions',
    isLoading: true,
    questions: [],
    answers: [],
  }));

  try {
    // Capture a snapshot of current user & problem
    const { userInfo, problem } = state;

    const payload: GeminiPayload = {
      mode: 'questions',
      user: {
        name: userInfo.name,
        age: Number(userInfo.age),
        gender: userInfo.gender,
        email: userInfo.email,
        region: userInfo.region || 'unknown',
      },
      problem: {
        duration: problem.duration,
        disease_type: problem.disease_type,
        user_description: problem.user_description,
      },
      answers: [],
    };

    const raw = await callGemini(payload);

    // 🧹 strip ```json ... ``` if Gemini wrapped the JSON
    let cleaned = raw.trim();
    if (cleaned.startsWith('```')) {
      cleaned = cleaned.replace(/^```[a-zA-Z]*\s*/, '');
    }
    if (cleaned.endsWith('```')) {
      cleaned = cleaned.replace(/```$/, '');
    }
    cleaned = cleaned.trim();

    let parsed: { questions: Question[] };
    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      console.error('Failed to parse questions JSON:', err, { raw, cleaned });
      throw new Error('Unable to parse AI questions JSON');
    }

    setState(prev => ({
      ...prev,
      questions: parsed.questions ?? [],
      isLoading: false,
    }));
} catch (error) {
  console.error(error);
  setState(prev => ({
    ...prev,
    isLoading: false,
    step: 'problem',
  }));
  toast({
    variant: 'destructive',
    title: 'Unable to generate questions',
    description: 'Something went wrong while preparing your questions. Please try again.',
  });
}

}, [state.userInfo, state.problem]);


  /**
   * STEP 3 -> STEP 4
   * When user finishes questions and clicks "Get Report":
   *  - Go to "report" step
   *  - Show loading
   *  - Call Gemini with mode = "report"
   *  - Store report (Markdown string) in state
   */
  const handleQuestionsNext = useCallback(async () => {
    setState(prev => ({
      ...prev,
      step: 'report',
      isLoading: true,
    }));

    try {
      const { userInfo, problem, answers } = state;

      const payload: GeminiPayload = {
        mode: 'report',
        user: {
          name: userInfo.name,
          age: Number(userInfo.age),
          gender: userInfo.gender,
          email: userInfo.email,
          region: userInfo.region || 'unknown',
        },
        problem: {
          duration: problem.duration,
          disease_type: problem.disease_type,
          user_description: problem.user_description,
        },
        answers,
      };

      const raw = await callGemini(payload);

      // raw is Markdown text
      setState(prev => ({
        ...prev,
        report: raw,
        isLoading: false,
      }));
} catch (error) {
  console.error(error);
  setState(prev => ({
    ...prev,
    isLoading: false,
    step: 'questions',
  }));
  toast({
    variant: 'destructive',
    title: 'Unable to generate report',
    description: 'Something went wrong while generating your report. Please try again.',
  });
}

  }, [state.userInfo, state.problem, state.answers]);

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
          isOpen && 'scale-0 opacity-0',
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
            onClick={e => e.stopPropagation()}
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
    userInfo={state.userInfo}
    problem={state.problem}
  />
)}

            </div>
          </div>
        </div>
      )}
    </>
  );
}
