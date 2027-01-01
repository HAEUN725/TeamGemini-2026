import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ALL_PUZZLE_IDS } from '../data/puzzles';

interface EndingSequenceProps {
  onContinueToResult: () => void;
}

export const EndingSequence: React.FC<EndingSequenceProps> = ({ onContinueToResult }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStage(1), 500),
      window.setTimeout(() => setStage(2), 1300),
      window.setTimeout(() => setStage(3), 2200),
      window.setTimeout(() => setStage(4), 3100),
    ];
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div className="min-h-screen bg-archive-grid flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-2xl bg-[#171A20] border border-[#B8FF65]/30 rounded-lg p-8 sm:p-12 text-center space-y-8">
        {/* Precision Geometric Vault Alignment SVG */}
        <div className="flex justify-center">
          <svg
            width="156"
            height="156"
            viewBox="0 0 156 156"
            fill="none"
            aria-hidden="true"
            className="overflow-visible"
          >
            {/* Outer Ring */}
            <circle
              cx="78"
              cy="78"
              r="70"
              stroke={stage >= 1 ? 'rgba(184,255,101,0.45)' : 'rgba(234,236,239,0.14)'}
              strokeWidth="1.2"
              strokeDasharray="8 6"
              style={{
                transformOrigin: '78px 78px',
                transform: `rotate(${stage >= 2 ? 60 : 0}deg)`,
                transition: 'transform 1.1s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.5s ease',
              }}
            />
            {/* Middle Ring */}
            <circle
              cx="78"
              cy="78"
              r="52"
              stroke={stage >= 2 ? 'rgba(184,255,101,0.7)' : 'rgba(234,236,239,0.2)'}
              strokeWidth="1.4"
              strokeDasharray="16 8"
              style={{
                transformOrigin: '78px 78px',
                transform: `rotate(${stage >= 2 ? -90 : 0}deg)`,
                transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.5s ease',
              }}
            />
            {/* Inner Hexagon */}
            <polygon
              points="78,36 114.4,57 114.4,99 78,120 41.6,99 41.6,57"
              stroke={stage >= 2 ? '#B8FF65' : 'rgba(234,236,239,0.25)'}
              strokeWidth="2"
              fill={stage >= 3 ? 'rgba(184,255,101,0.08)' : 'none'}
              style={{
                transformOrigin: '78px 78px',
                transform: stage >= 3 ? 'scale(1.04)' : 'scale(0.95)',
                transition: 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.6s ease',
              }}
            />
            {/* Core Seal */}
            <circle
              cx="78"
              cy="78"
              r={stage >= 3 ? 8 : 4}
              fill="#B8FF65"
              style={{ transition: 'all 0.6s ease' }}
            />
          </svg>
        </div>

        {/* 7 File Unlock Strip */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 font-mono text-[11px]">
          {ALL_PUZZLE_IDS.map((id, idx) => {
            const lit = stage >= 1 && (stage >= 2 || idx < 4);
            return (
              <div
                key={id}
                className={`px-2 py-1 rounded border transition-colors duration-300 tabular-nums ${
                  lit
                    ? 'border-[#B8FF65]/50 text-[#B8FF65] bg-[#B8FF65]/10'
                    : 'border-[#EAECEF]/12 text-[#8E96A4]'
                }`}
              >
                0{id}
              </div>
            );
          })}
        </div>

        {/* Unlock Messages */}
        <div className="space-y-4 min-h-[120px]">
          <div
            className="font-mono text-xs tracking-[0.22em] text-[#B8FF65] transition-opacity duration-500"
            style={{ opacity: stage >= 1 ? 1 : 0 }}
          >
            ALL 7 FILES DECRYPTED · CHAMBER UNLOCKED
          </div>

          <h2
            className="text-xl sm:text-2xl font-semibold text-[#EAECEF] leading-relaxed text-balance transition-all duration-700"
            style={{
              opacity: stage >= 3 ? 1 : 0,
              transform: stage >= 3 ? 'translateY(0)' : 'translateY(8px)',
            }}
          >
            &ldquo;당신이 찾고 있던 답은 처음부터 여기에 있었습니다.&rdquo;
          </h2>

          <p
            className="text-xs sm:text-sm text-[#8E96A4] transition-opacity duration-700"
            style={{ opacity: stage >= 3 ? 1 : 0 }}
          >
            암호실의 모든 봉인이 완전히 해제되었습니다.
          </p>
        </div>

        <div
          className="pt-2 transition-opacity duration-500"
          style={{ opacity: stage >= 4 ? 1 : 0 }}
        >
          <button
            type="button"
            onClick={onContinueToResult}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-md bg-[#B8FF65] text-[#0C0E12] font-semibold text-sm hover:bg-[#c8ff85] transition-colors"
          >
            <span>최종 해독 보고서 보기</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
