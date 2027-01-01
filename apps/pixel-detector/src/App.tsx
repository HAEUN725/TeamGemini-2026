import { useCallback, useEffect, useState } from 'react';
import { IntroScreen } from './components/IntroScreen';
import { ResultScreen } from './components/ResultScreen';
import { TestAlignment } from './components/TestAlignment';
import { TestColor } from './components/TestColor';
import { TestSize } from './components/TestSize';
import { TestSpacing } from './components/TestSpacing';
import { TestStroke } from './components/TestStroke';
import { TopBar } from './components/TopBar';
import { PersistedGameState, TestResult } from './types/game';
import { generateAllChallenges, TEST_ORDER } from './utils/challenges';
import { playComplete, playSelect, setSoundEnabled } from './utils/sound';

const STORAGE_KEY = 'human_pixel_detector_session_v1';
const STATE_VERSION = 1;

function createFreshState(): PersistedGameState {
  return {
    version: STATE_VERSION,
    phase: 'intro',
    currentTestIndex: 0,
    challenges: generateAllChallenges(),
    results: {},
  };
}

function loadInitialState(): PersistedGameState {
  if (typeof window === 'undefined') return createFreshState();
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return createFreshState();
    const parsed = JSON.parse(raw) as PersistedGameState;
    if (
      parsed &&
      parsed.version === STATE_VERSION &&
      parsed.challenges &&
      typeof parsed.currentTestIndex === 'number' &&
      (parsed.phase === 'intro' || parsed.phase === 'test' || parsed.phase === 'result')
    ) {
      // Guard against incomplete result state
      if (parsed.phase === 'result') {
        const allPresent = TEST_ORDER.every((id) => Boolean(parsed.results?.[id]));
        if (!allPresent) return createFreshState();
      }
      return parsed;
    }
  } catch {
    // Ignore storage errors and return fresh state
  }
  return createFreshState();
}

export default function App() {
  const [gameState, setGameState] = useState<PersistedGameState>(loadInitialState);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [sessionNonce, setSessionNonce] = useState<number>(1);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch {
      // Ignore quota / privacy mode storage errors
    }
  }, [gameState]);

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      return next;
    });
  }, []);

  const handleStartTest = useCallback(() => {
    playSelect();
    setSessionNonce((n) => n + 1);
    setGameState({
      version: STATE_VERSION,
      phase: 'test',
      currentTestIndex: 0,
      challenges: generateAllChallenges(),
      results: {},
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHome = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      phase: 'intro',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCompleteTest = useCallback((result: TestResult) => {
    setGameState((prev) => {
      // Guard against duplicate score submissions for the same test step
      if (prev.results[result.id]) {
        return prev;
      }

      const nextResults = {
        ...prev.results,
        [result.id]: result,
      };
      const nextIndex = prev.currentTestIndex + 1;

      if (nextIndex >= TEST_ORDER.length) {
        playComplete();
        return {
          ...prev,
          results: nextResults,
          phase: 'result',
        };
      }

      return {
        ...prev,
        results: nextResults,
        currentTestIndex: nextIndex,
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const orderedResults: TestResult[] = TEST_ORDER.map((id) => gameState.results[id]).filter(
    (item): item is TestResult => Boolean(item)
  );

  const completedCount = orderedResults.length;
  const currentTestId = TEST_ORDER[gameState.currentTestIndex];

  return (
    <div className="min-h-screen lab-grid-bg flex flex-col text-[#17171B]">
      <TopBar
        phase={gameState.phase}
        currentTestIndex={gameState.currentTestIndex}
        completedCount={completedCount}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onGoHome={handleGoHome}
      />

      <main className="flex-1 flex flex-col justify-center">
        {gameState.phase === 'intro' && <IntroScreen onStart={handleStartTest} />}

        {gameState.phase === 'test' && currentTestId === 'alignment' && (
          <TestAlignment
            key={`alignment-${sessionNonce}`}
            challenge={gameState.challenges.alignment}
            onComplete={handleCompleteTest}
          />
        )}

        {gameState.phase === 'test' && currentTestId === 'size' && (
          <TestSize
            key={`size-${sessionNonce}`}
            challenge={gameState.challenges.size}
            onComplete={handleCompleteTest}
          />
        )}

        {gameState.phase === 'test' && currentTestId === 'spacing' && (
          <TestSpacing
            key={`spacing-${sessionNonce}`}
            challenge={gameState.challenges.spacing}
            onComplete={handleCompleteTest}
          />
        )}

        {gameState.phase === 'test' && currentTestId === 'stroke' && (
          <TestStroke
            key={`stroke-${sessionNonce}`}
            challenge={gameState.challenges.stroke}
            onComplete={handleCompleteTest}
          />
        )}

        {gameState.phase === 'test' && currentTestId === 'color' && (
          <TestColor
            key={`color-${sessionNonce}`}
            challenge={gameState.challenges.color}
            onComplete={handleCompleteTest}
          />
        )}

        {gameState.phase === 'result' && orderedResults.length === 5 && (
          <ResultScreen results={orderedResults} onRetry={handleStartTest} />
        )}
      </main>

      <footer className="py-5 px-4 text-center text-xs text-[#8B8E9E]">
        <span className="font-display font-bold text-[#5F6170]">HUMAN PIXEL DETECTOR</span>
        <span className="mx-2" aria-hidden="true">·</span>
        <span>인간 픽셀 감별사</span>
      </footer>
    </div>
  );
}
