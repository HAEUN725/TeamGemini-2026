import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ERA_ORDER, EraId, SpecimenId } from '../types/designTest';
import { ERAS } from '../data/eras';
import { SpecimenImageStore } from '../hooks/useSpecimenImages';
import { SpecimenRenderer } from './specimens/SpecimenRenderer';

const HERO_PREVIEW_IDS: SpecimenId[] = ['q6-a', 'q7-b', 'q8-b', 'q5-d'];

interface LandingScreenProps {
  specimenStore: SpecimenImageStore;
  onStart: () => void;
  onPreviewEra?: (eraId: EraId) => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ specimenStore, onStart }) => {
  const { images } = specimenStore;
  return (
    <div className="min-h-screen bg-[#F6F6F3] text-[#111111] flex flex-col">
      {/* Top Bar — 3-zone editorial contract */}
      <header className="sticky top-0 z-30 bg-[#F6F6F3]/95 backdrop-blur-sm border-b border-[#111111]/12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <span className="font-display text-sm sm:text-base tracking-tight whitespace-nowrap shrink-0">
            DESIGN TIME MACHINE
          </span>
          <span className="hidden md:inline-block font-mono-code text-xs text-[#6E6E6A] tracking-wider whitespace-nowrap">
            1965 — 2035 · VISUAL TASTE ARCHIVE
          </span>
          <button
            type="button"
            onClick={onStart}
            className="px-4 py-2 min-h-[38px] bg-[#111111] text-white text-xs font-semibold tracking-wide hover:bg-[#2A2A28] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            테스트 시작
          </button>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1">
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="font-mono-code text-xs text-[#6E6E6A] tracking-[0.14em] uppercase mb-5">
                  INTERACTIVE VISUAL TEST · 12 SPECIMENS
                </p>

                <h1
                  className="text-[2.25rem] sm:text-[3.25rem] lg:text-[3.85rem] font-black leading-[1.08] tracking-[-0.03em] text-[#111111] mb-6"
                  style={{ textWrap: 'balance' }}
                >
                  내 디자인 감각은
                  <br />
                  몇 년도에 살고 있을까?
                </h1>

                <p className="text-base sm:text-lg text-[#454542] leading-relaxed max-w-[34rem] mb-9">
                  당신의 취향은 시대를 앞서고 있을까, 아직 과거에 머물러 있을까?
                  포스터, 타이포그래피, 컬러, 앨범 커버부터 시대별 전시 아트워크까지 12개의 시각 시안을
                  비교해 당신의 디자인 시대를 찾아보세요.
                </p>

                {/* Single Dominant Primary CTA */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-10">
                  <button
                    type="button"
                    onClick={onStart}
                    className="inline-flex items-center justify-center gap-3 px-7 py-4 min-h-[52px] bg-[#111111] text-white text-sm sm:text-base font-bold tracking-tight hover:bg-[#262624] active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] whitespace-nowrap"
                  >
                    <span>내 디자인 시대 확인하기</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Clean Unboxed Metadata Strip */}
              <div className="pt-6 border-t border-[#111111]/12 grid grid-cols-3 gap-4 sm:gap-8">
                <div>
                  <p className="font-mono-code text-[11px] text-[#73736E] uppercase tracking-wider mb-1">
                    문항 수
                  </p>
                  <p className="text-base sm:text-lg font-bold tabular-nums">12문항</p>
                </div>
                <div>
                  <p className="font-mono-code text-[11px] text-[#73736E] uppercase tracking-wider mb-1">
                    예상 시간
                  </p>
                  <p className="text-base sm:text-lg font-bold tabular-nums">약 2분</p>
                </div>
                <div>
                  <p className="font-mono-code text-[11px] text-[#73736E] uppercase tracking-wider mb-1">
                    결과 유형
                  </p>
                  <p className="text-base sm:text-lg font-bold tabular-nums">9개 시대</p>
                </div>
              </div>
            </div>

            {/* Right Gallery Preview Grid — 4 Real Visual Specimens */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="border border-[#111111]/15 bg-white p-3 sm:p-4">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#111111]/10">
                  <span className="font-mono-code text-[11px] text-[#6E6E6A]">
                    SPECIMEN PREVIEW · 04 / 48
                  </span>
                  <span className="font-mono-code text-[11px] text-[#111111]">
                    NO RIGHT ANSWER
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {HERO_PREVIEW_IDS.map((id) => (
                    <div
                      key={id}
                      className="aspect-[3/4] border border-[#111111]/10 overflow-hidden bg-[#EAEAE5]"
                    >
                      <SpecimenRenderer
                        specimenId={id}
                        imageUrl={images[id]}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial 9-Era Chronology Index */}
        <section className="border-t border-[#111111]/12 bg-white">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#111111]/12 mb-8">
              <div>
                <p className="font-mono-code text-xs text-[#73736E] tracking-widest uppercase mb-2">
                  CHRONOLOGY · 9 ERAS
                </p>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                  1965년 스위스 그리드부터 2035년 사변적 미래까지
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#6E6E6A]">
                정답이 없는 시각적 취향 테스트 · 결과는 시대별 포스터로 저장할 수 있습니다
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {ERA_ORDER.map((id) => {
                const era = ERAS[id];
                return (
                  <div
                    key={id}
                    className="py-3.5 border-b border-[#111111]/10 flex items-baseline justify-between gap-4"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono-code text-sm font-semibold tabular-nums text-[#111111] shrink-0">
                        {era.year}
                      </span>
                      <span className="text-sm font-semibold text-[#111111] truncate">
                        {era.title}
                      </span>
                    </div>
                    <span className="font-mono-code text-[11px] text-[#73736E] truncate max-w-[130px] text-right">
                      {era.styleName.split('&')[0].trim()}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Concise Method Row */}
        <section className="border-t border-[#111111]/12 bg-[#F6F6F3]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="font-mono-code text-xs text-[#73736E] mb-2">01. 시각적 비교</p>
                <p className="text-sm text-[#3A3A37] leading-relaxed">
                  텍스트 질문 대신 매 문항 동일한 주제로 제작된 4개의 그래픽 시안을 직접 비교하고 선택합니다.
                </p>
              </div>
              <div>
                <p className="font-mono-code text-xs text-[#73736E] mb-2">02. 시대별 결과 포스터</p>
                <p className="text-sm text-[#3A3A37] leading-relaxed">
                  판정된 시대의 타이포그래피, 컬러, 그래픽 언어가 그대로 적용된 1080×1350px 포스터를 제공합니다.
                </p>
              </div>
              <div>
                <p className="font-mono-code text-xs text-[#73736E] mb-2">03. 일관된 취향 분석</p>
                <p className="text-sm text-[#3A3A37] leading-relaxed">
                  고해상도 아트워크 시안을 비교한 선택 기록은 복합 가중치로 계산되어 동일한 응답에 항상 같은 결과가 나옵니다.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#111111]/12 bg-[#F6F6F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#73736E]">
          <span className="font-mono-code">DESIGN TIME MACHINE</span>
          <span>시각적 취향 기반의 재미용 테스트이며 디자인 실력이나 연령을 판정하지 않습니다.</span>
        </div>
      </footer>
    </div>
  );
};
