import { useCallback, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { CompilingScreen } from './components/CompilingScreen';
import { LandingScreen } from './components/LandingScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { calculateToolResult, QUIZ_QUESTIONS } from './data/questions';
import { ScreenState, ToolId } from './types/quiz';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('landing');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [matchedToolId, setMatchedToolId] = useState<ToolId>('undo');

  const handleStart = () => {
    setAnswers({});
    setQuestionIndex(0);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (questionId: number, optionId: 'A' | 'B' | 'C' | 'D') => {
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);

    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      const computedResult = calculateToolResult(nextAnswers);
      setMatchedToolId(computedResult);
      setScreen('compiling');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (questionIndex === 0) {
      setScreen('landing');
    } else {
      setQuestionIndex((prev) => prev - 1);
    }
  };

  const handleCompileComplete = useCallback(() => {
    setScreen('result');
  }, []);

  const handleRestart = () => {
    setAnswers({});
    setQuestionIndex(0);
    setScreen('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const frameLabel = {
    landing: 'Frame 01 · Landing',
    quiz: `Frame 02 · Quiz (${questionIndex + 1}/8)`,
    compiling: 'Frame 03 · Compiling',
    result: 'Frame 04 · Spec Sheet',
  }[screen];

  return (
    <div className="figma-canvas-bg min-h-dvh w-full flex flex-col items-center justify-center px-4 py-6 sm:py-10">
      {/* Centered Mobile-First Figma Artboard Container (max-width: 460px) */}
      <main className="w-full max-w-[460px] mx-auto">
        {/* Subtle Figma Canvas Frame Header Above Artboard */}
        <div className="flex items-center justify-between px-1 mb-2 font-mono text-[11px] text-[#6B7280] select-none">
          <span className="font-medium text-[#0D99FF]">{frameLabel}</span>
          <span className="tabular-nums">460 × Auto</span>
        </div>

        <AnimatePresence mode="wait">
          {screen === 'landing' && (
            <LandingScreen key="landing" onStart={handleStart} />
          )}

          {screen === 'quiz' && (
            <QuizScreen
              key="quiz"
              questions={QUIZ_QUESTIONS}
              currentIndex={questionIndex}
              selectedOptionId={answers[QUIZ_QUESTIONS[questionIndex].id]}
              onSelectOption={handleSelectOption}
              onBack={handleBack}
            />
          )}

          {screen === 'compiling' && (
            <CompilingScreen key="compiling" onComplete={handleCompileComplete} />
          )}

          {screen === 'result' && (
            <ResultScreen
              key="result"
              matchedToolId={matchedToolId}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
