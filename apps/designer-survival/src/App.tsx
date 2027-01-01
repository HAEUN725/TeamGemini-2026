/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { EndingArchiveModal } from './components/EndingArchiveModal';
import { EndingResultView } from './components/EndingResultView';
import { GameplayWorkspace } from './components/GameplayWorkspace';
import { TitleDesktop } from './components/TitleDesktop';
import { evaluateEnding } from './data/endings';
import {
  ALL_EVENTS,
  applyPosterMutation,
  buildRunDeck,
  INITIAL_POSTER_STATE,
  SPECIAL_POPUPS,
} from './data/events';
import {
  EndingId,
  EventChoice,
  GameEvent,
  SavedRunState,
  ScreenState,
  SpecialPopupChoice,
  SpecialPopupEvent,
} from './types/game';
import { soundEngine } from './utils/sound';

const STORAGE_RUN_KEY = 'designer_survival_run_v1';
const STORAGE_ENDINGS_KEY = 'designer_survival_endings_v1';
const STORAGE_SETTINGS_KEY = 'designer_survival_settings_v1';

interface UserSettings {
  soundEnabled: boolean;
  motionEnabled: boolean;
}

function createFreshRunState(): SavedRunState {
  return {
    screen: ScreenState.PLAYING,
    day: 1,
    stepInDay: 0,
    deckIds: buildRunDeck(),
    currentEventIndex: 0,
    mental: 85,
    satisfaction: 52,
    completion: 45,
    hoursLeft: 68,
    finalFileCount: 1,
    caffeineCount: 0,
    aiRelianceCount: 0,
    rebellionCount: 0,
    resignTriggered: false,
    quitDay: null,
    poster: { ...INITIAL_POSTER_STATE },
    usedPopupIds: [],
    endingId: null,
    choiceLog: [],
  };
}

function clampStat(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

export default function App() {
  // Load settings
  const [settings, setSettings] = useState<UserSettings>(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    try {
      const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UserSettings>;
        return {
          soundEnabled: parsed.soundEnabled ?? true,
          motionEnabled: parsed.motionEnabled ?? !prefersReduced,
        };
      }
    } catch {
      // Ignore storage errors
    }
    return {
      soundEnabled: true,
      motionEnabled: !prefersReduced,
    };
  });

  // Load unlocked endings
  const [unlockedEndings, setUnlockedEndings] = useState<EndingId[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ENDINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as EndingId[];
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  // Load saved run state (restores exact screen & progress across browser refreshes!)
  const [runState, setRunState] = useState<SavedRunState | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_RUN_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedRunState;
        if (parsed && Array.isArray(parsed.deckIds) && parsed.deckIds.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore corrupted save
    }
    return null;
  });

  const [viewMode, setViewMode] = useState<ScreenState>(() => {
    if (runState?.screen === ScreenState.PLAYING) return ScreenState.PLAYING;
    if (runState?.screen === ScreenState.GAME_OVER && runState.endingId) {
      return ScreenState.GAME_OVER;
    }
    return ScreenState.TITLE_MENU;
  });

  const [pendingOutcome, setPendingOutcome] = useState<{
    selectedChoice: EventChoice;
    crunchPenaltyApplied: boolean;
  } | null>(null);

  const [activePopup, setActivePopup] = useState<SpecialPopupEvent | null>(null);
  const [popupOutcomeText, setPopupOutcomeText] = useState<string | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  // Sync sound engine & settings persistence
  useEffect(() => {
    soundEngine.setEnabled(settings.soundEnabled);
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore
    }
  }, [settings]);

  // Persist unlocked endings
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ENDINGS_KEY, JSON.stringify(unlockedEndings));
    } catch {
      // Ignore
    }
  }, [unlockedEndings]);

  // Persist active run state
  useEffect(() => {
    try {
      if (runState) {
        localStorage.setItem(STORAGE_RUN_KEY, JSON.stringify(runState));
      } else {
        localStorage.removeItem(STORAGE_RUN_KEY);
      }
    } catch {
      // Ignore
    }
  }, [runState]);

  // Always start from the very top (HUD + Project Workspace) on screen or event transitions
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    scrollToTop();
    const rafId = window.requestAnimationFrame(scrollToTop);
    return () => window.cancelAnimationFrame(rafId);
  }, [viewMode, runState?.currentEventIndex, runState?.deckIds]);

  const currentEvent: GameEvent = useMemo(() => {
    if (!runState) return ALL_EVENTS[0];
    const targetId = runState.deckIds[runState.currentEventIndex];
    return ALL_EVENTS.find((ev) => ev.id === targetId) ?? ALL_EVENTS[0];
  }, [runState]);

  const unlockEndingRecord = (id: EndingId) => {
    setUnlockedEndings((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleStartNewGame = () => {
    const fresh = createFreshRunState();
    setPendingOutcome(null);
    setActivePopup(null);
    setPopupOutcomeText(null);
    setConfirmResetOpen(false);
    setRunState(fresh);
    setViewMode(ScreenState.PLAYING);
  };

  const handleResumeGame = () => {
    if (!runState) {
      handleStartNewGame();
      return;
    }
    setViewMode(runState.screen === ScreenState.GAME_OVER ? ScreenState.GAME_OVER : ScreenState.PLAYING);
  };

  const handleSelectChoice = (choice: EventChoice) => {
    if (!runState || pendingOutcome) return;

    const d = choice.delta;
    const rawHours = runState.hoursLeft + d.hours;
    const crunchPenalty = rawHours < 0 && !d.triggerResign;

    const nextMental = clampStat(runState.mental + d.mental - (crunchPenalty ? 6 : 0));
    const nextSatisfaction = clampStat(
      runState.satisfaction + d.satisfaction - (crunchPenalty ? 6 : 0)
    );
    const nextCompletion = clampStat(runState.completion + d.completion);
    const nextHours = Math.max(0, rawHours);

    const nextPoster = applyPosterMutation(runState.poster, choice.posterMutation);

    const updated: SavedRunState = {
      ...runState,
      mental: nextMental,
      satisfaction: nextSatisfaction,
      completion: nextCompletion,
      hoursLeft: nextHours,
      finalFileCount: runState.finalFileCount + (d.finalFiles ?? 0),
      caffeineCount: runState.caffeineCount + (d.caffeine ?? 0),
      aiRelianceCount: runState.aiRelianceCount + (d.aiReliance ?? 0),
      rebellionCount: runState.rebellionCount + (d.rebellion ?? 0),
      resignTriggered: runState.resignTriggered || Boolean(d.triggerResign),
      poster: nextPoster,
      choiceLog: [
        ...runState.choiceLog,
        {
          day: runState.day,
          eventTitle: currentEvent.senderName,
          choiceLabel: choice.label,
        },
      ],
    };

    setRunState(updated);
    setPendingOutcome({
      selectedChoice: choice,
      crunchPenaltyApplied: crunchPenalty,
    });
  };

  const finishGameWithState = (targetState: SavedRunState, earlyQuit: boolean) => {
    const endingId = evaluateEnding(targetState);
    const finalState: SavedRunState = {
      ...targetState,
      screen: ScreenState.GAME_OVER,
      quitDay: earlyQuit ? targetState.day : null,
      endingId,
    };
    soundEngine.playEnding(endingId === 'RESIGNATION');
    unlockEndingRecord(endingId);
    setPendingOutcome(null);
    setActivePopup(null);
    setPopupOutcomeText(null);
    setRunState(finalState);
    setViewMode(ScreenState.GAME_OVER);
  };

  const handleAdvanceNext = () => {
    if (!runState) return;

    // 1. Check immediate early resignation / mental breakdown
    if (runState.mental <= 0 || runState.resignTriggered) {
      finishGameWithState(runState, true);
      return;
    }

    // 2. Check completion of all 15 events (5 days)
    const nextIndex = runState.currentEventIndex + 1;
    if (nextIndex >= runState.deckIds.length) {
      finishGameWithState(runState, false);
      return;
    }

    const nextDay = Math.floor(nextIndex / 3) + 1;
    const nextStep = nextIndex % 3;
    const crossedNewDay = nextDay > runState.day;

    if (crossedNewDay) {
      soundEngine.playDayClear();
    }

    const advancedState: SavedRunState = {
      ...runState,
      day: nextDay,
      stepInDay: nextStep,
      currentEventIndex: nextIndex,
      mental: crossedNewDay ? clampStat(runState.mental + 11) : runState.mental,
    };

    setPendingOutcome(null);
    setRunState(advancedState);

    // 3. Random chance (28%, max 2 per run) to trigger a special urgent popup
    if (
      advancedState.usedPopupIds.length < 2 &&
      nextIndex >= 2 &&
      nextIndex <= 13 &&
      Math.random() < 0.28
    ) {
      const availablePopups = SPECIAL_POPUPS.filter(
        (p) => !advancedState.usedPopupIds.includes(p.id)
      );
      if (availablePopups.length > 0) {
        const chosenPopup =
          availablePopups[Math.floor(Math.random() * availablePopups.length)];
        soundEngine.playPopupAlert();
        setActivePopup(chosenPopup);
        setPopupOutcomeText(null);
      }
    }
  };

  const handleResolvePopup = (choice: SpecialPopupChoice) => {
    if (!runState || !activePopup) return;
    const d = choice.delta;
    const nextMental = clampStat(runState.mental + d.mental);
    const nextSatisfaction = clampStat(runState.satisfaction + d.satisfaction);
    const nextCompletion = clampStat(runState.completion + d.completion);
    const nextHours = Math.max(0, runState.hoursLeft + d.hours);
    const nextPoster = applyPosterMutation(runState.poster, choice.posterMutation);

    const updated: SavedRunState = {
      ...runState,
      mental: nextMental,
      satisfaction: nextSatisfaction,
      completion: nextCompletion,
      hoursLeft: nextHours,
      finalFileCount: runState.finalFileCount + (d.finalFiles ?? 0),
      caffeineCount: runState.caffeineCount + (d.caffeine ?? 0),
      rebellionCount: runState.rebellionCount + (d.rebellion ?? 0),
      poster: nextPoster,
      usedPopupIds: [...runState.usedPopupIds, activePopup.id],
    };

    setRunState(updated);
    setPopupOutcomeText(choice.outcomeText);
  };

  const handleClosePopupOutcome = () => {
    setActivePopup(null);
    setPopupOutcomeText(null);
    if (runState && runState.mental <= 0) {
      finishGameWithState(runState, true);
    }
  };

  const activeSavedInProgress =
    runState && runState.screen === ScreenState.PLAYING ? runState : null;

  return (
    <div className="min-h-screen retro-desktop-grid flex flex-col justify-between">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="bg-[#F5F2EB] border-b-2 border-[#141416] px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setViewMode(ScreenState.TITLE_MENU);
          }}
          className="font-pixel text-sm sm:text-base font-bold text-[#141416] hover:text-[#0038FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          DESIGNER SURVIVAL.exe
        </button>

        {/* Zone 2: Concise Single-Line Utility & Navigation Links */}
        <nav className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-[#3F3F46] overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setViewMode(ScreenState.TITLE_MENU);
            }}
            className="hidden sm:inline-block hover:text-[#141416] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            바탕화면
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setArchiveOpen(true);
            }}
            className="hover:text-[#141416] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            엔딩 도감
          </button>

          <button
            type="button"
            onClick={() => {
              const nextSound = !settings.soundEnabled;
              soundEngine.setEnabled(nextSound);
              if (nextSound) soundEngine.playClick();
              setSettings((prev) => ({ ...prev, soundEnabled: nextSound }));
            }}
            className="hover:text-[#141416] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {settings.soundEnabled ? '효과음 켜짐' : '효과음 꺼짐'}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSettings((prev) => ({ ...prev, motionEnabled: !prev.motionEnabled }));
            }}
            className="hover:text-[#141416] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {settings.motionEnabled ? '모션 켜짐' : '모션 줄임'}
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          {viewMode === ScreenState.TITLE_MENU ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.playDayClear();
                handleStartNewGame();
              }}
              className="retro-btn-primary px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              입사하기
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                if (viewMode === ScreenState.PLAYING) {
                  setConfirmResetOpen(true);
                } else {
                  handleStartNewGame();
                }
              }}
              className="retro-btn px-3.5 py-1.5 text-xs font-bold text-[#141416] whitespace-nowrap shrink-0 cursor-pointer"
            >
              처음부터 다시
            </button>
          )}
        </div>
      </header>

      {/* Main Active Screen */}
      <main className="flex-1">
        {viewMode === ScreenState.TITLE_MENU && (
          <TitleDesktop
            savedRun={activeSavedInProgress}
            unlockedEndings={unlockedEndings}
            onStartNewGame={handleStartNewGame}
            onResumeGame={handleResumeGame}
            onOpenArchive={() => setArchiveOpen(true)}
          />
        )}

        {viewMode === ScreenState.PLAYING && runState && (
          <GameplayWorkspace
            runState={runState}
            currentEvent={currentEvent}
            activePopup={activePopup}
            motionEnabled={settings.motionEnabled}
            onSelectChoice={handleSelectChoice}
            onAdvanceNext={handleAdvanceNext}
            onResolvePopup={handleResolvePopup}
            pendingOutcome={pendingOutcome}
            popupOutcomeText={popupOutcomeText}
            onClosePopupOutcome={handleClosePopupOutcome}
          />
        )}

        {viewMode === ScreenState.GAME_OVER && runState && runState.endingId && (
          <EndingResultView
            state={runState}
            endingId={runState.endingId}
            unlockedCount={unlockedEndings.length}
            onPlayAgain={handleStartNewGame}
            onOpenArchive={() => setArchiveOpen(true)}
          />
        )}
      </main>

      {/* Quiet Clean Footer */}
      <footer className="px-4 sm:px-6 py-3 border-t border-[#CFCAC0] text-center text-xs text-[#52525B]">
        DESIGNER SURVIVAL.exe · 세상의 모든 디자이너와 미대생의 건강한 멘탈과 칼퇴를 응원합니다.
      </footer>

      {/* Ending Archive Modal */}
      {archiveOpen && (
        <EndingArchiveModal
          unlockedEndings={unlockedEndings}
          onClose={() => setArchiveOpen(false)}
        />
      )}

      {/* Restart Confirmation Retro Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          onClick={() => setConfirmResetOpen(false)}
        >
          <div
            className="retro-window w-full max-w-sm animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#141416] text-white px-4 py-2 border-b-2 border-[#141416] font-pixel text-xs">
              RESET_CONFIRM.exe
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm font-medium text-[#141416] leading-relaxed">
                현재 진행 중인 근무 기록(DAY {runState?.day})을 초기화하고 1일 차 신입으로 다시
                입사하시겠습니까? (수집한 엔딩 도감은 유지됩니다.)
              </p>
              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setConfirmResetOpen(false);
                  }}
                  className="retro-btn px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playDayClear();
                    handleStartNewGame();
                  }}
                  className="retro-btn-primary px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  다시 시작하기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
