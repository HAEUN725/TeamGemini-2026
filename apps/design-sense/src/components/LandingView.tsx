import React, { useRef, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { TEST_CATALOG } from '../utils/scoring';

interface LandingViewProps {
  onStartFresh: () => void;
  hasInProgressSession: boolean;
  savedStageNumber: number;
  hasCompletedResult: boolean;
  onResumeSession: () => void;
  onViewSavedResult: () => void;
}

export default function LandingView({
  onStartFresh,
  hasInProgressSession,
  savedStageNumber,
  hasCompletedResult,
  onResumeSession,
  onViewSavedResult,
}: LandingViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  // Normalized pointer coordinates [-1, 1] for interactive Swiss specimen
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 0.18,
    y: -0.12,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    if (prefersReducedMotion) return;
    setPointer({ x: 0.18, y: -0.12, active: false });
  };

  // Transform offsets derived purely via GPU compositor transforms
  const kerningShift = prefersReducedMotion ? 0 : pointer.x * 16;
  const opticalX = prefersReducedMotion ? 0 : pointer.x * 26;
  const opticalY = prefersReducedMotion ? 0 : pointer.y * 22;
  const counterX = prefersReducedMotion ? 0 : -pointer.x * 24;
  const counterY = prefersReducedMotion ? 0 : -pointer.y * 18;

  return (
    <main className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-8 sm:pt-14 pb-24">
      {/* Editorial Top Meta Strip (Unboxed Typography, Zero Pills) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#171717] text-xs font-mono text-[#5C5A54] tabular-nums">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[#171717] font-semibold">EDITION 01</span>
          <span aria-hidden="true">·</span>
          <span>INTERACTIVE VISUAL PERCEPTION LAB</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>100 POINTS SCALE</span>
          <span aria-hidden="true">/</span>
          <span>5 EXPERIMENTS</span>
        </div>
      </div>

      {/* Main Swiss 2-Column Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-10 sm:py-16 items-stretch border-b border-[#DFDDD4]">
        {/* Left Column: Editorial Headline & Primary CTA */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#345BFF] font-semibold mb-4">
              01 — 05 VISUAL SENSITIVITY BENCHMARK
            </p>

            <h1
              className="font-display font-extrabold text-[#171717] tracking-[-0.035em] leading-[0.96] mb-6"
              style={{
                fontSize: 'clamp(2.75rem, 6.2vw, 5.5rem)',
                textWrap: 'balance',
              }}
            >
              DESIGN
              <br />
              SENSE TEST
            </h1>

            <h2
              className="text-xl sm:text-2xl md:text-3xl font-bold text-[#171717] tracking-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              당신의 눈은 얼마나 정확할까?
            </h2>

            <p className="text-base sm:text-lg text-[#5C5A54] leading-relaxed max-w-[44ch] mb-10">
              자간, 정렬, 균형, 색상까지.
              <br />
              디자인 감각을 시험하는 5가지 실험.
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartFresh}
                className="group inline-flex items-center gap-3 px-7 py-4 bg-[#345BFF] hover:bg-[#171717] text-white text-base font-semibold tracking-tight transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345BFF]"
              >
                <span>내 디자인 감각 테스트하기</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>

              {hasInProgressSession && (
                <button
                  type="button"
                  onClick={onResumeSession}
                  className="inline-flex items-center gap-2 px-5 py-4 border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-white text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345BFF]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>이어서 진행 (TEST 0{savedStageNumber}/05)</span>
                </button>
              )}

              {!hasInProgressSession && hasCompletedResult && (
                <button
                  type="button"
                  onClick={onViewSavedResult}
                  className="inline-flex items-center gap-2 px-5 py-4 border border-[#171717]/30 hover:border-[#171717] text-[#171717] text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345BFF]"
                >
                  <span>이전 결과 다시 보기</span>
                </button>
              )}
            </div>

            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#5C5A54] pt-2">
              <span className="text-[#171717] font-medium">총 5개 테스트</span>
              <span aria-hidden="true">·</span>
              <span>예상 소요 시간 약 3분</span>
              <span aria-hidden="true">·</span>
              <span>회원가입 없이 참여 가능</span>
              <span aria-hidden="true">·</span>
              <span>결과 공유 가능</span>
            </div>
          </div>
        </div>

        {/* Right Column: Mouse-Reactive Swiss Typographic & Geometric Specimen */}
        <div className="lg:col-span-5 flex">
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            role="img"
            aria-label="마우스 움직임에 반응하는 인터랙티브 타이포그래피 및 조형 캔버스"
            className="relative w-full min-h-[340px] sm:min-h-[420px] lg:h-full bg-[#EFECE6] border border-[#171717] swiss-grid-subtle overflow-hidden flex flex-col justify-between p-6 select-none cursor-crosshair"
          >
            {/* Top Specimen Coordinates */}
            <div className="flex items-center justify-between text-[11px] font-mono text-[#5C5A54] tabular-nums z-10">
              <span>INTERACTIVE SPECIMEN</span>
              <span>
                ΔX {(pointer.x * 12).toFixed(1)}px · ΔY {(pointer.y * 12).toFixed(1)}px
              </span>
            </div>

            {/* Center Kinetic Typographic & Balance Stage */}
            <div className="relative flex-1 flex items-center justify-center my-4">
              {/* Optical Center Crosshairs */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-px bg-[#171717]/15 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-1/2 w-px bg-[#171717]/15 pointer-events-none"
              />

              {/* Counterweight Cobalt Square reacting inversely */}
              <div
                aria-hidden="true"
                className="absolute w-16 h-16 sm:w-20 sm:h-20 bg-[#345BFF] transition-transform duration-150 ease-out"
                style={{
                  transform: `translate3d(${counterX - 78}px, ${counterY - 56}px, 0)`,
                }}
              />

              {/* Secondary Ink Ring reacting directly */}
              <div
                aria-hidden="true"
                className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#171717] transition-transform duration-150 ease-out"
                style={{
                  transform: `translate3d(${opticalX + 74}px, ${opticalY + 48}px, 0)`,
                }}
              />

              {/* Interactive Kerning Specimen Letters */}
              <div
                aria-hidden="true"
                className="relative z-10 flex items-baseline font-display font-extrabold text-5xl sm:text-6xl text-[#171717] tracking-tight"
              >
                <span
                  className="inline-block transition-transform duration-100 ease-out"
                  style={{ transform: `translate3d(${-kerningShift * 0.9}px, 0, 0)` }}
                >
                  A
                </span>
                <span
                  className="inline-block text-[#345BFF] transition-transform duration-100 ease-out"
                  style={{ transform: `translate3d(${-kerningShift * 0.25}px, ${opticalY * 0.25}px, 0)` }}
                >
                  V
                </span>
                <span
                  className="inline-block transition-transform duration-100 ease-out"
                  style={{ transform: `translate3d(${kerningShift * 0.45}px, 0, 0)` }}
                >
                  A
                </span>
                <span
                  className="inline-block transition-transform duration-100 ease-out"
                  style={{ transform: `translate3d(${kerningShift * 1.05}px, 0, 0)` }}
                >
                  T
                </span>
              </div>
            </div>

            {/* Bottom Specimen Caption */}
            <div className="flex items-center justify-between text-[11px] font-mono text-[#5C5A54] border-t border-[#171717]/15 pt-3 z-10">
              <span>{pointer.active ? 'TRACKING POINTER' : 'MOVE CURSOR OVER FRAME'}</span>
              <span className="text-[#171717] font-medium">20 PTS × 5 STAGES</span>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Specification Strip */}
      <section
        aria-label="테스트 핵심 요약"
        className="grid grid-cols-2 md:grid-cols-4 border-b border-[#DFDDD4]"
      >
        <div className="py-6 pr-4 border-b md:border-b-0 border-r border-[#DFDDD4]">
          <p className="font-mono text-xs text-[#5C5A54] mb-1">TOTAL STAGES</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#171717] tabular-nums">
            05 Experiments
          </p>
          <p className="text-xs text-[#5C5A54] mt-1">각 20점 만점 · 총점 100점</p>
        </div>
        <div className="py-6 pl-4 md:px-6 border-b md:border-b-0 md:border-r border-[#DFDDD4]">
          <p className="font-mono text-xs text-[#5C5A54] mb-1">ESTIMATED TIME</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#171717] tabular-nums">
            ~3 Minutes
          </p>
          <p className="text-xs text-[#5C5A54] mt-1">직관적인 직접 조작 방식</p>
        </div>
        <div className="py-6 pr-4 md:px-6 border-r border-[#DFDDD4]">
          <p className="font-mono text-xs text-[#5C5A54] mb-1">INTERACTION</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
            Hands-on
          </p>
          <p className="text-xs text-[#5C5A54] mt-1">드래그 · 슬라이더 · 키보드 지원</p>
        </div>
        <div className="py-6 pl-4 md:pl-6">
          <p className="font-mono text-xs text-[#5C5A54] mb-1">SHAREABLE POSTER</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#171717] tabular-nums">
            1080 × 1350
          </p>
          <p className="text-xs text-[#5C5A54] mt-1">고해상도 결과 카드 PNG 저장</p>
        </div>
      </section>

      {/* Curatorial Index of the 5 Experiments */}
      <section aria-labelledby="index-heading" className="pt-14 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs text-[#345BFF] font-semibold mb-2">
              CURRICULUM OF PERCEPTION
            </p>
            <h2
              id="index-heading"
              className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight"
            >
              단순 객관식이 아닌 5가지 실전 감각 실험
            </h2>
          </div>
          <p className="text-sm text-[#5C5A54] max-w-[42ch]">
            모든 점수는 무작위가 아닌 실제 글리프 간격, 광학 무게중심, 시각적 토크, OKLCH 색차 공식으로 산출됩니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 border-t border-l border-[#DFDDD4]">
          {TEST_CATALOG.map((item) => (
            <article
              key={item.id}
              id={`exp-0${item.index}`}
              className="p-6 border-r border-b border-[#DFDDD4] flex flex-col justify-between gap-6 bg-[#F7F6F2] hover:bg-[#EFECE6]/70 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-[#5C5A54] tabular-nums mb-4">
                  <span className="text-[#345BFF] font-semibold">0{item.index}.</span>
                  <span>20 PTS</span>
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#171717] tracking-tight mb-1">
                  {item.titleEn}
                </h3>
                <p className="text-xs font-medium text-[#5C5A54] mb-4">{item.titleKo}</p>
                <p className="text-sm font-semibold text-[#171717] leading-snug mb-2">
                  “{item.question}”
                </p>
                <p className="text-xs text-[#5C5A54] leading-relaxed">{item.summary}</p>
              </div>

              {/* Minimal Geometric Micro-Diagram */}
              <div
                aria-hidden="true"
                className="h-12 border-t border-[#DFDDD4] pt-3 flex items-center justify-between font-mono text-[11px] text-[#5C5A54]"
              >
                {item.id === 'kerning' && (
                  <span className="tracking-[0.28em] font-display font-bold text-sm text-[#171717]">
                    W<span className="text-[#345BFF] tracking-normal">A</span>TER
                  </span>
                )}
                {item.id === 'alignment' && (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-5 h-5 border border-[#171717] inline-flex items-center justify-center text-[9px] text-[#345BFF]">
                      ▶
                    </span>
                    <span>OPTICAL +9.5px</span>
                  </span>
                )}
                {item.id === 'balance' && (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#171717]" />
                    <span className="w-6 h-px bg-[#5C5A54]" />
                    <span className="w-3 h-3 bg-[#345BFF]" />
                  </span>
                )}
                {item.id === 'color' && (
                  <span className="inline-flex items-center gap-1">
                    <span className="w-3.5 h-3.5 bg-[#345BFF]" />
                    <span className="w-3.5 h-3.5 bg-[#345BFF]" />
                    <span className="w-3.5 h-3.5 bg-[#4B6EFF]" />
                    <span className="ml-1">OKLCH ΔE</span>
                  </span>
                )}
                {item.id === 'hierarchy' && (
                  <span className="inline-flex flex-col gap-1 w-full">
                    <span className="h-1.5 w-14 bg-[#171717]" />
                    <span className="h-1 w-9 bg-[#345BFF]" />
                    <span className="h-0.5 w-20 bg-[#9E9B90]" />
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
