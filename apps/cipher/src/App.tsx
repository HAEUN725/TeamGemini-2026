import { useCallback, useEffect, useState } from 'react';
import { EndingSequence } from './components/EndingSequence';
import { LandingScreen } from './components/LandingScreen';
import { ResultScreen } from './components/ResultScreen';
import { WorkspaceScreen } from './components/WorkspaceScreen';
import type { PuzzleId, SavedGameState } from './types/game';
import {
  playAccessDenied,
  playFileDecrypted,
  playKeyClick,
  playVaultUnlocked,
} from './utils/sound';
import { verifyPuzzleAnswer } from './utils/validator';

const STORAGE_KEY = 'cipher_chamber_state_v1';
const STATE_VERSION = 1;

function createInitialState(): SavedGameState {
  return {
    version: STATE_VERSION,
    screen: 'LANDING',
    activePuzzleId: 1,
    highestUnlockedId: 1,
    solvedFiles: {},
    unlockedHints: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
    wrongAttempts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
    notes: {},
    elapsedMs: 0,
    startedAtIso: null,
    completedAtIso: null,
    soundEnabled: true,
  };
}

function loadSavedState(): SavedGameState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<SavedGameState>;
    if (parsed.version !== STATE_VERSION) return createInitialState();

    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      unlockedHints: { ...base.unlockedHints, ...(parsed.unlockedHints ?? {}) },
      wrongAttempts: { ...base.wrongAttempts, ...(parsed.wrongAttempts ?? {}) },
      solvedFiles: { ...(parsed.solvedFiles ?? {}) },
      notes: { ...(parsed.notes ?? {}) },
      // Always resume cleanly to LANDING or WORKSPACE/RESULT (never stuck mid-ending animation)
      screen: parsed.screen === 'ENDING' ? 'RESULT' : parsed.screen ?? 'LANDING',
    };
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [state, setState] = useState<SavedGameState>(() => loadSavedState());
  const [feedback, setFeedback] = useState<'IDLE' | 'DENIED' | 'DECRYPTED'>('IDLE');
  const [feedbackNonce, setFeedbackNonce] = useState(0);

  const isCompleted = Boolean(state.solvedFiles[7]);
  const solvedCount = Object.keys(state.solvedFiles).length;
  const hasProgress =
    solvedCount > 0 ||
    state.elapsedMs > 0 ||
    Object.values(state.notes).some((n) => n.trim().length > 0) ||
    Object.values(state.unlockedHints).some((h) => h > 0);

  // Persist every state transition to LocalStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [state]);

  // Active play clock ticks only while inside WORKSPACE before full completion
  useEffect(() => {
    if (state.screen !== 'WORKSPACE' || isCompleted) return;
    let lastTick = Date.now();
    const timer = window.setInterval(() => {
      const now = Date.now();
      const delta = Math.min(now - lastTick, 5000);
      lastTick = now;
      setState((prev) => ({
        ...prev,
        elapsedMs: prev.elapsedMs + delta,
      }));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [state.screen, isCompleted]);

  const handleStartOrResume = useCallback(() => {
    playKeyClick(state.soundEnabled);
    setFeedback('IDLE');
    setState((prev) => ({
      ...prev,
      screen: 'WORKSPACE',
      startedAtIso: prev.startedAtIso ?? new Date().toISOString(),
    }));
  }, [state.soundEnabled]);

  const handleSelectPuzzle = useCallback(
    (id: PuzzleId) => {
      if (id > state.highestUnlockedId) return;
      playKeyClick(state.soundEnabled);
      setFeedback('IDLE');
      setState((prev) => ({
        ...prev,
        activePuzzleId: id,
      }));
    },
    [state.highestUnlockedId, state.soundEnabled]
  );

  const handleSubmitAnswer = useCallback(
    (rawInput: string) => {
      const puzzleId = state.activePuzzleId;
      const result = verifyPuzzleAnswer(puzzleId, rawInput);

      if (!result.isValid) {
        playAccessDenied(state.soundEnabled);
        setFeedback('DENIED');
        setFeedbackNonce((n) => n + 1);
        setState((prev) => ({
          ...prev,
          wrongAttempts: {
            ...prev.wrongAttempts,
            [puzzleId]: (prev.wrongAttempts[puzzleId] ?? 0) + 1,
          },
        }));
        return;
      }

      const isFinal = puzzleId === 7;
      if (isFinal) {
        playVaultUnlocked(state.soundEnabled);
      } else {
        playFileDecrypted(state.soundEnabled);
      }

      setFeedback('DECRYPTED');
      setState((prev) => {
        const nextUnlocked =
          puzzleId < 7
            ? (Math.max(prev.highestUnlockedId, puzzleId + 1) as PuzzleId)
            : prev.highestUnlockedId;
        return {
          ...prev,
          highestUnlockedId: nextUnlocked,
          screen: isFinal ? 'ENDING' : prev.screen,
          completedAtIso: isFinal ? prev.completedAtIso ?? new Date().toISOString() : prev.completedAtIso,
          solvedFiles: {
            ...prev.solvedFiles,
            [puzzleId]: {
              puzzleId,
              acquiredKey: result.formattedKey,
              solvedAtMs: prev.elapsedMs,
              hintsUsedForFile: prev.unlockedHints[puzzleId] ?? 0,
              wrongAttemptsForFile: prev.wrongAttempts[puzzleId] ?? 0,
            },
          },
        };
      });
    },
    [state.activePuzzleId, state.soundEnabled]
  );

  const handleProceedNext = useCallback(() => {
    playKeyClick(state.soundEnabled);
    setFeedback('IDLE');
    setState((prev) => {
      if (prev.activePuzzleId < 7) {
        const nextId = (prev.activePuzzleId + 1) as PuzzleId;
        return {
          ...prev,
          activePuzzleId: nextId,
        };
      }
      return {
        ...prev,
        screen: 'RESULT',
      };
    });
  }, [state.soundEnabled]);

  const handleUnlockNextHint = useCallback(
    (puzzleId: PuzzleId) => {
      playKeyClick(state.soundEnabled);
      setState((prev) => {
        const current = prev.unlockedHints[puzzleId] ?? 0;
        if (current >= 3) return prev;
        return {
          ...prev,
          unlockedHints: {
            ...prev.unlockedHints,
            [puzzleId]: current + 1,
          },
        };
      });
    },
    [state.soundEnabled]
  );

  const handleUpdateNote = useCallback((key: string, value: string) => {
    setState((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [key]: value,
      },
    }));
  }, []);

  const handleToggleSound = useCallback(() => {
    setState((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  }, []);

  const handleResetProgress = useCallback(() => {
    const fresh = createInitialState();
    setFeedback('IDLE');
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  if (state.screen === 'LANDING') {
    return (
      <LandingScreen
        hasProgress={hasProgress}
        solvedCount={solvedCount}
        elapsedMs={state.elapsedMs}
        isCompleted={isCompleted}
        onStartOrResume={handleStartOrResume}
        onViewResult={() => setState((prev) => ({ ...prev, screen: 'RESULT' }))}
        onResetProgress={handleResetProgress}
      />
    );
  }

  if (state.screen === 'ENDING') {
    return (
      <EndingSequence
        onContinueToResult={() => {
          playKeyClick(state.soundEnabled);
          setState((prev) => ({ ...prev, screen: 'RESULT' }));
        }}
      />
    );
  }

  if (state.screen === 'RESULT') {
    return (
      <ResultScreen
        state={state}
        onRestart={() => {
          const fresh = createInitialState();
          setFeedback('IDLE');
          setState({
            ...fresh,
            screen: 'WORKSPACE',
            startedAtIso: new Date().toISOString(),
          });
        }}
        onReviewFiles={() => {
          playKeyClick(state.soundEnabled);
          setFeedback('IDLE');
          setState((prev) => ({
            ...prev,
            screen: 'WORKSPACE',
          }));
        }}
      />
    );
  }

  return (
    <WorkspaceScreen
      state={state}
      feedback={feedback}
      feedbackNonce={feedbackNonce}
      onSelectPuzzle={handleSelectPuzzle}
      onSubmitAnswer={handleSubmitAnswer}
      onUnlockNextHint={handleUnlockNextHint}
      onUpdateNote={handleUpdateNote}
      onToggleSound={handleToggleSound}
      onGoLanding={() => {
        playKeyClick(state.soundEnabled);
        setState((prev) => ({ ...prev, screen: 'LANDING' }));
      }}
      onProceedNext={handleProceedNext}
    />
  );
}
