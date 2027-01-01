import { useEffect, useState } from 'react';
import { AlertTriangle, ArrowRight, Clock, FileWarning, MessageSquare } from 'lucide-react';
import {
  EventChoice,
  GameEvent,
  PosterState,
  SavedRunState,
  SpecialPopupChoice,
  SpecialPopupEvent,
  StatDelta,
} from '../types/game';
import { soundEngine } from '../utils/sound';
import { RetroStatBar, SenderAvatar } from './PixelIcons';
import { PosterWorkspace } from './PosterWorkspace';

interface GameplayWorkspaceProps {
  runState: SavedRunState;
  currentEvent: GameEvent;
  activePopup: SpecialPopupEvent | null;
  motionEnabled: boolean;
  onSelectChoice: (choice: EventChoice) => void;
  onAdvanceNext: () => void;
  onResolvePopup: (choice: SpecialPopupChoice) => void;
  pendingOutcome: {
    selectedChoice: EventChoice;
    crunchPenaltyApplied: boolean;
  } | null;
  popupOutcomeText: string | null;
  onClosePopupOutcome: () => void;
}

function formatDeltaList(delta: StatDelta): Array<{ text: string; positive: boolean }> {
  const items: Array<{ text: string; positive: boolean }> = [];
  if (delta.mental !== 0) {
    items.push({
      text: `멘탈 ${delta.mental > 0 ? `+${delta.mental}` : delta.mental}`,
      positive: delta.mental > 0,
    });
  }
  if (delta.satisfaction !== 0) {
    items.push({
      text: `만족도 ${delta.satisfaction > 0 ? `+${delta.satisfaction}` : delta.satisfaction}`,
      positive: delta.satisfaction > 0,
    });
  }
  if (delta.completion !== 0) {
    items.push({
      text: `완성도 ${delta.completion > 0 ? `+${delta.completion}` : delta.completion}`,
      positive: delta.completion > 0,
    });
  }
  if (delta.hours !== 0) {
    items.push({
      text: `마감시간 ${delta.hours > 0 ? `+${delta.hours}h` : `${delta.hours}h`}`,
      positive: delta.hours > 0,
    });
  }
  if (delta.finalFiles && delta.finalFiles > 0) {
    items.push({
      text: `최종파일 +${delta.finalFiles}개`,
      positive: false,
    });
  }
  return items;
}

export function GameplayWorkspace({
  runState,
  currentEvent,
  activePopup,
  motionEnabled,
  onSelectChoice,
  onAdvanceNext,
  onResolvePopup,
  pendingOutcome,
  popupOutcomeText,
  onClosePopupOutcome,
}: GameplayWorkspaceProps) {
  const [typedLength, setTypedLength] = useState(0);
  const [shakeActive, setShakeActive] = useState(false);

  const fullMessage = currentEvent.message;
  const isTyping = motionEnabled && typedLength < fullMessage.length && !pendingOutcome;

  // Reset and run typewriter effect whenever event changes
  useEffect(() => {
    soundEngine.playMessengerPing();
    if (!motionEnabled) {
      setTypedLength(fullMessage.length);
      return;
    }
    setTypedLength(0);
    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 2;
      if (idx % 6 === 0) {
        soundEngine.playTypeTick();
      }
      if (idx >= fullMessage.length) {
        setTypedLength(fullMessage.length);
        window.clearInterval(interval);
      } else {
        setTypedLength(idx);
      }
    }, 24);

    return () => window.clearInterval(interval);
  }, [currentEvent.id, fullMessage, motionEnabled]);

  const handleChoiceClick = (choice: EventChoice) => {
    if (choice.delta.mental <= -10 || choice.delta.triggerResign) {
      soundEngine.playDamage();
      if (motionEnabled) {
        setShakeActive(true);
        window.setTimeout(() => setShakeActive(false), 400);
      }
    } else if (choice.delta.satisfaction >= 10 || choice.delta.completion >= 10) {
      soundEngine.playPositive();
    } else {
      soundEngine.playClick();
    }
    onSelectChoice(choice);
  };

  const mentalStatusLabel =
    runState.mental <= 25 ? '붕괴 직전' : runState.mental <= 50 ? '과부하' : '정상 가동';

  const isGameEndingNext =
    runState.mental <= 0 ||
    runState.resignTriggered ||
    runState.currentEventIndex >= runState.deckIds.length - 1;

  return (
    <div
      className={`max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5 ${
        shakeActive && motionEnabled ? 'animate-retro-shake' : ''
      }`}
    >
      {/* Top HUD Dashboard Strip */}
      <section className="retro-window p-3.5 sm:p-4">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 items-center">
          {/* Day & Step Counter */}
          <div className="col-span-2 lg:col-span-1 bg-[#141416] text-white p-3 flex lg:flex-col items-center lg:items-start justify-between gap-1">
            <div className="font-pixel text-base sm:text-lg text-[#16EF62]">
              DAY {runState.day} / 5
            </div>
            <div className="font-mono-num text-xs text-[#EAE6DC]">
              오늘의 사건 {runState.stepInDay + 1}/3 · 전체 {runState.currentEventIndex + 1}/15
            </div>
          </div>

          {/* Mental HP */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>멘탈 HP · {mentalStatusLabel}</span>
              <span
                className={`font-mono-num ${
                  runState.mental <= 25 ? 'text-[#EF233C]' : 'text-[#141416]'
                }`}
              >
                {Math.max(0, runState.mental)}/100
              </span>
            </div>
            <RetroStatBar value={runState.mental} tone="mental" />
          </div>

          {/* Client Satisfaction */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>클라이언트 만족도</span>
              <span className="font-mono-num">{Math.max(0, runState.satisfaction)}/100</span>
            </div>
            <RetroStatBar value={runState.satisfaction} tone="cobalt" />
          </div>

          {/* Project Completion */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>프로젝트 완성도</span>
              <span className="font-mono-num">{Math.max(0, runState.completion)}/100</span>
            </div>
            <RetroStatBar value={runState.completion} tone="green" />
          </div>

          {/* Remaining Deadline Hours */}
          <div className="bg-white border-2 border-[#141416] px-3 py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#141416]">
              <Clock className="w-4 h-4 text-[#0038FF] shrink-0" />
              <span>남은 마감</span>
            </div>
            <span
              className={`font-mono-num text-sm font-bold whitespace-nowrap ${
                runState.hoursLeft <= 12 ? 'text-[#EF233C]' : 'text-[#0038FF]'
              }`}
            >
              {Math.max(0, runState.hoursLeft)}시간
            </span>
          </div>
        </div>
      </section>

      {/* Main Vertical Workspace: Top Live Project Poster | Bottom Client Request Messenger */}
      <div className="flex flex-col gap-5">
        {/* Top: Interactive Live Project Poster Design Software */}
        <div>
          <PosterWorkspace
            poster={runState.poster as PosterState}
            finalFileCount={runState.finalFileCount}
          />
        </div>

        {/* Bottom: CLIENT_CHAT.exe Client Request Messenger & Decision Engine */}
        <section className="retro-window flex flex-col justify-between">
          <div>
            {/* Window Bar */}
            <div className="bg-[#0038FF] text-white px-4 py-2.5 border-b-2 border-[#141416] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <MessageSquare className="w-4 h-4 text-[#16EF62] shrink-0" />
                <span className="font-pixel text-xs sm:text-sm truncate">
                  CLIENT_CHAT.exe — 클라이언트 요청사항
                </span>
              </div>
              <span className="font-mono-num text-xs text-white/90 whitespace-nowrap shrink-0">
                {currentEvent.timeLabel}
              </span>
            </div>

            <div className="p-4 sm:p-6 space-y-5">
              {/* Sender Profile + Incoming Message Bubble */}
              <div
                className="bg-white border-2 border-[#141416] p-4 space-y-3 cursor-pointer"
                onClick={() => {
                  if (isTyping) setTypedLength(fullMessage.length);
                }}
              >
                <div className="flex items-center gap-3">
                  <SenderAvatar role={currentEvent.senderRole} name={currentEvent.senderName} />
                  <div className="min-w-0">
                    <div className="font-bold text-sm sm:text-base text-[#141416] truncate">
                      {currentEvent.senderName}
                    </div>
                    <div className="text-xs text-[#52525B] truncate">
                      {currentEvent.senderTitle}
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5F2EB] border-2 border-[#141416] p-3.5 text-sm sm:text-base font-medium text-[#141416] leading-relaxed min-h-[82px]">
                  “{pendingOutcome ? fullMessage : fullMessage.slice(0, typedLength)}”
                  {isTyping && (
                    <span className="inline-block w-2 h-4 bg-[#0038FF] ml-1 align-middle" />
                  )}
                </div>

                {currentEvent.subContext && (
                  <p className="text-xs text-[#52525B] flex items-center gap-1.5">
                    <FileWarning className="w-3.5 h-3.5 text-[#0038FF] shrink-0" />
                    <span>{currentEvent.subContext}</span>
                  </p>
                )}
              </div>

              {/* Choice Buttons OR Immediate Follow-up Reaction */}
              {!pendingOutcome ? (
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-[#3F3F46] flex items-center justify-between">
                    <span>어떻게 대응하시겠습니까? (선택 시 상단 프로젝트에 즉시 반영)</span>
                    {isTyping && (
                      <button
                        type="button"
                        onClick={() => setTypedLength(fullMessage.length)}
                        className="text-[#0038FF] underline cursor-pointer whitespace-nowrap"
                      >
                        대사 전체보기
                      </button>
                    )}
                  </div>

                  {currentEvent.choices.map((choice, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChoiceClick(choice)}
                      className="w-full text-left retro-btn p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#141416] group-hover:text-[#0038FF] leading-snug">
                        {choice.label}
                      </span>
                      <span className="font-mono-num text-[11px] text-[#52525B] whitespace-nowrap shrink-0">
                        {choice.tag}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-4 animate-pop-in">
                  {/* Selected Action Summary */}
                  <div className="bg-[#EAE6DC] border-2 border-[#141416] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#0038FF]">
                    나의 선택: {pendingOutcome.selectedChoice.label}
                  </div>

                  {/* Client Follow-Up Reaction */}
                  <div className="bg-white border-2 border-[#141416] p-4 space-y-2.5">
                    <div className="text-xs font-bold text-[#52525B]">
                      {currentEvent.senderName}님의 후속 반응
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-[#141416] leading-relaxed">
                      “{pendingOutcome.selectedChoice.clientReply}”
                    </p>
                    <p className="text-xs sm:text-sm text-[#3F3F46] pt-2 border-t border-[#DEDAD0]">
                      속마음: {pendingOutcome.selectedChoice.designerThought}
                    </p>
                  </div>

                  {/* Animated Stat Changes */}
                  <div className="bg-[#141416] text-white px-4 py-3 flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-bold text-[#EAE6DC]">수치 변동 결과</span>
                    <div className="flex items-center flex-wrap gap-3 font-mono-num text-xs sm:text-sm font-bold">
                      {formatDeltaList(pendingOutcome.selectedChoice.delta).map((d, i) => (
                        <span
                          key={i}
                          className={d.positive ? 'text-[#16EF62]' : 'text-[#FF6B81]'}
                        >
                          {d.text}
                        </span>
                      ))}
                    </div>
                  </div>

                  {pendingOutcome.crunchPenaltyApplied && (
                    <div className="bg-[#FFF1F2] border-2 border-[#EF233C] px-3.5 py-2.5 text-xs font-bold text-[#BE123C]">
                      마감 시간 초과 경보! 밤샘 지연 스트레스로 멘탈 -6, 만족도 -6 추가 감소했습니다.
                    </div>
                  )}

                  {runState.mental <= 0 && (
                    <div className="bg-[#EF233C] text-white border-2 border-[#141416] px-4 py-3 text-sm font-bold">
                      경고: 멘탈 HP가 0에 도달했습니다! 이성이 끊어지며 사직서 출력기가 자동으로 가동됩니다.
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onAdvanceNext();
                    }}
                    className="w-full retro-btn-primary py-3.5 px-5 text-sm sm:text-base font-bold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {isGameEndingNext
                        ? '최종 생존 결과 확인하기'
                        : runState.stepInDay === 2
                          ? `DAY ${runState.day} 퇴근하고 다음 날로 이동`
                          : '다음 메시지 확인하기'}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Messenger Status Footer */}
          <div className="px-4 py-2 bg-[#EAE6DC] border-t-2 border-[#141416] text-xs text-[#52525B] flex items-center justify-between gap-2">
            <span>상태: 자리 비움으로 바꾸고 싶음</span>
            <span className="font-mono-num">자동 저장 활성화됨</span>
          </div>
        </section>
      </div>

      {/* Special Random Interrupt Retro Popup Modal */}
      {activePopup && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="retro-window w-full max-w-md animate-pop-in">
            <div
              className={`px-4 py-2.5 border-b-2 border-[#141416] text-white flex items-center gap-2 ${
                activePopup.alertType === 'error'
                  ? 'bg-[#EF233C]'
                  : activePopup.alertType === 'warning'
                    ? 'bg-[#141416]'
                    : 'bg-[#0038FF]'
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-[#16EF62] shrink-0" />
              <span className="font-pixel text-xs truncate">{activePopup.windowTitle}</span>
            </div>

            <div className="p-5 space-y-4">
              {!popupOutcomeText ? (
                <>
                  <div className="space-y-2">
                    <div className="font-mono-num text-xs font-bold text-[#EF233C]">
                      돌발 상황 발생!
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-[#141416] leading-snug">
                      {activePopup.headline}
                    </h2>
                    <p className="text-sm text-[#3F3F46] bg-white border-2 border-[#141416] p-3 leading-relaxed">
                      {activePopup.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {activePopup.choices.map((c, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onResolvePopup(c);
                        }}
                        className={
                          idx === 0
                            ? 'retro-btn-primary px-4 py-2.5 text-xs sm:text-sm font-bold cursor-pointer'
                            : 'retro-btn px-4 py-2.5 text-xs sm:text-sm font-bold cursor-pointer'
                        }
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm sm:text-base font-medium text-[#141416] bg-white border-2 border-[#141416] p-4 leading-relaxed">
                    {popupOutcomeText}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onClosePopupOutcome();
                    }}
                    className="w-full retro-btn-primary py-2.5 px-4 text-sm font-bold cursor-pointer"
                  >
                    업무로 복귀하기
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
