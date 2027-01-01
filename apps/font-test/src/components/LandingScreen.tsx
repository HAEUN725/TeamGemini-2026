import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingScreenProps {
  onStart: () => void;
}

type PreviewFaceKey = 'helvetica' | 'serif' | 'pixel' | 'script';

const PREVIEW_FACES: {
  key: PreviewFaceKey;
  label: string;
  fontClass: string;
  defaultWeight: number;
}[] = [
  { key: 'helvetica', label: 'Sans', fontClass: 'typeface-helvetica', defaultWeight: 700 },
  { key: 'serif', label: 'Serif', fontClass: 'typeface-serif', defaultWeight: 700 },
  { key: 'pixel', label: 'Pixel', fontClass: 'typeface-pixel', defaultWeight: 400 },
  { key: 'script', label: 'Script', fontClass: 'typeface-script', defaultWeight: 700 },
];

export function LandingScreen({ onStart }: LandingScreenProps) {
  const [weight, setWeight] = useState<number>(700);
  const [kerning, setKerning] = useState<number>(-20);
  const [activeFace, setActiveFace] = useState<PreviewFaceKey>('helvetica');

  const currentFace =
    PREVIEW_FACES.find((face) => face.key === activeFace) ?? PREVIEW_FACES[0];

  const handleFaceChange = (faceKey: PreviewFaceKey) => {
    setActiveFace(faceKey);
    const target = PREVIEW_FACES.find((f) => f.key === faceKey);
    if (target) {
      setWeight(target.defaultWeight);
    }
  };

  // Convert kerning units (-60 to +80) into subtle em letter-spacing
  const letterSpacingEm = `${(kerning / 1000).toFixed(3)}em`;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col"
    >
      {/* Top Editorial Masthead */}
      <header className="flex items-center justify-between border-b border-[#111111] pb-3 mb-6">
        <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#111111] whitespace-nowrap">
          TYPE_SPECIMEN_LAB // VOL. 2026
        </span>
        <span className="font-mono text-[11px] tracking-[0.06em] text-[#FF3B30] font-semibold whitespace-nowrap">
          NO. 01–08
        </span>
      </header>

      {/* Main Title with Subtle Typography Guide Lines */}
      <div className="relative mb-5 pt-1 pb-2">
        {/* Subtle Red Cap-Height & Blue Baseline Editorial Guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[10px] border-t border-dashed border-[#0055FF]/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[6px] border-t border-[#FF3B30]/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-[2px] font-mono text-[9px] text-[#0055FF]/70"
        >
          CAP
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-[8px] font-mono text-[9px] text-[#FF3B30]/80"
        >
          BASE
        </span>

        <h1 className="relative z-10 text-[31px] sm:text-[34px] font-black leading-[1.2] tracking-[-0.03em] text-[#111111] [text-wrap:balance] pr-8">
          내가 만약 폰트(서체)로 태어난다면?
        </h1>
      </div>

      {/* Subtitle */}
      <p className="text-[15px] leading-[1.6] text-[#45433E] mb-6 [text-wrap:balance]">
        말투, 첫인상, 작업 습관으로 감정하는 내 영혼의 서체 관상 테스트
      </p>

      {/* Interactive Specimen Preview Box */}
      <div className="border border-[#111111] bg-[#FAF9F6] mb-6">
        {/* Box Header: Live Annotations & Face Switcher */}
        <div className="flex items-center justify-between border-b border-[#E2E0D8] px-3.5 py-2.5 bg-[#F5F3ED]">
          <div className="flex items-center gap-2.5 font-mono text-[11px] tabular-nums text-[#111111]">
            <span>
              kerning:{' '}
              <strong className="text-[#FF3B30]">
                {kerning > 0 ? `+${kerning}` : kerning}
              </strong>
            </span>
            <span aria-hidden="true" className="text-[#A8A49B]">
              ·
            </span>
            <span>
              weight: <strong className="text-[#0055FF]">{weight}</strong>
            </span>
          </div>

          <div className="flex items-center gap-1" role="group" aria-label="미리보기 서체 선택">
            {PREVIEW_FACES.map((face) => {
              const isActive = face.key === activeFace;
              return (
                <button
                  key={face.key}
                  type="button"
                  onClick={() => handleFaceChange(face.key)}
                  className={`px-2 py-1 text-[10px] font-mono transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#111111] text-[#D4FF00] font-semibold'
                      : 'text-[#5A5852] hover:text-[#111111] hover:bg-[#E2E0D8]/60'
                  }`}
                >
                  {face.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Specimen Stage with Baseline, X-Height & Kerning Caliper Guides */}
        <div className="relative specimen-paper-grid px-4 py-10 overflow-hidden select-none">
          {/* Cap-height guide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[28%] border-t border-dashed border-[#0055FF]/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-[28%] -translate-y-full font-mono text-[9px] text-[#0055FF]"
          >
            cap-h
          </span>

          {/* x-height guide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[46%] border-t border-dotted border-[#0055FF]/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-[46%] -translate-y-full font-mono text-[9px] text-[#0055FF]/80"
          >
            x-h
          </span>

          {/* Baseline guide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[27%] border-t border-[#FF3B30]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 bottom-[27%] translate-y-full pt-0.5 font-mono text-[9px] text-[#FF3B30]"
          >
            baseline
          </span>

          {/* Vertical kerning marker between Aa and 가나다 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-[36%] border-l border-dashed border-[#FF3B30]/35"
          />

          {/* Live Specimen Text */}
          <div className="relative z-10 flex items-baseline justify-center text-center min-h-[76px]">
            <span
              className={`${currentFace.fontClass} text-[44px] sm:text-[50px] leading-none text-[#111111] transition-all duration-150`}
              style={{
                fontWeight: weight,
                letterSpacing: letterSpacingEm,
              }}
            >
              Aa 가나다
            </span>
          </div>

          {/* Corner scale indicator */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2 font-mono text-[9px] text-[#7A7770] tabular-nums"
          >
            48pt / 1.00
          </span>
        </div>

        {/* Tactile Interactive Weight & Kerning Sliders */}
        <div className="grid grid-cols-2 divide-x divide-[#E2E0D8] border-t border-[#111111] bg-[#FAF9F6]">
          <label className="flex flex-col gap-2 px-3.5 py-3 cursor-pointer">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#5A5852] tabular-nums">
              <span>WEIGHT</span>
              <span className="text-[#111111] font-semibold">{weight}</span>
            </div>
            <input
              type="range"
              min={300}
              max={900}
              step={100}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              aria-label="서체 굵기 조절"
              className="editorial-slider"
            />
          </label>

          <label className="flex flex-col gap-2 px-3.5 py-3 cursor-pointer">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#5A5852] tabular-nums">
              <span>KERNING</span>
              <span className="text-[#111111] font-semibold">
                {kerning > 0 ? `+${kerning}` : kerning}
              </span>
            </div>
            <input
              type="range"
              min={-60}
              max={80}
              step={5}
              value={kerning}
              onChange={(e) => setKerning(Number(e.target.value))}
              aria-label="자간 거리 조절"
              className="editorial-slider"
            />
          </label>
        </div>
      </div>

      {/* Primary CTA Button */}
      <button
        type="button"
        onClick={onStart}
        className="group w-full min-h-[54px] px-5 py-3.5 bg-[#111111] text-[#FAF9F6] hover:bg-[#FF3B30] active:scale-[0.99] transition-all duration-150 flex items-center justify-between border border-[#111111] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055FF]"
      >
        <span className="text-[16px] font-bold tracking-[-0.01em] whitespace-nowrap">
          내 서체 관상 감정받기
        </span>
        <span className="flex items-center gap-2 font-mono text-[12px] text-[#D4FF00] group-hover:text-[#FAF9F6] transition-colors">
          <span>START</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
        </span>
      </button>

      {/* Clean Unboxed Editorial Metadata Footer */}
      <div className="mt-5 pt-4 border-t border-[#E2E0D8] flex items-center justify-between text-[12px] text-[#6B6860]">
        <span>8개 문항 · 소요시간 약 1분</span>
        <span className="font-mono text-[11px] tabular-nums">8 ARCHETYPES</span>
      </div>
    </motion.section>
  );
}
