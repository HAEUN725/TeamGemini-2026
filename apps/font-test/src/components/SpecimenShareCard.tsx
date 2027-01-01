import { forwardRef } from 'react';
import {
  FONT_ARCHETYPES,
  FontArchetype,
  FontArchetypeId,
} from '../data/fontArchetypes';

interface SpecimenShareCardProps {
  archetype: FontArchetype;
}

/**
 * Calibrated specimen font sizes for the 440px PNG export card so every one
 * of the 8 web fonts renders "Aa 가나다" crisply with generous breathing room
 * and zero horizontal or ascender/descender clipping in html2canvas.
 */
const EXPORT_SPECIMEN_STYLE: Record<FontArchetypeId, string> = {
  helvetica: 'text-[42px] font-bold tracking-[-0.02em]',
  gungseo: 'text-[42px] font-normal tracking-[0.02em]',
  pixel: 'text-[34px] font-normal tracking-[0.01em]',
  serif: 'text-[42px] font-bold tracking-[-0.01em]',
  impact: 'text-[40px] font-normal tracking-[-0.01em]',
  script: 'text-[48px] font-bold tracking-[0.01em]',
  monospace: 'text-[36px] font-bold tracking-[-0.02em]',
  playful: 'text-[42px] font-bold tracking-[0.01em]',
};

/**
 * Compact, SNS-optimized Type Specimen Poster strictly for PNG export.
 * Rules for html2canvas fidelity:
 * - Explicit HEX/RGBA colors only (no oklch or color-mix)
 * - No overflow-hidden or truncate on text elements
 * - Generous line-height (>= 1.35) to absorb html2canvas text baseline offset
 * - No CSS translate transforms on guide labels
 */
export const SpecimenShareCard = forwardRef<HTMLDivElement, SpecimenShareCardProps>(
  function SpecimenShareCard({ archetype }, ref) {
    const bestPair = FONT_ARCHETYPES[archetype.bestPairing.id];
    const worstPair = FONT_ARCHETYPES[archetype.worstPairing.id];

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="w-[440px] bg-[#FAF9F6] text-[#111111] p-4 box-border"
      >
        <div className="w-full border-[1.5px] border-[#111111] bg-[#FAF9F6]">
          {/* Top Specimen Band */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#111111] text-[#FAF9F6] border-b border-[#111111]">
            <span className="font-mono text-[11px] font-bold leading-[1.4] tracking-[0.08em] tabular-nums">
              SPECIMEN NO. {archetype.specimenNo}
            </span>
            <span className="font-mono text-[10px] leading-[1.4] tracking-[0.08em] text-[#D4FF00]">
              {archetype.classification}
            </span>
          </div>

          {/* Hero Specimen Display */}
          <div className="relative specimen-paper-grid px-6 pt-10 pb-8 border-b border-[#111111]">
            {/* Cap-Height Guide */}
            <div className="absolute inset-x-0 top-[34px] border-t border-dashed border-[rgba(0,85,255,0.45)]" />
            <span className="absolute left-2.5 top-[18px] font-mono text-[9px] leading-[1.2] text-[#0055FF]">
              cap
            </span>

            {/* x-Height Guide */}
            <div className="absolute inset-x-0 top-[68px] border-t border-dotted border-[rgba(0,85,255,0.35)]" />
            <span className="absolute left-2.5 top-[53px] font-mono text-[9px] leading-[1.2] text-[#0055FF]">
              x-h
            </span>

            {/* Red Baseline Guide */}
            <div className="absolute inset-x-0 top-[104px] border-t border-[rgba(255,59,48,0.75)]" />
            <span className="absolute left-2.5 top-[108px] font-mono text-[9px] leading-[1.2] text-[#FF3B30]">
              base
            </span>

            {/* Centered Specimen Glyphs with Generous Vertical Room */}
            <div className="relative z-10 flex items-center justify-center min-h-[82px] py-1 text-center">
              <span
                className={`${archetype.fontClass} ${EXPORT_SPECIMEN_STYLE[archetype.id]} leading-[1.35] text-[#111111] whitespace-nowrap`}
              >
                {archetype.specimenSampleLatin} {archetype.specimenSampleKorean}
              </span>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between font-mono text-[10px] leading-[1.4] text-[#6B6860] tabular-nums">
              <span>WT {archetype.specimenSpecs.weight}</span>
              <span>TRK {archetype.specimenSpecs.tracking}</span>
              <span>LD {archetype.specimenSpecs.leading}</span>
            </div>
          </div>

          {/* Core Title & One-Line Catchphrase */}
          <div className="px-5 py-5 border-b border-[#111111] bg-[#FAF9F6]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-[10px] font-bold leading-[1.4] tracking-[0.06em] text-[#FF3B30]">
                MY SOUL TYPEFACE
              </span>
              <span className="font-mono text-[10px] leading-[1.4] text-[#6B6860]">
                {archetype.englishName}
              </span>
            </div>

            <h2
              className={`${archetype.fontClass} text-[28px] leading-[1.38] text-[#111111] mb-2.5`}
            >
              {archetype.koreanName}
            </h2>

            <p className="text-[15px] font-bold leading-[1.55] text-[#111111]">
              “{archetype.catchphrase}”
            </p>
          </div>

          {/* Compact 3-Column Metrics Strip */}
          <div className="grid grid-cols-3 divide-x divide-[#E2E0D8] border-b border-[#111111] bg-[#F6F4EE]">
            {archetype.metrics.map((metric, idx) => {
              const barColor =
                idx === 0 ? '#111111' : idx === 1 ? '#0055FF' : '#FF3B30';
              return (
                <div key={metric.label} className="px-3.5 py-3.5 flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold leading-[1.35] text-[#5A5852]">
                    {metric.label}
                  </span>
                  <span className="font-mono text-[13px] font-bold leading-[1.35] text-[#111111] tabular-nums">
                    {metric.displayValue}
                  </span>
                  <div className="w-full h-[5px] bg-[#E2E0D8]">
                    <div
                      className="h-full"
                      style={{
                        width: `${metric.value}%`,
                        backgroundColor: barColor,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact Best & Worst Pairing Strip (No Truncation) */}
          <div className="grid grid-cols-2 divide-x divide-[#111111] border-b border-[#111111] bg-[#FAF9F6]">
            <div className="px-4 py-3.5 flex flex-col gap-1">
              <div className="font-mono text-[9.5px] font-bold leading-[1.35] tracking-[0.06em] text-[#0055FF]">
                BEST PAIRING · 찰떡
              </div>
              <div className={`${bestPair.fontClass} text-[18px] leading-[1.35] text-[#111111]`}>
                Aa 가
              </div>
              <div className="text-[12.5px] font-bold leading-[1.4] text-[#111111]">
                {bestPair.koreanName}
              </div>
            </div>

            <div className="px-4 py-3.5 flex flex-col gap-1">
              <div className="font-mono text-[9.5px] font-bold leading-[1.35] tracking-[0.06em] text-[#FF3B30]">
                WORST PAIRING · 파괴
              </div>
              <div className={`${worstPair.fontClass} text-[18px] leading-[1.35] text-[#111111]`}>
                Aa 가
              </div>
              <div className="text-[12.5px] font-bold leading-[1.4] text-[#111111]">
                {worstPair.koreanName}
              </div>
            </div>
          </div>

          {/* Colophon Footer */}
          <div className="px-4 py-3 bg-[#F5F3ED] flex items-center justify-between gap-2 font-mono text-[9.5px] leading-[1.4] text-[#5A5852]">
            <span>TYPE_SPECIMEN_LAB // VOL. 2026</span>
            <span>내가 만약 폰트로 태어난다면?</span>
          </div>
        </div>
      </div>
    );
  }
);
