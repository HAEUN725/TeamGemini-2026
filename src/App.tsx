import { useEffect, useMemo, useState } from 'react';
import { LandingScreen } from './components/LandingScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { QUESTIONS } from './data/questions';
import { useEraPosters } from './hooks/useEraPosters';
import { useSpecimenImages } from './hooks/useSpecimenImages';
import { ERA_ORDER, EraId, SpecimenId, TestResult } from './types/designTest';
import {
  buildPreviewResultForEra,
  calculateTestResult,
  createSessionOptionOrder,
  decodeAnswersFromCode,
} from './utils/scoring';

type Screen = 'landing' | 'quiz' | 'analyzing' | 'result';

function parseInitialStateFromUrl(): {
  screen: Screen;
  answers: Record<number, SpecimenId>;
  previewEraId: EraId | null;
} {
  if (typeof window === 'undefined') {
    return { screen: 'landing', answers: {}, previewEraId: null };
  }
  const params = new URLSearchParams(window.location.search);
  const code = params.get('r');
  if (code) {
    const decoded = decodeAnswersFromCode(code);
    if (decoded) {
      return { screen: 'result', answers: decoded, previewEraId: null };
    }
  }
  const eraParam = params.get('era') as EraId | null;
  if (eraParam && ERA_ORDER.includes(eraParam)) {
    return { screen: 'result', answers: {}, previewEraId: eraParam };
  }
  return { screen: 'landing', answers: {}, previewEraId: null };
}

export default function App() {
  const initial = useMemo(() => parseInitialStateFromUrl(), []);
  const specimenStore = useSpecimenImages();
  const posterStore = useEraPosters();

  const [screen, setScreen] = useState<Screen>(initial.screen);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, SpecimenId>>(initial.answers);
  const [optionOrder, setOptionOrder] = useState<Record<number, number[]>>(() =>
    createSessionOptionOrder()
  );
  const [previewEraId, setPreviewEraId] = useState<EraId | null>(initial.previewEraId);
  const [tickerIndex, setTickerIndex] = useState(0);

  const hasCompleteAnswers = Object.keys(answers).length === QUESTIONS.length;

  const personalResult: TestResult | null = useMemo(() => {
    if (!hasCompleteAnswers) return null;
    return calculateTestResult(answers);
  }, [answers, hasCompleteAnswers]);

  const activeResult: TestResult | null = useMemo(() => {
    if (previewEraId) {
      return buildPreviewResultForEra(previewEraId);
    }
    return personalResult;
  }, [previewEraId, personalResult]);

  // Brief kinetic era-year ticker during analysis transition (strictly depends only on screen)
  useEffect(() => {
    if (screen !== 'analyzing') return;
    const interval = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % ERA_ORDER.length);
    }, 75);
    const done = window.setTimeout(() => {
      setScreen('result');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 680);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(done);
    };
  }, [screen]);

  const clearUrlQuery = () => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (url.search) {
      url.search = '';
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleStartTest = () => {
    clearUrlQuery();
    setAnswers({});
    setPreviewEraId(null);
    setOptionOrder(createSessionOptionOrder());
    specimenStore.reshuffleSpecimens();
    posterStore.reshufflePosters();
    setCurrentIndex(0);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleGoHome = () => {
    clearUrlQuery();
    setPreviewEraId(null);
    setScreen('landing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectAnswer = (questionId: number, specimenId: SpecimenId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: specimenId,
    }));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(QUESTIONS.length - 1, prev + 1));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleFinish = () => {
    setPreviewEraId(null);
    setScreen('analyzing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleInspectEra = (eraId: EraId) => {
    if (personalResult && personalResult.winningEra.id === eraId) {
      setPreviewEraId(null);
    } else {
      setPreviewEraId(eraId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (screen === 'landing') {
    return <LandingScreen specimenStore={specimenStore} onStart={handleStartTest} />;
  }

  if (screen === 'quiz') {
    return (
      <QuizScreen
        questions={QUESTIONS}
        currentIndex={currentIndex}
        answers={answers}
        optionOrder={optionOrder}
        specimenStore={specimenStore}
        onSelectAnswer={handleSelectAnswer}
        onPrev={handlePrev}
        onNext={handleNext}
        onFinish={handleFinish}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'analyzing') {
    return (
      <div className="min-h-screen bg-[#111111] text-[#F6F6F3] flex flex-col items-center justify-center px-6 text-center">
        <p className="font-mono-code text-xs tracking-[0.2em] text-[#9A9A94] uppercase mb-5">
          DESIGN TIME MACHINE · CALIBRATING ERA
        </p>
        <div className="font-display text-[5rem] sm:text-[7.5rem] leading-none tabular-nums tracking-tight text-white">
          {ERA_ORDER[tickerIndex]}
        </div>
        <p className="mt-6 text-sm sm:text-base text-[#C4C4BE]">
          12개의 시각적 선택을 분석해 당신의 디자인 시대를 출력하고 있습니다...
        </p>
      </div>
    );
  }

  if (screen === 'result' && activeResult) {
    return (
      <ResultScreen
        result={activeResult}
        answers={hasCompleteAnswers ? answers : null}
        posterStore={posterStore}
        isPreviewMode={Boolean(previewEraId)}
        onRestart={handleStartTest}
        onInspectEra={handleInspectEra}
        onReturnToMyResult={personalResult ? () => setPreviewEraId(null) : undefined}
      />
    );
  }

  return <LandingScreen specimenStore={specimenStore} onStart={handleStartTest} />;
}
