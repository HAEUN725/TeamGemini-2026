import { useEffect, useMemo, useState } from 'react';
import { TEST01_POSTERS } from './data/test01Posters';
import { TEST02_BANNERS } from './data/test02Banners';
import { TEST03_CARDS } from './data/test03Cards';
import { TEST04_LOGOS } from './data/test04Logos';
import { TEST05_SCENARIOS } from './data/test05Bugs';
import { GameStage, PersistedSession, SessionVariants, TestId, TestResult } from './types/game';
import { allocateFreshVariants, clearSession, loadSession, saveSession } from './utils/storage';
import { playClick, setSoundEnabled } from './utils/sound';
import { TopBar } from './components/TopBar';
import { LandingView } from './components/LandingView';
import { Test01FirstImpression } from './components/Test01FirstImpression';
import { Test02DesignCompression } from './components/Test02DesignCompression';
import { Test03AccessibilityFix } from './components/Test03AccessibilityFix';
import { Test04LogoSurvival } from './components/Test04LogoSurvival';
import { Test05DesignDebugging } from './components/Test05DesignDebugging';
import { ResultView } from './components/ResultView';

const VARIANT_POOLS: Record<TestId, string[]> = {
  test01: TEST01_POSTERS.map((p) => p.id),
  test02: TEST02_BANNERS.map((b) => b.id),
  test03: TEST03_CARDS.map((c) => c.id),
  test04: TEST04_LOGOS.map((l) => l.id),
  test05: TEST05_SCENARIOS.map((s) => s.id),
};

function createFreshSession(soundEnabled: boolean): PersistedSession {
  return {
    version: 1,
    stage: 'TEST_01',
    variants: allocateFreshVariants(VARIANT_POOLS),
    results: {},
    startedAt: Date.now(),
    soundEnabled,
  };
}

function getDefaultVariants(): SessionVariants {
  return {
    test01: TEST01_POSTERS[0].id,
    test02: TEST02_BANNERS[0].id,
    test03: TEST03_CARDS[0].id,
    test04: TEST04_LOGOS[0].id,
    test05: TEST05_SCENARIOS[0].id,
  };
}

export default function App() {
  const [session, setSession] = useState<PersistedSession>(() => {
    const existing = loadSession();
    if (existing) {
      setSoundEnabled(existing.soundEnabled);
      return existing;
    }
    return {
      version: 1,
      stage: 'LANDING',
      variants: getDefaultVariants(),
      results: {},
      startedAt: Date.now(),
      soundEnabled: true,
    };
  });

  // Track if user clicked Home while preserving their saved progress to resume
  const [savedResumeStage, setSavedResumeStage] = useState<GameStage | null>(() => {
    const existing = loadSession();
    return existing && existing.stage !== 'LANDING' ? existing.stage : null;
  });

  // Persist every session update to localStorage so refresh preserves exact stage & scores
  useEffect(() => {
    saveSession(session);
    setSoundEnabled(session.soundEnabled);
    if (session.stage !== 'LANDING') {
      setSavedResumeStage(session.stage);
    }
  }, [session]);

  // Scroll to top on stage transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [session.stage]);

  const handleStartFresh = () => {
    playClick();
    const fresh = createFreshSession(session.soundEnabled);
    setSession(fresh);
    setSavedResumeStage('TEST_01');
  };

  const handleResume = () => {
    playClick();
    if (savedResumeStage && savedResumeStage !== 'LANDING') {
      setSession((prev) => ({ ...prev, stage: savedResumeStage }));
    } else {
      handleStartFresh();
    }
  };

  const handleGoHome = () => {
    playClick();
    if (session.stage !== 'LANDING') {
      setSavedResumeStage(session.stage);
    }
    setSession((prev) => ({ ...prev, stage: 'LANDING' }));
  };

  const handleRestart = () => {
    playClick();
    clearSession();
    const fresh = createFreshSession(session.soundEnabled);
    setSession(fresh);
    setSavedResumeStage('TEST_01');
  };

  const handleToggleSound = () => {
    setSession((prev) => {
      const nextSound = !prev.soundEnabled;
      setSoundEnabled(nextSound);
      if (nextSound) playClick();
      return { ...prev, soundEnabled: nextSound };
    });
  };

  const handleCompleteTest = (result: TestResult, nextStage: GameStage) => {
    playClick();
    setSession((prev) => ({
      ...prev,
      stage: nextStage,
      results: {
        ...prev.results,
        [result.testId]: result,
      },
    }));
  };

  const activePoster = useMemo(
    () => TEST01_POSTERS.find((p) => p.id === session.variants.test01) || TEST01_POSTERS[0],
    [session.variants.test01]
  );
  const activeBanner = useMemo(
    () => TEST02_BANNERS.find((b) => b.id === session.variants.test02) || TEST02_BANNERS[0],
    [session.variants.test02]
  );
  const activeCard = useMemo(
    () => TEST03_CARDS.find((c) => c.id === session.variants.test03) || TEST03_CARDS[0],
    [session.variants.test03]
  );
  const activeLogo = useMemo(
    () => TEST04_LOGOS.find((l) => l.id === session.variants.test04) || TEST04_LOGOS[0],
    [session.variants.test04]
  );
  const activeUxScenario = useMemo(
    () => TEST05_SCENARIOS.find((s) => s.id === session.variants.test05) || TEST05_SCENARIOS[0],
    [session.variants.test05]
  );

  const orderedResults: TestResult[] = useMemo(() => {
    const keys: TestId[] = ['test01', 'test02', 'test03', 'test04', 'test05'];
    return keys
      .map((k) => session.results[k])
      .filter((r): r is TestResult => Boolean(r));
  }, [session.results]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A] flex flex-col">
      <TopBar
        stage={session.stage}
        soundEnabled={session.soundEnabled}
        onToggleSound={handleToggleSound}
        onGoHome={handleGoHome}
        onRestart={handleRestart}
      />

      <div className="flex-1">
        {session.stage === 'LANDING' && (
          <LandingView
            hasSavedProgress={Boolean(savedResumeStage && savedResumeStage !== 'LANDING')}
            savedStage={savedResumeStage}
            completedCount={orderedResults.length}
            onStartFresh={handleStartFresh}
            onResume={handleResume}
          />
        )}

        {session.stage === 'TEST_01' && (
          <Test01FirstImpression
            key={`${session.startedAt}-${activePoster.id}`}
            poster={activePoster}
            onComplete={(res) => handleCompleteTest(res, 'TEST_02')}
          />
        )}

        {session.stage === 'TEST_02' && (
          <Test02DesignCompression
            key={`${session.startedAt}-${activeBanner.id}`}
            scenario={activeBanner}
            onComplete={(res) => handleCompleteTest(res, 'TEST_03')}
          />
        )}

        {session.stage === 'TEST_03' && (
          <Test03AccessibilityFix
            key={`${session.startedAt}-${activeCard.id}`}
            scenario={activeCard}
            onComplete={(res) => handleCompleteTest(res, 'TEST_04')}
          />
        )}

        {session.stage === 'TEST_04' && (
          <Test04LogoSurvival
            key={`${session.startedAt}-${activeLogo.id}`}
            scenario={activeLogo}
            onComplete={(res) => handleCompleteTest(res, 'TEST_05')}
          />
        )}

        {session.stage === 'TEST_05' && (
          <Test05DesignDebugging
            key={`${session.startedAt}-${activeUxScenario.id}`}
            scenario={activeUxScenario}
            onComplete={(res) => handleCompleteTest(res, 'RESULT')}
          />
        )}

        {session.stage === 'RESULT' && orderedResults.length === 5 && (
          <ResultView results={orderedResults} onRetry={handleStartFresh} />
        )}

        {session.stage === 'RESULT' && orderedResults.length < 5 && (
          <div className="max-w-lg mx-auto px-6 py-20 text-center">
            <p className="text-base font-bold text-[#0A0A0A] mb-3">
              저장된 결과 데이터가 불완전합니다.
            </p>
            <button
              type="button"
              onClick={handleStartFresh}
              className="h-12 px-6 bg-[#0A0A0A] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              새 테스트 시작하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
