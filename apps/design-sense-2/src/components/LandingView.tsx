import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingViewProps {
  bestScore: number | null;
  onStart: () => void;
}

const MODULES = [
  {
    code: '01',
    name: 'COLOR MEMORY',
    desc: '3초 관찰 후 색채 단기 기억 재현 · CIEDE2000 색차 채점',
    limit: '관찰 3s',
  },
  {
    code: '02',
    name: 'FONT DETECTIVE',
    desc: '5초 관찰 후 유사 서체 4종 중 원본 서체 정밀 판별',
    limit: '관찰 5s',
  },
  {
    code: '03',
    name: 'GRID DETECTIVE',
    desc: '7초 관찰 후 포스터 속 컬럼·여백·간격·기준선 분석 복원',
    limit: '관찰 7s',
  },
  {
    code: '04',
    name: 'TYPOGRAPHY RESTORATION',
    desc: '5초 관찰 후 제목·부제·본문의 크기·굵기·행간 위계 복원',
    limit: '관찰 5s',
  },
  {
    code: '05',
    name: 'VISUAL MEMORY',
    desc: '5초 관찰 후 도형·텍스트 위치와 크기 비율 재구성',
    limit: '관찰 5s',
  },
];

export function LandingView({ bestScore, onStart }: LandingViewProps) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14"
    >
      {/* Main Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Focal Hero Block */}
        <div className="lg:col-span-7 bg-white border border-[#0A0A0B] p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-tabular text-[#525660] mb-6">
              <span className="font-semibold text-[#0A0A0B]">전공자 검증편</span>
              <span aria-hidden="true">/</span>
              <span>5개 정밀 감각 테스트</span>
              <span aria-hidden="true">/</span>
              <span>총 100점</span>
              <span aria-hidden="true">/</span>
              <span>약 2–4분</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0A0A0B] leading-[1.06] mb-3 [text-wrap:balance]">
              DESIGN SENSE TEST 2
            </h1>

            <div className="inline-block bg-[#0A0A0B] text-[#C8FF2E] font-mono-tabular text-sm sm:text-base font-bold tracking-widest px-3 py-1.5 mb-8">
              HARDCORE EDITION
            </div>

            <div className="space-y-1.5 text-lg sm:text-2xl font-bold text-[#0A0A0B] leading-snug mb-8">
              <p>“디자인 감각에 자신 있다고?”</p>
              <p className="text-[#1D4ED8]">“이번엔 진짜 실력을 보여줘.”</p>
            </div>

            <p className="text-sm sm:text-base text-[#525660] leading-relaxed max-w-xl mb-8">
              단순 자간 맞추기나 중앙 정렬은 없습니다. 색채 기억력, 미세 서체 판별,
              그리드 역설계, 타이포그래피 위계 복원, 시각 구성 기억력까지 실제 디자인
              전공자도 만점을 받기 어려운 5단계 정밀 실험을 통과해 보세요.
            </p>
          </div>

          <div className="pt-6 border-t border-[#E2E4E8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center justify-center gap-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-bold text-base px-8 py-4 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0A0A0B] focus-visible:outline-offset-2"
            >
              <span>테스트 시작하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 text-xs font-mono-tabular text-[#525660]">
              {bestScore !== null ? (
                <div>
                  <span className="text-[#717682] mr-1.5">BEST RECORD</span>
                  <span className="text-base font-bold text-[#0A0A0B]">
                    {bestScore}
                  </span>
                  <span className="text-[#717682]"> / 100</span>
                </div>
              ) : (
                <span>로그인 불필요 · 브라우저 로컬 채점</span>
              )}
            </div>
          </div>
        </div>

        {/* Right Protocol Index */}
        <div className="lg:col-span-5 bg-white border border-[#D8DCE2] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#E2E4E8] pb-3 mb-4">
              <h2 className="text-xs font-mono-tabular font-semibold tracking-wider text-[#525660]">
                EVALUATION PROTOCOL
              </h2>
              <span className="text-xs font-mono-tabular text-[#717682]">
                20 PTS × 5
              </span>
            </div>

            <ol className="divide-y divide-[#ECEEF2]">
              {MODULES.map((m) => (
                <li key={m.code} className="py-3.5 first:pt-1 last:pb-1">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-mono-tabular text-xs font-bold text-[#1D4ED8] shrink-0">
                        {m.code}
                      </span>
                      <span className="text-sm font-bold text-[#0A0A0B] truncate">
                        {m.name}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-xs text-[#525660] shrink-0">
                      {m.limit}
                    </span>
                  </div>
                  <p className="text-xs text-[#525660] pl-6 leading-relaxed">
                    {m.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E2E4E8] text-xs text-[#717682] leading-relaxed">
            문제 세트는 도전할 때마다 무작위로 교체됩니다. 모바일 터치와 데스크톱
            키보드·마우스 조작을 모두 지원합니다.
          </div>
        </div>
      </div>
    </motion.main>
  );
}
