import { forwardRef } from 'react';
import { FONT_ARCHETYPES, FontArchetype } from '../data/fontArchetypes';

interface SpecimenPosterCardProps {
  archetype: FontArchetype;
}

/**
 * Print-grade Type Specimen Poster Card.
 * Uses strictly explicit HEX and RGBA values (no Tailwind v4 oklch or color-mix)
 * so html2canvas renders crisp, artifact-free PNG exports in all browsers.
 */
export const SpecimenPosterCard = forwardRef<HTMLDivElement, SpecimenPosterCardProps>(
  function SpecimenPosterCard({ archetype }, ref) {
    const bestPair = FONT_ARCHETYPES[archetype.bestPairing.id];
    const worstPair = FONT_ARCHETYPES[archetype.worstPairing.id];

    return (
      <article
        ref={ref}
        id="specimen-poster-card"
        className="w-full bg-[#FAF9F6] text-[#111111] border-[1.5px] border-[#111111]"
      >
        {/* Top Specimen Header Band */}
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-4 py-2.5 border-b border-[#111111] bg-[#111111] text-[#FAF9F6]">
          <span className="font-mono text-[11px] font-bold leading-[1.35] tracking-[0.08em] tabular-nums whitespace-nowrap">
            SPECIMEN NO. {archetype.specimenNo}
          </span>
          <span className="font-mono text-[10px] leading-[1.35] tracking-[0.06em] text-[#D4FF00] whitespace-nowrap">
            CLASSIFICATION: {archetype.classification}
          </span>
        </div>

        {/* Hero Specimen Display Area with Real Matching Font & Baseline Guides */}
        <div className="relative specimen-paper-grid px-4 pt-9 pb-8 border-b border-[#111111]">
          {/* Cap-Height Guide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[26%] border-t border-dashed border-[rgba(0,85,255,0.45)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-[26%] -translate-y-full font-mono text-[9px] text-[#0055FF]"
          >
            cap
          </span>

          {/* x-Height Guide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[47%] border-t border-dotted border-[rgba(0,85,255,0.35)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-[47%] -translate-y-full font-mono text-[9px] text-[#0055FF]"
          >
            x-h
          </span>

          {/* Red Baseline Guide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[26%] border-t border-[rgba(255,59,48,0.75)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 bottom-[26%] translate-y-full pt-0.5 font-mono text-[9px] text-[#FF3B30]"
          >
            base
          </span>

          {/* Large Rendered Specimen */}
          <div className="relative z-10 flex items-center justify-center min-h-[78px] py-1 text-center">
            <span
              className={`${archetype.fontClass} ${
                archetype.id === 'pixel'
                  ? 'text-[30px] min-[390px]:text-[34px] sm:text-[38px] font-normal'
                  : archetype.id === 'monospace'
                    ? 'text-[32px] min-[390px]:text-[36px] sm:text-[40px] font-bold'
                    : archetype.id === 'script'
                      ? 'text-[42px] min-[390px]:text-[48px] sm:text-[52px] font-bold'
                      : archetype.id === 'gungseo' || archetype.id === 'impact'
                        ? 'text-[36px] min-[390px]:text-[42px] sm:text-[46px] font-normal'
                        : 'text-[36px] min-[390px]:text-[42px] sm:text-[46px] font-bold'
              } leading-[1.35] text-[#111111] whitespace-nowrap`}
            >
              {archetype.specimenSampleLatin} {archetype.specimenSampleKorean}
            </span>
          </div>

          {/* Micro Technical Spec Line */}
          <div className="relative z-10 mt-5 flex items-center justify-between font-mono text-[9.5px] leading-[1.35] text-[#6B6860] tabular-nums">
            <span>WT {archetype.specimenSpecs.weight}</span>
            <span>TRK {archetype.specimenSpecs.tracking}</span>
            <span>LD {archetype.specimenSpecs.leading}</span>
          </div>
        </div>

        {/* Archetype Font Name & Catchphrase */}
        <div className="px-5 pt-5 pb-5 border-b border-[#E2E0D8]">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 mb-1.5">
            <span className="font-mono text-[10px] font-semibold leading-[1.4] tracking-[0.06em] text-[#FF3B30]">
              YOUR SOUL TYPEFACE
            </span>
            <span className="font-mono text-[10px] leading-[1.4] text-[#6B6860]">
              {archetype.englishName}
            </span>
          </div>

          <h2
            className={`${archetype.fontClass} text-[27px] sm:text-[30px] leading-[1.35] text-[#111111] mb-2.5`}
          >
            {archetype.koreanName}
          </h2>

          <p className="text-[15.5px] font-bold leading-[1.45] text-[#111111] mb-1.5 [text-wrap:balance]">
            “{archetype.catchphrase}”
          </p>
          <p className="text-[13px] leading-[1.55] text-[#5A5852]">
            {archetype.shortDescription}
          </p>
        </div>

        {/* Typographic Specs (3 Metrics) */}
        <div className="px-5 py-4 border-b border-[#E2E0D8] bg-[#F6F4EE]">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#111111]">
              TYPOGRAPHIC SPECS
            </span>
            <span className="font-mono text-[10px] text-[#6B6860]">
              METRIC SCALE 0–100
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {archetype.metrics.map((metric, idx) => {
              const barColor =
                idx === 0 ? '#111111' : idx === 1 ? '#0055FF' : '#FF3B30';
              return (
                <div key={metric.label} className="flex flex-col gap-1">
                  <div className="flex items-baseline justify-between text-[12px]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-bold text-[#111111]">{metric.label}</span>
                      <span className="font-mono text-[10px] text-[#7A7770]">
                        {metric.enLabel}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-[#111111] tabular-nums">
                      {metric.displayValue}
                    </span>
                  </div>
                  <div className="w-full h-[6px] bg-[#E2E0D8] overflow-hidden">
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
        </div>

        {/* 서체 관상 해부 (3 Sharp Bullet Points) */}
        <div className="px-5 py-5 border-b border-[#111111]">
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-[13px] font-extrabold tracking-[-0.01em] text-[#111111]">
              서체 관상 해부
            </h3>
            <span className="font-mono text-[10px] text-[#6B6860]">
              ANATOMY NOTES
            </span>
          </div>

          <ul className="flex flex-col divide-y divide-[#E2E0D8]">
            {archetype.physiognomy.map((item, idx) => (
              <li
                key={item.tag}
                className={`${idx === 0 ? 'pb-3' : idx === 2 ? 'pt-3' : 'py-3'} flex items-start gap-3`}
              >
                <span className="font-mono text-[11px] font-bold text-[#FF3B30] tabular-nums pt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-bold text-[#6B6860] mb-0.5">
                    {item.tag}
                  </div>
                  <p className="text-[13.5px] leading-[1.58] text-[#1E1D1B]">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* 찰떡 페어링 서체 & 가독성 파괴 조합 */}
        <div className="grid grid-cols-2 divide-x divide-[#111111] border-b border-[#111111]">
          {/* Best Font Pairing */}
          <div className="p-4 flex flex-col justify-between bg-[#FAF9F6]">
            <div>
              <div className="font-mono text-[9.5px] font-bold tracking-[0.06em] text-[#0055FF] mb-1">
                BEST PAIRING
              </div>
              <div className="text-[11px] font-bold text-[#5A5852] mb-2">
                찰떡 페어링 서체
              </div>
              <div
                className={`${bestPair.fontClass} text-[20px] leading-tight text-[#111111] mb-1`}
              >
                Aa 가
              </div>
              <div className="text-[13.5px] font-bold text-[#111111] mb-1.5">
                {bestPair.koreanName}
              </div>
            </div>
            <p className="text-[11.5px] leading-[1.5] text-[#5A5852]">
              {archetype.bestPairing.reason}
            </p>
          </div>

          {/* Worst Font Pairing */}
          <div className="p-4 flex flex-col justify-between bg-[#FAF9F6]">
            <div>
              <div className="font-mono text-[9.5px] font-bold tracking-[0.06em] text-[#FF3B30] mb-1">
                WORST PAIRING
              </div>
              <div className="text-[11px] font-bold text-[#5A5852] mb-2">
                가독성 파괴 조합
              </div>
              <div
                className={`${worstPair.fontClass} text-[20px] leading-tight text-[#111111] mb-1`}
              >
                Aa 가
              </div>
              <div className="text-[13.5px] font-bold text-[#111111] mb-1.5">
                {worstPair.koreanName}
              </div>
            </div>
            <p className="text-[11.5px] leading-[1.5] text-[#5A5852]">
              {archetype.worstPairing.reason}
            </p>
          </div>
        </div>

        {/* Archival Specimen Poster Colophon */}
        <div className="px-4 py-2.5 bg-[#F5F3ED] flex items-center justify-between font-mono text-[9.5px] text-[#5A5852]">
          <span>TYPE_SPECIMEN_LAB // VOL. 2026</span>
          <span>내가 만약 폰트로 태어난다면?</span>
        </div>
      </article>
    );
  }
);
