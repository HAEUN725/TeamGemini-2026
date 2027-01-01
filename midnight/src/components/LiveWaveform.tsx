import { useEffect, useState } from 'react';
import type { MidnightAudioEngine } from '../audio/midnightAudioEngine';

interface LiveWaveformProps {
  engine: MidnightAudioEngine;
  isPlaying: boolean;
  barCount?: number;
  progressRatio?: number;
}

export function LiveWaveform({
  engine,
  isPlaying,
  barCount = 30,
  progressRatio = 0,
}: LiveWaveformProps) {
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: barCount }, (_, i) => 0.16 + Math.abs(Math.sin(i * 0.55)) * 0.24)
  );

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const next = engine.getWaveformBars(barCount);
      setBars(next);
      if (isPlaying) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (isPlaying) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      setBars(
        Array.from({ length: barCount }, (_, i) => 0.14 + Math.abs(Math.sin(i * 0.52 + 0.8)) * 0.2)
      );
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [engine, isPlaying, barCount]);

  return (
    <div
      className="flex h-8 w-full items-center justify-between gap-[3px]"
      aria-hidden="true"
    >
      {bars.map((val, idx) => {
        const isPast = idx / barCount <= progressRatio;
        return (
          <div
            key={idx}
            className="h-full flex-1 flex items-center justify-center"
          >
            <span
              className="block h-full w-full max-w-[3.5px] rounded-full transition-colors duration-300"
              style={{
                transform: `scaleY(${Math.max(0.14, Math.min(1, val))})`,
                transformOrigin: 'center',
                background: isPlaying
                  ? isPast
                    ? 'linear-gradient(180deg, #A78BFA 0%, #38BDF8 100%)'
                    : 'rgba(242, 244, 248, 0.34)'
                  : isPast
                    ? 'rgba(167, 139, 250, 0.55)'
                    : 'rgba(242, 244, 248, 0.18)',
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
