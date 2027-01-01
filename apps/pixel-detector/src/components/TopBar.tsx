import { Volume2, VolumeX } from 'lucide-react';
import { GamePhase } from '../types/game';

interface TopBarProps {
  phase: GamePhase;
  currentTestIndex: number;
  completedCount: number;
  soundOn: boolean;
  onToggleSound: () => void;
  onGoHome: () => void;
}

export function TopBar({
  phase,
  currentTestIndex,
  completedCount,
  soundOn,
  onToggleSound,
  onGoHome,
}: TopBarProps) {
  const progressPercent =
    phase === 'result' ? 100 : phase === 'test' ? (completedCount / 5) * 100 : 0;

  return (
    <header className="sticky top-0 z-30 bg-[#F8F9FC]/90 backdrop-blur-md border-b border-[#E5E5EB]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="font-display font-extrabold text-sm sm:text-base tracking-tight text-[#17171B] hover:text-[#6048FF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6048FF] rounded"
        >
          HUMAN PIXEL DETECTOR
        </button>

        <div className="flex items-center gap-4 shrink-0">
          {phase === 'test' && (
            <div
              className="font-mono text-sm font-bold tabular-nums text-[#17171B] whitespace-nowrap"
              aria-label={`총 5문제 중 ${currentTestIndex + 1}번째 문제`}
            >
              <span className="text-[#6048FF]">0{currentTestIndex + 1}</span>
              <span className="text-[#9A9DAC] mx-1">/</span>
              <span>05</span>
            </div>
          )}

          {phase === 'result' && (
            <span className="font-mono text-xs font-bold tabular-nums text-[#6048FF] whitespace-nowrap">
              05 / 05 완료
            </span>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundOn ? '효과음 끄기' : '효과음 켜기'}
            title={soundOn ? '효과음 끄기' : '효과음 켜기'}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#5F6170] hover:text-[#17171B] hover:bg-white border border-transparent hover:border-[#E5E5EB] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6048FF]"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {phase === 'test' && (
        <div
          className="h-[3px] w-full bg-[#E5E5EB] overflow-hidden"
          role="progressbar"
          aria-valuenow={completedCount}
          aria-valuemin={0}
          aria-valuemax={5}
        >
          <div
            className="h-full bg-[#6048FF] transition-transform duration-300 ease-out origin-left"
            style={{ transform: `scaleX(${Math.max(0.04, progressPercent / 100)})` }}
          />
        </div>
      )}
    </header>
  );
}
