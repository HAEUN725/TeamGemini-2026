/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Header from './components/Header';
import LandingView from './components/LandingView';
import ResultView from './components/ResultView';
import ColorPerceptionTest from './components/tests/ColorPerceptionTest';
import KerningTest from './components/tests/KerningTest';
import OpticalAlignmentTest from './components/tests/OpticalAlignmentTest';
import VisualBalanceTest from './components/tests/VisualBalanceTest';
import VisualHierarchyTest from './components/tests/VisualHierarchyTest';
import { PersistedAppState, TestResultRecord } from './types/game';
import { TEST_CATALOG } from './utils/scoring';

const STORAGE_KEY = 'design_sense_test_state_v1';

function createFreshState(): PersistedAppState {
  return {
    version: 1,
    view: 'LANDING',
    currentTestIndex: 0,
    results: {},
    sessionSeed: Math.floor(Math.random() * 100000) + 1,
  };
}

function loadInitialState(): PersistedAppState {
  if (typeof window === 'undefined') {
    return createFreshState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createFreshState();
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    if (
      parsed &&
      parsed.version === 1 &&
      (parsed.view === 'LANDING' || parsed.view === 'PLAYING' || parsed.view === 'RESULT') &&
      typeof parsed.currentTestIndex === 'number'
    ) {
      return {
        version: 1,
        view: parsed.view,
        currentTestIndex: Math.max(0, Math.min(4, parsed.currentTestIndex)),
        results: parsed.results ?? {},
        sessionSeed:
          typeof parsed.sessionSeed === 'number'
            ? parsed.sessionSeed
            : Math.floor(Math.random() * 100000) + 1,
      };
    }
  } catch {
    // Ignore corrupted storage
  }
  return createFreshState();
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState<PersistedAppState>(() => loadInitialState());

  // Persist every state update to localStorage for seamless reload recovery
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const completedCount = TEST_CATALOG.filter((t) => Boolean(state.results[t.id])).length;
  const hasInProgressSession = completedCount > 0 && completedCount < TEST_CATALOG.length;
  const hasCompletedResult = completedCount === TEST_CATALOG.length;

  const handleStartFresh = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setState({
      version: 1,
      view: 'PLAYING',
      currentTestIndex: 0,
      results: {},
      sessionSeed: Math.floor(Math.random() * 100000) + 1,
    });
  };

  const handleResumeSession = () => {
    const firstIncompleteIdx = TEST_CATALOG.findIndex((t) => !state.results[t.id]);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setState((prev) => ({
      ...prev,
      view: 'PLAYING',
      currentTestIndex: firstIncompleteIdx >= 0 ? firstIncompleteIdx : prev.currentTestIndex,
    }));
  };

  const handleViewSavedResult = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setState((prev) => ({
      ...prev,
      view: 'RESULT',
    }));
  };

  const handleGoHome = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setState((prev) => ({
      ...prev,
      view: 'LANDING',
    }));
  };

  const handleCompleteCurrentTest = (record: TestResultRecord) => {
    setState((prev) => ({
      ...prev,
      results: {
        ...prev.results,
        [record.testId]: record,
      },
    }));
  };

  const handleAdvanceToNext = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setState((prev) => {
      if (prev.currentTestIndex < TEST_CATALOG.length - 1) {
        return {
          ...prev,
          currentTestIndex: prev.currentTestIndex + 1,
        };
      }
      return {
        ...prev,
        view: 'RESULT',
      };
    });
  };

  const activeTestMeta = TEST_CATALOG[state.currentTestIndex];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#171717]">
      <Header
        view={state.view}
        currentTestIndex={state.currentTestIndex}
        completedCount={completedCount}
        onGoHome={handleGoHome}
        onStartTest={hasInProgressSession ? handleResumeSession : handleStartFresh}
      />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          {state.view === 'LANDING' && (
            <motion.div
              key="landing"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <LandingView
                onStartFresh={handleStartFresh}
                hasInProgressSession={hasInProgressSession}
                savedStageNumber={
                  Math.max(
                    1,
                    TEST_CATALOG.findIndex((t) => !state.results[t.id]) + 1
                  )
                }
                hasCompletedResult={hasCompletedResult}
                onResumeSession={handleResumeSession}
                onViewSavedResult={handleViewSavedResult}
              />
            </motion.div>
          )}

          {state.view === 'PLAYING' && activeTestMeta && (
            <motion.main
              key={`stage-${activeTestMeta.id}-${state.sessionSeed}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-20"
            >
              {activeTestMeta.id === 'kerning' && (
                <KerningTest
                  sessionSeed={state.sessionSeed}
                  existingResult={state.results.kerning}
                  onComplete={handleCompleteCurrentTest}
                  onNext={handleAdvanceToNext}
                />
              )}

              {activeTestMeta.id === 'alignment' && (
                <OpticalAlignmentTest
                  sessionSeed={state.sessionSeed}
                  existingResult={state.results.alignment}
                  onComplete={handleCompleteCurrentTest}
                  onNext={handleAdvanceToNext}
                />
              )}

              {activeTestMeta.id === 'balance' && (
                <VisualBalanceTest
                  sessionSeed={state.sessionSeed}
                  existingResult={state.results.balance}
                  onComplete={handleCompleteCurrentTest}
                  onNext={handleAdvanceToNext}
                />
              )}

              {activeTestMeta.id === 'color' && (
                <ColorPerceptionTest
                  sessionSeed={state.sessionSeed}
                  existingResult={state.results.color}
                  onComplete={handleCompleteCurrentTest}
                  onNext={handleAdvanceToNext}
                />
              )}

              {activeTestMeta.id === 'hierarchy' && (
                <VisualHierarchyTest
                  sessionSeed={state.sessionSeed}
                  existingResult={state.results.hierarchy}
                  onComplete={handleCompleteCurrentTest}
                  onNext={handleAdvanceToNext}
                />
              )}
            </motion.main>
          )}

          {state.view === 'RESULT' && (
            <motion.div
              key={`result-${state.sessionSeed}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <ResultView results={state.results} onRetryAll={handleStartFresh} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Minimalist Swiss Editorial Footer */}
      <footer className="border-t border-[#DFDDD4] bg-[#F7F6F2]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5C5A54]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-[#171717]">DESIGN SENSE TEST</span>
            <span aria-hidden="true">·</span>
            <span>당신의 디자인 감각은 몇 점?</span>
          </div>
          <p>
            본 미니게임의 점수는 교육 및 재미 목적의 근사 모델 평가이며 실무 역량의 절대 기준이 아닙니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
