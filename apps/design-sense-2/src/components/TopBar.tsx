import { Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  currentStepIndex: number | null; // 0..4 when playing, null on landing/result
  totalSteps: number;
  currentTestTitle?: string;
  timerSeconds: number | null;
  timerMaxSeconds?: number | null;
  timerLabel?: string;
  muted: boolean;
  onToggleMute: () => void;
  onGoHome: () => void;
}

export function TopBar({
  currentStepIndex,
  totalSteps,
  currentTestTitle,
  timerSeconds,
  timerMaxSeconds,
  timerLabel,
  muted,
  onToggleMute,
  onGoHome,
}: TopBarProps) {
  const isPlaying = currentStepIndex !== null;
  const isUrgent = timerSeconds !== null && timerSeconds <= 5 && timerSeconds > 0;
  const progressPct = isPlaying ? ((currentStepIndex + 1) / totalSteps) * 100 : 0;

  return (
    <header className="sticky top-0 z-30 w-full bg-[#F4F5F7]/95 backdrop-blur-sm border-b border-[#D8DCE2]">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-12 sm:h-13 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="text-xs sm:text-base font-extrabold tracking-tight text-[#0A0A0B] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] focus-visible:outline-offset-2"
        >
          DESIGN SENSE TEST 2
        </button>

        {/* Zone 2: Progress & active test indicator */}
        {isPlaying ? (
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-tabular text-xs font-semibold text-[#1D4ED8] whitespace-nowrap shrink-0">
              {String(currentStepIndex + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
            </span>
            {currentTestTitle && (
              <span className="hidden sm:inline text-xs font-semibold text-[#525660] truncate">
                {currentTestTitle}
              </span>
            )}
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#525660] whitespace-nowrap shrink-0">
            <span>전공자 검증편</span>
            <span aria-hidden="true">·</span>
            <span>5 Modules</span>
            <span aria-hidden="true">·</span>
            <span>100 pts</span>
          </div>
        )}

        {/* Zone 3: Timer + audio control */}
        <div className="flex items-center gap-3 shrink-0">
          {timerSeconds !== null && (
            <div
              className={`flex items-baseline gap-1.5 font-mono-tabular whitespace-nowrap shrink-0 ${
                isUrgent ? 'text-[#DC2626]' : 'text-[#0A0A0B]'
              }`}
              aria-live="off"
            >
              {timerLabel && (
                <span className="text-[11px] font-medium text-[#525660] hidden xs:inline">
                  {timerLabel}
                </span>
              )}
              <span className="text-sm sm:text-base font-bold">
                {timerSeconds.toFixed(1)}s
              </span>
              {timerMaxSeconds ? (
                <span className="text-[11px] text-[#717682] hidden sm:inline">
                  / {timerMaxSeconds}s
                </span>
              ) : null}
            </div>
          )}

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? '효과음 켜기' : '효과음 끄기'}
            title={muted ? '효과음 켜기' : '효과음 끄기'}
            className="w-9 h-9 flex items-center justify-center border border-[#D8DCE2] bg-white text-[#0A0A0B] hover:border-[#0A0A0B] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Hairline progress rail */}
      {isPlaying && (
        <div className="w-full h-[2px] bg-[#E2E4E8]">
          <div
            className="h-full bg-[#1D4ED8] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      )}
    </header>
  );
}
