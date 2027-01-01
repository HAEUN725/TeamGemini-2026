import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface IntroScreenProps {
  onStart: () => void;
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16 flex flex-col items-center text-center"
    >
      {/* Calibrated optical crosshair emblem */}
      <div className="mb-8 relative flex items-center justify-center" aria-hidden="true">
        <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-2xl border border-[#E5E5EB] shadow-sm flex items-center justify-center relative">
          {/* Corner registration ticks */}
          <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 border-[#6048FF]" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 border-[#6048FF]" />
          <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b-2 border-l-2 border-[#6048FF]" />
          <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2 border-[#6048FF]" />

          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            fill="none"
            shapeRendering="crispEdges"
          >
            <line x1="28" y1="2" x2="28" y2="54" stroke="#E5E5EB" strokeWidth="1" />
            <line x1="2" y1="28" x2="54" y2="28" stroke="#E5E5EB" strokeWidth="1" />
            <rect x="20" y="20" width="16" height="16" stroke="#17171B" strokeWidth="2" />
            <rect x="26" y="26" width="4" height="4" fill="#6048FF" />
            {/* Intentional 1px offset highlight */}
            <rect x="27" y="26" width="1" height="4" fill="#C9FF64" />
          </svg>
        </div>
        <span className="absolute -bottom-3 bg-[#17171B] text-[#C9FF64] font-mono text-[11px] font-bold px-2 py-0.5 rounded tabular-nums">
          ±1px
        </span>
      </div>

      {/* Main Brand Title */}
      <p className="text-sm font-bold text-[#6048FF] tracking-wide mb-2">
        인간 픽셀 감별사
      </p>

      <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tight text-[#17171B] leading-[1.06] text-balance mb-5">
        HUMAN PIXEL DETECTOR
      </h1>

      <p className="text-xl sm:text-2xl font-bold text-[#17171B] leading-snug text-balance mb-3">
        &ldquo;너 진짜 1px 차이도 구별할 수 있어?&rdquo;
      </p>

      <p className="text-sm sm:text-base text-[#5F6170] max-w-lg leading-relaxed mb-2">
        디자이너라면 눈대중으로도 맞혀야지. 5문제로 확인하는 당신의 픽셀 감별 능력.
      </p>
      <p className="text-sm font-medium text-[#17171B]/80 mb-8">
        눈으로만 보고 맞혀 봐. 확대 금지, 감으로 승부.
      </p>

      {/* Primary Action */}
      <button
        type="button"
        onClick={onStart}
        className="group inline-flex items-center justify-center gap-2.5 bg-[#6048FF] hover:bg-[#4F36F5] active:scale-[0.98] text-white font-bold text-base sm:text-lg px-8 py-4 rounded-xl shadow-[0_8px_24px_rgba(96,72,255,0.28)] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6048FF]"
      >
        <span>내 눈 테스트하기</span>
        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
      </button>

      {/* Unboxed Metadata Strip */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-medium text-[#5F6170] tabular-nums">
        <span>총 5문제</span>
        <span aria-hidden="true" className="text-[#C5C7D4]">·</span>
        <span>약 1분 소요</span>
        <span aria-hidden="true" className="text-[#C5C7D4]">·</span>
        <span>100점 만점</span>
      </div>

      {/* Minimal 5-stage preview strip */}
      <div className="mt-12 w-full bg-white border border-[#E5E5EB] rounded-2xl p-5 sm:p-6 text-left">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            { num: '01', name: '중앙 정렬', desc: '오차 측정' },
            { num: '02', name: '크기 감별', desc: '2~5px 차이' },
            { num: '03', name: '간격 감별', desc: '3~6px 오차' },
            { num: '04', name: '선 두께', desc: '1~2px 차이' },
            { num: '05', name: '색상 감별', desc: '3×3 컬러' },
          ].map((item) => (
            <div key={item.num} className="flex flex-col gap-0.5">
              <span className="font-mono text-xs font-bold text-[#6048FF] tabular-nums">
                {item.num}
              </span>
              <span className="text-sm font-bold text-[#17171B]">{item.name}</span>
              <span className="text-xs text-[#5F6170]">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
