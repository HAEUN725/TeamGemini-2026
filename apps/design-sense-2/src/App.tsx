import { useCallback, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { LandingView } from './components/LandingView';
import { ResultView } from './components/ResultView';
import { TopBar } from './components/TopBar';
import { Test01ColorMemory } from './components/tests/Test01ColorMemory';
import { Test02FontDetective } from './components/tests/Test02FontDetective';
import { Test03GridDetective } from './components/tests/Test03GridDetective';
import { Test04TypographyRestoration } from './components/tests/Test04TypographyRestoration';
import { Test05VisualMemory } from './components/tests/Test05VisualMemory';
import { COLOR_POOL } from './data/colorPool';
import { FONT_SETS } from './data/fontSets';
import { GRID_PROBLEMS } from './data/gridProblems';
import { TYPOGRAPHY_PROBLEMS } from './data/typographyProblems';
import { VISUAL_MEMORY_PROBLEMS } from './data/visualMemoryProblems';
import { GameSessionProblems, TestScoreRecord } from './types/game';
import { getBestScore, getGradeForScore, saveBestScore } from './utils/scoring';
import { labSound } from './utils/sound';

type ScreenState = 'landing' | 'playing' | 'result';

const TEST_TITLES = [
  'COLOR MEMORY',
  'FONT DETECTIVE',
  'GRID DETECTIVE',
  'TYPOGRAPHY RESTORATION',
  'VISUAL MEMORY',
];

function pickNonRepeating<T extends { id: string }>(
  pool: T[],
  lastId?: string
): T {
  const candidates =
    lastId && pool.length > 1 ? pool.filter((item) => item.id !== lastId) : pool;
  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx];
}

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('landing');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [sessionId, setSessionId] = useState<number>(0);
  const [problems, setProblems] = useState<GameSessionProblems | null>(null);
  const [results, setResults] = useState<TestScoreRecord[]>([]);
  const [bestScore, setBestScore] = useState<number | null>(() => getBestScore());
  const [isNewBest, setIsNewBest] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);

  const [timerState, setTimerState] = useState<{
    seconds: number | null;
    maxSeconds: number | null;
    label?: string;
  }>({ seconds: null, maxSeconds: null, label: undefined });

  const lastProblemIdsRef = useRef<{
    color?: string;
    font?: string;
    grid?: string;
    typography?: string;
    visual?: string;
  }>({});

  const handleTimerUpdate = useCallback(
    (seconds: number | null, maxSeconds: number | null = null, label?: string) => {
      setTimerState({ seconds, maxSeconds, label });
    },
    []
  );

  const startNewSession = useCallback(() => {
    const prev = lastProblemIdsRef.current;
    const nextProblems: GameSessionProblems = {
      color: pickNonRepeating(COLOR_POOL, prev.color),
      font: pickNonRepeating(FONT_SETS, prev.font),
      grid: pickNonRepeating(GRID_PROBLEMS, prev.grid),
      typography: pickNonRepeating(TYPOGRAPHY_PROBLEMS, prev.typography),
      visual: pickNonRepeating(VISUAL_MEMORY_PROBLEMS, prev.visual),
    };

    lastProblemIdsRef.current = {
      color: nextProblems.color.id,
      font: nextProblems.font.id,
      grid: nextProblems.grid.id,
      typography: nextProblems.typography.id,
      visual: nextProblems.visual.id,
    };

    setProblems(nextProblems);
    setResults([]);
    setStepIndex(0);
    setIsNewBest(false);
    setTimerState({ seconds: null, maxSeconds: null, label: undefined });
    setSessionId((id) => id + 1);
    setScreen('playing');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleGoHome = useCallback(() => {
    setScreen('landing');
    setTimerState({ seconds: null, maxSeconds: null, label: undefined });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      labSound.muted = next;
      return next;
    });
  }, []);

  const handleStepComplete = useCallback(
    (record: TestScoreRecord) => {
      setResults((prev) => {
        const updated = [...prev, record];
        if (stepIndex >= 4) {
          const total = updated.reduce((sum, r) => sum + r.score, 0);
          const saved = saveBestScore(total);
          setBestScore(saved.bestScore);
          setIsNewBest(saved.isNewBest);
          setScreen('result');
          setTimerState({ seconds: null, maxSeconds: null, label: undefined });
          labSound.finish();
        } else {
          setStepIndex((s) => s + 1);
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        return updated;
      });
    },
    [stepIndex]
  );

  const totalScore = results.reduce((sum, r) => sum + r.score, 0);
  const grade = getGradeForScore(totalScore);

  return (
    <div className="min-h-[100dvh] flex flex-col lab-grid-bg">
      <TopBar
        currentStepIndex={screen === 'playing' ? stepIndex : null}
        totalSteps={5}
        currentTestTitle={screen === 'playing' ? TEST_TITLES[stepIndex] : undefined}
        timerSeconds={screen === 'playing' ? timerState.seconds : null}
        timerMaxSeconds={screen === 'playing' ? timerState.maxSeconds : null}
        timerLabel={screen === 'playing' ? timerState.label : undefined}
        muted={muted}
        onToggleMute={handleToggleMute}
        onGoHome={handleGoHome}
      />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          {screen === 'landing' && (
            <LandingView
              key="landing"
              bestScore={bestScore}
              onStart={startNewSession}
            />
          )}

          {screen === 'playing' && problems && (
            <div key={`session-${sessionId}-step-${stepIndex}`}>
              {stepIndex === 0 && (
                <Test01ColorMemory
                  problem={problems.color}
                  onTimerUpdate={handleTimerUpdate}
                  onComplete={handleStepComplete}
                />
              )}
              {stepIndex === 1 && (
                <Test02FontDetective
                  problem={problems.font}
                  onTimerUpdate={handleTimerUpdate}
                  onComplete={handleStepComplete}
                />
              )}
              {stepIndex === 2 && (
                <Test03GridDetective
                  problem={problems.grid}
                  onTimerUpdate={handleTimerUpdate}
                  onComplete={handleStepComplete}
                />
              )}
              {stepIndex === 3 && (
                <Test04TypographyRestoration
                  problem={problems.typography}
                  onTimerUpdate={handleTimerUpdate}
                  onComplete={handleStepComplete}
                />
              )}
              {stepIndex === 4 && (
                <Test05VisualMemory
                  problem={problems.visual}
                  onTimerUpdate={handleTimerUpdate}
                  onComplete={handleStepComplete}
                />
              )}
            </div>
          )}

          {screen === 'result' && (
            <ResultView
              key={`result-${sessionId}`}
              totalScore={totalScore}
              grade={grade}
              results={results}
              bestScore={bestScore ?? totalScore}
              isNewBest={isNewBest}
              onRetry={startNewSession}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
