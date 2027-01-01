import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { formatDuration } from '../utils/rank';

interface LandingScreenProps {
  hasProgress: boolean;
  solvedCount: number;
  elapsedMs: number;
  isCompleted: boolean;
  onStartOrResume: () => void;
  onViewResult: () => void;
  onResetProgress: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  hasProgress,
  solvedCount,
  elapsedMs,
  isCompleted,
  onStartOrResume,
  onViewResult,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="min-h-screen bg-archive-grid flex flex-col justify-between px-5 sm:px-8 py-8 sm:py-12">
      {/* Subtle Top Archive Reference */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between text-xs font-mono text-[#8E96A4]">
        <span className="tracking-[0.2em] text-[#EAECEF] font-semibold">CIPHER</span>
        <div className="flex items-center gap-2.5 tabular-nums">
          <span>ARCHIVE 07</span>
          <span aria-hidden="true">·</span>
          <span>STANDALONE TERMINAL</span>
        </div>
      </header>

      {/* Main Focal Anchor */}
      <main className="w-full max-w-3xl mx-auto my-auto py-12 sm:py-16">
        <div className="bg-[#171A20] border border-[#EAECEF]/10 rounded-lg p-7 sm:p-12">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8">
            <div className="space-y-6 max-w-xl">
              <div className="font-mono text-xs tracking-[0.18em] text-[#8E96A4] flex flex-wrap items-center gap-2.5">
                <span className="text-[#B8FF65]">7 ENCRYPTED FILES</span>
                <span aria-hidden="true">·</span>
                <span>0 ANSWERS PROVIDED</span>
              </div>

              <div className="space-y-4">
                <h1 className="font-mono text-4xl sm:text-6xl font-bold tracking-[0.14em] text-[#EAECEF]">
                  CIPHER
                </h1>
                <p className="text-xl sm:text-2xl font-semibold text-[#EAECEF] leading-snug text-balance">
                  이 암호를 끝까지 풀 수 있는 사람이 있을까?
                </p>
                <p className="text-sm sm:text-base text-[#8E96A4] leading-relaxed">
                  총 7개의 암호. 정답은 알려주지 않는다. 모든 규칙은 화면 안에 숨어 있다.
                </p>
              </div>
            </div>

            {/* Precision Geometric Lock Emblem (Restrained, Zero Glow) */}
            <div className="hidden sm:flex items-center justify-center shrink-0 pt-2">
              <svg
                width="112"
                height="112"
                viewBox="0 0 112 112"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="56" cy="56" r="50" stroke="rgba(234,236,239,0.12)" strokeWidth="1" />
                <circle
                  cx="56"
                  cy="56"
                  r="38"
                  stroke="rgba(234,236,239,0.22)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <polygon
                  points="56,22 85.4,39 85.4,73 56,90 26.6,73 26.6,39"
                  stroke="#B8FF65"
                  strokeWidth="1.5"
                  fill="none"
                />
                <line x1="56" y1="6" x2="56" y2="18" stroke="rgba(234,236,239,0.25)" strokeWidth="1" />
                <line x1="56" y1="94" x2="56" y2="106" stroke="rgba(234,236,239,0.25)" strokeWidth="1" />
                <line x1="6" y1="56" x2="18" y2="56" stroke="rgba(234,236,239,0.25)" strokeWidth="1" />
                <line x1="94" y1="56" x2="106" y2="56" stroke="rgba(234,236,239,0.25)" strokeWidth="1" />
                <circle cx="56" cy="56" r="4" fill="#B8FF65" />
              </svg>
            </div>
          </div>

          <div className="mt-8 pt-7 border-t border-[#EAECEF]/10 space-y-6">
            <p className="font-mono text-xs sm:text-sm text-[#EAECEF]/80 tracking-wide">
              &ldquo;당신이 읽고 있는 것은 메시지가 아닐 수도 있습니다.&rdquo;
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartOrResume}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-md bg-[#B8FF65] text-[#0C0E12] font-semibold text-sm hover:bg-[#c8ff85] active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
              >
                <span>{hasProgress ? '암호 해독 이어하기' : '암호 해독 시작'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {isCompleted && (
                <button
                  type="button"
                  onClick={onViewResult}
                  className="inline-flex items-center justify-center px-5 py-3.5 min-h-[48px] rounded-md border border-[#EAECEF]/20 bg-[#12151B] text-[#EAECEF] font-medium text-sm hover:border-[#EAECEF]/40 transition-colors whitespace-nowrap shrink-0"
                >
                  최종 결과 보고서 보기
                </button>
              )}

              {hasProgress && !confirmReset && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 min-h-[48px] rounded-md text-xs font-mono text-[#8E96A4] hover:text-[#EAECEF] transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>진행 초기화</span>
                </button>
              )}

              {confirmReset && (
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-[#FF5555]">모든 기록과 메모를 삭제할까요?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmReset(false);
                      onResetProgress();
                    }}
                    className="px-3 py-1.5 rounded bg-[#FF5555] text-[#0C0E12] font-semibold hover:bg-[#ff6e6e] transition-colors whitespace-nowrap"
                  >
                    초기화 확인
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded border border-[#EAECEF]/15 text-[#EAECEF] hover:bg-[#EAECEF]/5 transition-colors whitespace-nowrap"
                  >
                    취소
                  </button>
                </div>
              )}
            </div>

            {hasProgress && (
              <div className="font-mono text-xs text-[#8E96A4] flex flex-wrap items-center gap-3 tabular-nums">
                <span>저장된 진행률: {solvedCount} / 7 해독 완료</span>
                <span aria-hidden="true">·</span>
                <span>누적 시간: {formatDuration(elapsedMs)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Disciplined Protocol Spec Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="px-4 py-3.5 rounded-md bg-[#171A20]/70 border border-[#EAECEF]/8 space-y-1">
            <div className="font-mono text-[#EAECEF] font-medium">직접 해독 · 객관식 없음</div>
            <div className="text-[#8E96A4]">
              모든 파일은 규칙을 직접 발견하고 해독한 값을 입력해야 해제됩니다.
            </div>
          </div>
          <div className="px-4 py-3.5 rounded-md bg-[#171A20]/70 border border-[#EAECEF]/8 space-y-1">
            <div className="font-mono text-[#EAECEF] font-medium">연쇄 구조 · 3단계 힌트</div>
            <div className="text-[#8E96A4]">
              앞선 파일의 해독 결과는 마지막 암호실에서 모두 열쇠로 사용됩니다.
            </div>
          </div>
          <div className="px-4 py-3.5 rounded-md bg-[#171A20]/70 border border-[#EAECEF]/8 space-y-1">
            <div className="font-mono text-[#EAECEF] font-medium">자동 저장 · 제한 시간 없음</div>
            <div className="text-[#8E96A4]">
              메모와 진행 상태가 브라우저에 자동 보존됩니다. 예상 소요 20~40분.
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#8E96A4]">
        <span>CIPHER · LOGIC &amp; CRYPTANALYSIS CHAMBER</span>
        <span>0.1% ESCAPE PROTOCOL</span>
      </footer>
    </div>
  );
};
