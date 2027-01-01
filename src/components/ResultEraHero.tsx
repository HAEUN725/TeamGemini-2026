import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { EraProfile } from '../types/designTest';

interface ResultEraHeroProps {
  era: EraProfile;
  artworkUrl: string;
  variantCount?: number;
  activeVariantPosition?: number;
  onCycleArtwork?: () => void;
}

const PosterArtworkFrame: React.FC<{
  era: EraProfile;
  artworkUrl: string;
  className?: string;
}> = ({ era, artworkUrl, className = '' }) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const isDark = era.id === '1995' || era.id === '2035';

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [artworkUrl]);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: isDark ? '#0D1017' : '#E7E5DE' }}
    >
      <img
        ref={imgRef}
        key={artworkUrl}
        src={artworkUrl}
        alt={`${era.year} ${era.title} 전시 포스터 아트워크`}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover block transition-opacity duration-200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

export const ResultEraHero: React.FC<ResultEraHeroProps> = ({
  era,
  artworkUrl,
  variantCount = 4,
  activeVariantPosition = 1,
  onCycleArtwork,
}) => {
  const isDark = era.id === '1995' || era.id === '2035';

  const cycleButton =
    onCycleArtwork && variantCount >= 2 ? (
      <button
        type="button"
        onClick={onCycleArtwork}
        title="미리 제작된 이 시대의 다른 전시 포스터로 전환합니다"
        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[34px] text-[11px] font-mono-code font-semibold border transition-opacity hover:opacity-75 cursor-pointer whitespace-nowrap shrink-0"
        style={{
          borderColor: isDark ? 'rgba(255,255,255,0.24)' : 'rgba(17,17,17,0.2)',
          backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.65)',
          color: era.palette.text,
        }}
      >
        <RefreshCw className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span>
          다른 포스터 {activeVariantPosition}/{variantCount}
        </span>
      </button>
    ) : null;

  switch (era.id) {
    /* ======================================================================
       1965 — SWISS INTERNATIONAL TYPOGRAPHIC EXHIBITION CATALOG
       ====================================================================== */
    case '1965':
      return (
        <section className="bg-[#F4F2EC] text-[#111111] border border-[#111111] overflow-hidden">
          <div className="px-4 sm:px-8 py-3 sm:py-3.5 border-b border-[#111111] flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 bg-[#D92B2B] shrink-0" aria-hidden="true" />
              <span className="font-mono-code text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase truncate">
                ARCHIVE PLATE 01 · ZÜRICH 1965
              </span>
            </div>
            {cycleButton}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 p-4 sm:p-7 bg-[#E8E5DC] border-b md:border-b-0 md:border-r border-[#111111]">
              <PosterArtworkFrame
                era={era}
                artworkUrl={artworkUrl}
                className="aspect-[3/4] w-full shadow-[0_14px_34px_rgba(0,0,0,0.14)]"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between min-w-0">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] text-[#5C5C57] uppercase tracking-[0.14em] mb-3">
                  MY DESIGN ERA · GRID SYSTEM
                </p>
                <div className="font-display text-[3.5rem] sm:text-[5rem] lg:text-[6rem] leading-[0.95] tracking-[-0.03em] tabular-nums text-[#111111]">
                  {era.year}
                </div>
                <div className="h-[3px] w-14 bg-[#D92B2B] my-4 sm:my-6" />
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight text-[#111111]">
                  {era.title}
                </h1>
                <p className="font-mono-code text-xs text-[#5C5C57] mt-2 uppercase tracking-wider break-words">
                  {era.styleName}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#111111]/20 space-y-2.5">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold leading-snug text-[#111111]">
                  “{era.oneLiner}”
                </p>
                <p className="font-mono-code text-xs text-[#D92B2B] font-semibold leading-relaxed">
                  TRAIT · {era.designerTrait}
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    /* ======================================================================
       1978 — RETRO MODERN ARCHIVAL SERIGRAPH FOLIO
       ====================================================================== */
    case '1978':
      return (
        <section className="bg-[#F6EBD6] paper-grain text-[#2B2118] border border-[#B85732]/45 overflow-hidden">
          <div className="px-4 sm:px-8 py-3 sm:py-3.5 border-b border-[#B85732]/25 flex items-center justify-between gap-2.5">
            <span className="font-serif-era italic text-xs sm:text-sm text-[#6E5640] min-w-0 truncate">
              Archival Print Folio · 1978 Retro Modern
            </span>
            {cycleButton}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 p-4 sm:p-7 bg-[#EBDCC1] border-b md:border-b-0 md:border-r border-[#B85732]/25">
              <PosterArtworkFrame
                era={era}
                artworkUrl={artworkUrl}
                className="aspect-[3/4] w-full shadow-[0_14px_34px_rgba(64,42,24,0.16)]"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#FBF4E6] min-w-0">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] text-[#5D6E41] uppercase tracking-[0.14em] mb-3">
                  MY DESIGN ERA · SERIGRAPH EDITION
                </p>
                <div className="font-serif-era font-extrabold text-[3.5rem] sm:text-[5rem] lg:text-[6rem] leading-[0.95] text-[#C44D29] tabular-nums">
                  {era.year}
                </div>
                <div className="w-14 h-[2px] bg-[#D99B2E] my-4 sm:my-6" />
                <h1 className="font-serif-era text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-[#2B2118]">
                  {era.title}
                </h1>
                <p className="font-serif-era italic text-sm text-[#5D6E41] mt-1.5">
                  {era.styleName}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#C44D29]/20 space-y-2.5">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold leading-snug text-[#2B2118]">
                  “{era.oneLiner}”
                </p>
                <p className="text-xs sm:text-sm text-[#6E5640] font-medium leading-relaxed">
                  디자이너 특징 · {era.designerTrait}
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    /* ======================================================================
       1986 — MEMPHIS MILAN GALLERY CATALOG
       ====================================================================== */
    case '1986':
      return (
        <section className="bg-[#FAF8F2] text-[#111111] border-2 border-[#111111] overflow-hidden">
          <div className="px-4 sm:px-8 py-3 sm:py-3.5 border-b-2 border-[#111111] bg-[#FFE600] flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-3 h-3 rounded-full bg-[#FF2E88] border border-[#111111] shrink-0" aria-hidden="true" />
              <span className="font-mono-code text-[11px] sm:text-xs font-bold tracking-[0.1em] uppercase truncate">
                MILANO ARCHIVE · 1986
              </span>
            </div>
            {cycleButton}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 p-4 sm:p-7 bg-[#EFECE3] border-b-2 md:border-b-0 md:border-r-2 border-[#111111]">
              <PosterArtworkFrame
                era={era}
                artworkUrl={artworkUrl}
                className="aspect-[3/4] w-full border border-[#111111] shadow-[0_14px_30px_rgba(0,0,0,0.12)]"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-white min-w-0">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] font-bold text-[#0055FF] uppercase tracking-[0.14em] mb-3">
                  MY DESIGN ERA · POSTMODERN POP
                </p>
                <div className="font-display text-[3.5rem] sm:text-[5rem] lg:text-[6rem] leading-[0.95] tracking-[-0.03em] tabular-nums text-[#111111]">
                  {era.year}
                </div>
                <div className="flex items-center gap-1.5 my-4 sm:my-6" aria-hidden="true">
                  <span className="h-2 w-10 bg-[#0055FF]" />
                  <span className="h-2 w-6 bg-[#FF2E88]" />
                  <span className="h-2 w-4 bg-[#00D6B9]" />
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight text-[#111111]">
                  {era.title}
                </h1>
                <p className="font-mono-code text-xs text-[#0055FF] font-semibold mt-2 uppercase tracking-wider">
                  {era.styleName}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#111111]/15 space-y-2.5">
                <p className="text-lg sm:text-xl lg:text-2xl font-black leading-snug text-[#111111]">
                  “{era.oneLiner}”
                </p>
                <p className="font-mono-code text-xs font-bold text-[#FF2E88] leading-relaxed">
                  TRAIT · {era.designerTrait}
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    /* ======================================================================
       1995 — GRUNGE & EXPERIMENTAL ZINE ARCHIVE
       ====================================================================== */
    case '1995':
      return (
        <section className="bg-[#121110] text-[#F2EFE7] border border-[#F2EFE7]/25 overflow-hidden">
          <div className="px-4 sm:px-8 py-3 sm:py-3.5 border-b border-[#F2EFE7]/18 flex items-center justify-between gap-2.5">
            <span className="font-mono-code text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#EAE6DC] uppercase min-w-0 truncate">
              ANTI-GRID ARCHIVE // 1995
            </span>
            {cycleButton}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 p-4 sm:p-7 bg-[#1A1816] border-b md:border-b-0 md:border-r border-[#F2EFE7]/18">
              <PosterArtworkFrame
                era={era}
                artworkUrl={artworkUrl}
                className="aspect-[3/4] w-full shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between min-w-0">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] text-[#E62429] uppercase tracking-[0.14em] mb-3">
                  MY DESIGN ERA · DECONSTRUCTIVISM
                </p>
                <div className="font-display text-[3.5rem] sm:text-[5rem] lg:text-[6rem] leading-[0.95] tracking-[-0.03em] tabular-nums text-[#F2EFE7]">
                  {era.year}
                </div>
                <div className="h-[3px] w-14 bg-[#E62429] my-4 sm:my-6" />
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight text-[#F2EFE7]">
                  {era.title}
                </h1>
                <p className="font-serif-era italic text-sm text-[#B7B0A4] mt-2">
                  {era.styleName}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#F2EFE7]/18 space-y-2.5">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold leading-snug text-[#F2EFE7]">
                  “{era.oneLiner}”
                </p>
                <p className="font-mono-code text-xs text-[#E62429] font-semibold leading-relaxed">
                  [!] {era.designerTrait}
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    /* ======================================================================
       2003 — Y2K CYBER & TOKYO DIGITAL ARCHIVE
       ====================================================================== */
    case '2003':
      return (
        <section className="bg-[#EAF2FC] text-[#0B1E4A] border border-[#1D4ED8]/35 overflow-hidden">
          <div className="px-4 sm:px-8 py-3 sm:py-3.5 border-b border-[#1D4ED8]/25 bg-gradient-to-r from-[#0F2764] to-[#1D4ED8] text-white flex items-center justify-between gap-2.5">
            <span className="font-mono-code text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase min-w-0 truncate">
              SYSTEM_ARCHIVE // 2003.Y2K
            </span>
            {onCycleArtwork && variantCount >= 2 && (
              <button
                type="button"
                onClick={onCycleArtwork}
                title="미리 제작된 이 시대의 다른 전시 포스터로 전환합니다"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[34px] text-[11px] font-mono-code font-semibold border border-white/40 bg-white/12 text-white hover:bg-white/22 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>
                  다른 포스터 {activeVariantPosition}/{variantCount}
                </span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 p-4 sm:p-7 bg-[#DCE8F8] border-b md:border-b-0 md:border-r border-[#1D4ED8]/20">
              <PosterArtworkFrame
                era={era}
                artworkUrl={artworkUrl}
                className="aspect-[3/4] w-full shadow-[0_16px_36px_rgba(15,39,100,0.2)]"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-white min-w-0">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] text-[#2563EB] uppercase tracking-[0.14em] mb-3">
                  MY DESIGN ERA · CYBER CHROME
                </p>
                <div className="font-display italic text-[3.5rem] sm:text-[5rem] lg:text-[6rem] leading-[0.95] tracking-[-0.03em] tabular-nums text-[#0F2764] pr-2">
                  {era.year}
                </div>
                <div className="h-[3px] w-14 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] my-4 sm:my-6" />
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight text-[#0B1E4A]">
                  {era.title}
                </h1>
                <p className="font-mono-code text-xs text-[#3B5998] mt-2 uppercase tracking-wider">
                  {era.styleName}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#1D4ED8]/15 space-y-2.5">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold leading-snug text-[#0B1E4A]">
                  “{era.oneLiner}”
                </p>
                <p className="font-mono-code text-xs text-[#2563EB] font-semibold leading-relaxed">
                  SPEC · {era.designerTrait}
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    /* ======================================================================
       2012 — ANALOG CRAFT & KINFOLK EDITORIAL ARCHIVE
       ====================================================================== */
    case '2012':
      return (
        <section className="bg-[#F4EFE6] text-[#2A231C] border border-[#B8AA96] overflow-hidden">
          <div className="px-4 sm:px-8 py-3 sm:py-3.5 border-b border-[#D6CBB8] flex items-center justify-between gap-2.5">
            <span className="font-editorial text-xs sm:text-sm tracking-[0.1em] text-[#6B5D4D] uppercase min-w-0 truncate">
              Analog Print Edition · 2012
            </span>
            {cycleButton}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 p-4 sm:p-7 bg-[#E7DFD2] border-b md:border-b-0 md:border-r border-[#D6CBB8]">
              <PosterArtworkFrame
                era={era}
                artworkUrl={artworkUrl}
                className="aspect-[3/4] w-full shadow-[0_14px_34px_rgba(42,35,28,0.16)]"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#FAF7F1] min-w-0">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] text-[#8B5A3C] uppercase tracking-[0.14em] mb-3">
                  MY DESIGN ERA · ANALOG CRAFT
                </p>
                <div className="font-editorial font-bold text-[3.5rem] sm:text-[5rem] lg:text-[6rem] leading-[0.95] tabular-nums text-[#2A231C]">
                  {era.year}
                </div>
                <div className="w-12 h-px bg-[#8B5A3C] my-4 sm:my-6" />
                <h1 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-[#2A231C]">
                  {era.title}
                </h1>
                <p className="font-editorial italic text-sm text-[#8B5A3C] mt-1.5">
                  {era.styleName}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#D6CBB8] space-y-2.5">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold leading-snug text-[#2A231C]">
                  “{era.oneLiner}”
                </p>
                <p className="text-xs sm:text-sm text-[#6B5D4D] leading-relaxed">
                  디자이너 특징 · {era.designerTrait}
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    /* ======================================================================
       2018 — CONTEMPORARY MINIMALISM GALLERY EDITION
       ====================================================================== */
    case '2018':
      return (
        <section className="bg-white text-[#141414] border border-[#E2E2DC] overflow-hidden">
          <div className="px-4 sm:px-8 py-3 sm:py-3.5 border-b border-[#EFEFEA] flex items-center justify-between gap-2.5">
            <span className="font-mono-code text-[11px] text-[#7A7A74] tracking-[0.14em] uppercase min-w-0 truncate">
              CONTEMPORARY ARCHIVE · 2018
            </span>
            {cycleButton}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 p-4 sm:p-8 bg-[#F4F4F0] border-b md:border-b-0 md:border-r border-[#EFEFEA]">
              <PosterArtworkFrame
                era={era}
                artworkUrl={artworkUrl}
                className="aspect-[3/4] w-full shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between min-w-0">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] text-[#8A8A84] uppercase tracking-[0.14em] mb-3">
                  MY DESIGN ERA · MINIMALISM
                </p>
                <div className="text-[3.5rem] sm:text-[5rem] lg:text-[6rem] font-medium leading-[0.95] tracking-[-0.03em] tabular-nums text-[#141414]">
                  {era.year}
                </div>
                <div className="w-10 h-px bg-[#141414] my-5 sm:my-7" />
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-[#141414]">
                  {era.title}
                </h1>
                <p className="text-xs sm:text-sm text-[#7A7A74] tracking-[0.1em] uppercase mt-2">
                  {era.styleName}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#EFEFEA] space-y-2.5">
                <p className="text-lg sm:text-xl lg:text-2xl font-medium leading-snug text-[#141414]">
                  “{era.oneLiner}”
                </p>
                <p className="text-xs sm:text-sm text-[#7A7A74] leading-relaxed">
                  디자이너 특징 · {era.designerTrait}
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    /* ======================================================================
       2024 — CONTEMPORARY EDITORIAL & NEO-BRUTALIST ARCHIVE
       ====================================================================== */
    case '2024':
      return (
        <section className="bg-white text-[#0F0F0F] border-2 border-[#0F0F0F] overflow-hidden">
          <div className="px-4 sm:px-8 py-3 sm:py-3.5 border-b-2 border-[#0F0F0F] bg-[#0F0F0F] text-white flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 bg-[#C8FF00] shrink-0" aria-hidden="true" />
              <span className="font-mono-code text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase truncate">
                CONTEMPORARY // 2024
              </span>
            </div>
            {onCycleArtwork && variantCount >= 2 && (
              <button
                type="button"
                onClick={onCycleArtwork}
                title="미리 제작된 이 시대의 다른 전시 포스터로 전환합니다"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[34px] text-[11px] font-mono-code font-bold border border-[#C8FF00]/60 text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#0F0F0F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>
                  다른 포스터 {activeVariantPosition}/{variantCount}
                </span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 p-4 sm:p-7 bg-[#EDEDEA] border-b-2 md:border-b-0 md:border-r-2 border-[#0F0F0F]">
              <PosterArtworkFrame
                era={era}
                artworkUrl={artworkUrl}
                className="aspect-[3/4] w-full shadow-[0_16px_34px_rgba(0,0,0,0.14)]"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-white min-w-0">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] font-bold text-[#245BFF] uppercase tracking-[0.14em] mb-3">
                  MY DESIGN ERA · NEO-BRUTAL EDITORIAL
                </p>
                <div className="font-display text-[3.5rem] sm:text-[5rem] lg:text-[6rem] leading-[0.95] tracking-[-0.03em] tabular-nums text-[#0F0F0F]">
                  {era.year}
                </div>
                <div className="h-[4px] w-14 bg-[#245BFF] my-4 sm:my-6" />
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight text-[#0F0F0F]">
                  {era.title}
                </h1>
                <p className="font-mono-code text-xs text-[#555550] mt-2 uppercase tracking-wider break-words">
                  {era.styleName}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#0F0F0F]/15 space-y-2.5">
                <p className="text-lg sm:text-xl lg:text-2xl font-black leading-snug text-[#0F0F0F]">
                  “{era.oneLiner}”
                </p>
                <p className="font-mono-code text-xs font-bold text-[#245BFF] leading-relaxed">
                  HABIT · {era.designerTrait}
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    /* ======================================================================
       2035 — SPECULATIVE FUTURISTIC SPATIAL ARCHIVE
       ====================================================================== */
    case '2035':
      return (
        <section className="bg-[#070A11] text-[#EEF4FA] border border-[#283650] future-grid overflow-hidden">
          <div className="px-4 sm:px-8 py-3 sm:py-3.5 border-b border-[#223049] flex items-center justify-between gap-2.5">
            <span className="font-mono-code text-[11px] sm:text-xs text-[#4BFFB3] tracking-[0.12em] uppercase min-w-0 truncate">
              SPECULATIVE ARCHIVE · +2035
            </span>
            {cycleButton}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 p-4 sm:p-7 bg-[#0B101C] border-b md:border-b-0 md:border-r border-[#223049]">
              <PosterArtworkFrame
                era={era}
                artworkUrl={artworkUrl}
                className="aspect-[3/4] w-full shadow-[0_20px_48px_rgba(0,0,0,0.55)]"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between min-w-0">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] text-[#8DA4C4] uppercase tracking-[0.14em] mb-3">
                  MY DESIGN ERA · SPECULATIVE FUTURE
                </p>
                <div className="font-future font-extrabold text-[3.1rem] sm:text-[4.6rem] lg:text-[5.5rem] leading-[0.95] tracking-[-0.02em] tabular-nums text-[#F0F5FC]">
                  {era.year}
                </div>
                <div className="h-[2px] w-14 bg-[#4BFFB3] my-4 sm:my-6" />
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight text-[#4BFFB3]">
                  {era.title}
                </h1>
                <p className="font-mono-code text-xs text-[#8DA4C4] mt-2 uppercase tracking-wider break-words">
                  {era.styleName}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#223049] space-y-2.5">
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-snug text-[#EEF4FA]">
                  “{era.oneLiner}”
                </p>
                <p className="text-xs sm:text-sm text-[#A67CFF] leading-relaxed">
                  디자이너 특징 · {era.designerTrait}
                </p>
                <p className="pt-1 font-mono-code text-[11px] text-[#6E83A1] leading-relaxed">
                  ※ 2035년 유형은 역사적 사조가 아닌 가상의 미래 디자인 유형입니다.
                </p>
              </div>
            </div>
          </div>
        </section>
      );
  }
};
