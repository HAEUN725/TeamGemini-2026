import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { GameStage } from '../types/game';

interface TopBarProps {
  stage: GameStage;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onGoHome: () => void;
  onRestart: () => void;
}

const STEPS: { stage: GameStage; num: string; short: string }[] = [
  { stage: 'TEST_01', num: '01', short: '시선' },
  { stage: 'TEST_02', num: '02', short: '압축' },
  { stage: 'TEST_03', num: '03', short: '대비' },
  { stage: 'TEST_04', num: '04', short: '로고' },
  { stage: 'TEST_05', num: '05', short: 'UX' },
];

export function TopBar({
  stage,
  soundEnabled,
  onToggleSound,
  onGoHome,
  onRestart,
}: TopBarProps) {
  const currentIdx = STEPS.findIndex((s) => s.stage === stage);

  return (
    <header className="sticky top-0 z-40 h-12 sm:h-14 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-xs sm:text-base font-extrabold tracking-tight text-[#0A0A0A] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
        >
          DESIGN SENSE TEST 03
        </button>

        {/* Zone 2: Clean typographic step navigation (unboxed, zero pills) */}
        <nav
          aria-label="테스트 진행 단계"
          className="hidden md:flex items-center gap-5 text-xs font-mono tabular-nums"
        >
          {STEPS.map((step, idx) => {
            const isActive = step.stage === stage;
            const isDone = stage === 'RESULT' || (currentIdx !== -1 && idx < currentIdx);
            return (
              <span
                key={step.stage}
                className={`whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#0A0A0A] font-bold underline decoration-2 decoration-[#1D4ED8] underline-offset-8'
                    : isDone
                      ? 'text-neutral-600'
                      : 'text-neutral-400'
                }`}
              >
                {step.num} {step.short}
              </span>
            );
          })}
        </nav>

        {/* Compact mobile step readout */}
        {currentIdx !== -1 && (
          <span className="md:hidden font-mono text-[11px] font-bold text-[#1D4ED8] tabular-nums whitespace-nowrap shrink-0">
            0{currentIdx + 1} / 05
          </span>
        )}

        {/* Zone 3: Single compact utility action group */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {stage !== 'LANDING' && (
            <button
              type="button"
              onClick={onRestart}
              title="처음부터 다시 시작"
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 text-xs font-medium text-neutral-700 hover:text-[#0A0A0A] hover:bg-neutral-100 rounded transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">초기화</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
            className="inline-flex items-center justify-center w-9 h-9 text-neutral-700 hover:text-[#0A0A0A] hover:bg-neutral-100 rounded transition-colors shrink-0"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-neutral-400" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
