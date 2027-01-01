import { ArrowRight, Play } from 'lucide-react';
import { GameStage } from '../types/game';

interface LandingViewProps {
  hasSavedProgress: boolean;
  savedStage: GameStage | null;
  completedCount: number;
  onStartFresh: () => void;
  onResume: () => void;
}

const TRIAL_SYLLABUS = [
  {
    num: '01',
    en: 'FIRST IMPRESSION',
    ko: '시각적 주목도와 정보 위계',
    spec: '4초 노출 · 20점',
  },
  {
    num: '02',
    en: 'DESIGN COMPRESSION',
    ko: '좁은 배너 속 정보 압축과 배치',
    spec: '40초 제한 · 20점',
  },
  {
    num: '03',
    en: 'ACCESSIBILITY FIX',
    ko: '원본 무드 보존 + WCAG 대비 개선',
    spec: '30초 제한 · 20점',
  },
  {
    num: '04',
    en: 'LOGO SURVIVAL',
    ko: '16px 파비콘 축소 생존 테스트',
    spec: '35초 제한 · 20점',
  },
  {
    num: '05',
    en: 'DESIGN DEBUGGING',
    ko: '치명적 UX 결함 탐지 및 개선',
    spec: '30초 제한 · 20점',
  },
];

export function LandingView({
  hasSavedProgress,
  savedStage,
  completedCount,
  onStartFresh,
  onResume,
}: LandingViewProps) {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] lab-grid-bg flex flex-col justify-between">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
        {/* Hero Two-Column Swiss Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#FAFAFA]/90 border border-neutral-200 p-6 sm:p-10 lg:p-12">
            <div>
              <p className="font-mono text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#1D4ED8] mb-5">
                EXPERT MODE · 5 PRACTICAL TRIALS · 100 PTS
              </p>

              <h1
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0A0A0A] leading-[1.06] mb-6"
                style={{ textWrap: 'balance' }}
              >
                DESIGN SENSE
                <br />
                TEST 03
              </h1>

              <p className="text-lg sm:text-2xl font-bold text-[#0A0A0A] leading-snug mb-4">
                “디자인 감각 좋다며? 그럼 실전으로 증명해.”
              </p>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl">
                눈썰미만으로는 만점을 받을 수 없습니다. 시각 위계, 모바일 배너 압축, WCAG 컬러
                접근성, 16px 로고 축소, UX 디버깅까지 현직 디자이너의 실전 판단력을 5개의 인터랙티브
                과제로 검증합니다.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={onStartFresh}
                className="inline-flex items-center justify-center gap-2.5 h-13 px-7 bg-[#0A0A0A] text-white font-semibold text-sm sm:text-base hover:bg-[#1D4ED8] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>테스트 시작하기</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {hasSavedProgress && savedStage && savedStage !== 'LANDING' && (
                <button
                  type="button"
                  onClick={onResume}
                  className="inline-flex items-center justify-center gap-2 h-13 px-5 bg-white border border-neutral-300 text-[#0A0A0A] font-medium text-sm hover:border-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>
                    이어서 하기 ({completedCount}/5 완료)
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Right Lab Specimen Preview & Syllabus Column */}
          <div className="lg:col-span-5 bg-[#0A0A0A] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between lab-grid-dark">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pb-4 border-b border-white/15">
                <span>EVALUATION PROTOCOL</span>
                <span className="text-[#CCFF00]">3–5 MIN</span>
              </div>

              <ol className="divide-y divide-white/10 mt-2">
                {TRIAL_SYLLABUS.map((item) => (
                  <li key={item.num} className="py-3.5 flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span className="font-mono text-xs text-[#CCFF00] tabular-nums shrink-0">
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold tracking-tight text-white truncate">
                          {item.en}
                        </p>
                        <p className="text-xs text-neutral-400 mt-0.5 truncate">{item.ko}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-neutral-400 tabular-nums whitespace-nowrap shrink-0">
                      {item.spec}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between text-xs text-neutral-400">
              <span>객관적 규칙 기반 다중 정답 채점</span>
              <span className="font-mono text-white">1080×1350 결과 카드</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-neutral-200 bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
          <span>DESIGN SENSE TEST 03 · EXPERT MODE</span>
          <span>로그인 불필요 · 모바일 및 데스크톱 지원 · 새로고침 시 진행 상태 자동 저장</span>
        </div>
      </footer>
    </main>
  );
}
