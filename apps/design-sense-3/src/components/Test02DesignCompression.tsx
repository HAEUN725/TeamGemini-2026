import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowDown, Grid, RotateCcw, Minus, Plus } from 'lucide-react';
import {
  BannerElementKey,
  BannerEvaluation,
  BannerLayoutState,
  BannerScenario,
  LAYOUT_PRESETS,
  MeasuredRect,
  evaluateBannerDesign,
  getInitialBannerState,
} from '../data/test02Banners';
import { TestResult } from '../types/game';
import { TestReviewCard } from './TestReviewCard';
import { playClick, playComplete, playTick } from '../utils/sound';

interface Test02Props {
  scenario: BannerScenario;
  onComplete: (result: TestResult) => void;
}

type MobileTab = 'element' | 'preset' | 'spacing';

const TIME_LIMIT_SEC = 40;
const BANNER_W = 320;
const BANNER_H = 160;

export function Test02DesignCompression({ scenario, onComplete }: Test02Props) {
  const [layout, setLayout] = useState<BannerLayoutState>(() => getInitialBannerState());
  const [selectedKey, setSelectedKey] = useState<BannerElementKey>('title');
  const [mobileTab, setMobileTab] = useState<MobileTab>('element');
  const [showGrid, setShowGrid] = useState(true);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT_SEC);
  const [evaluation, setEvaluation] = useState<BannerEvaluation | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const elemRefs = useRef<Partial<Record<BannerElementKey, HTMLElement | null>>>({});
  const submittedRef = useRef(false);

  const measureAndEvaluate = useCallback(
    (currentLayout: BannerLayoutState) => {
      const container = canvasRef.current;
      const rects: MeasuredRect[] = [];

      if (container) {
        const cBox = container.getBoundingClientRect();
        const scaleX = BANNER_W / Math.max(1, cBox.width);
        const scaleY = BANNER_H / Math.max(1, cBox.height);

        (['title', 'benefit', 'date', 'venue', 'cta'] as BannerElementKey[]).forEach((k) => {
          const el = elemRefs.current[k];
          if (!el) return;
          const r = el.getBoundingClientRect();
          rects.push({
            key: k,
            x: (r.left - cBox.left) * scaleX,
            y: (r.top - cBox.top) * scaleY,
            width: r.width * scaleX,
            height: r.height * scaleY,
          });
        });
      }

      return evaluateBannerDesign(currentLayout, BANNER_W, BANNER_H, rects);
    },
    []
  );

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const evalRes = measureAndEvaluate(layout);
    setEvaluation(evalRes);
    playComplete(evalRes.score >= 16);

    const built: TestResult = {
      testId: 'test02',
      title: 'DESIGN COMPRESSION',
      koreanTitle: '제한된 공간의 정보 압축',
      skillName: '정보 압축과 레이아웃',
      score: evalRes.score,
      maxScore: 20,
      summary: `320×160 모바일 배너에 5개 필수 요소를 압축 배치했습니다 (공간 밀도 ${Math.round(evalRes.fillRatio * 100)}%).`,
      breakdown: evalRes.breakdown,
      variantId: scenario.id,
    };
    setResult(built);
  }, [layout, measureAndEvaluate, scenario.id]);

  // 40s countdown timer
  useEffect(() => {
    if (result) return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        if (prev <= 6) playTick(true);
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [result]);

  useEffect(() => {
    if (timeLeft === 0 && !submittedRef.current) {
      handleSubmit();
    }
  }, [timeLeft, handleSubmit]);

  const moveOrder = (key: BannerElementKey, dir: -1 | 1) => {
    playClick();
    setLayout((prev) => {
      const idx = prev.order.indexOf(key);
      const nextIdx = idx + dir;
      if (nextIdx < 0 || nextIdx >= prev.order.length) return prev;
      const nextOrder = [...prev.order];
      const [removed] = nextOrder.splice(idx, 1);
      nextOrder.splice(nextIdx, 0, removed);
      return { ...prev, order: nextOrder };
    });
  };

  const setSize = (key: BannerElementKey, val: number) => {
    const clamped = Math.max(8, Math.min(24, val));
    setLayout((prev) => ({
      ...prev,
      sizes: { ...prev.sizes, [key]: clamped },
    }));
  };

  const toggleEmphasis = (key: BannerElementKey) => {
    playClick();
    setLayout((prev) => ({
      ...prev,
      emphasis: { ...prev.emphasis, [key]: !prev.emphasis[key] },
    }));
  };

  const renderElementNode = (key: BannerElementKey) => {
    const meta = scenario.elements[key];
    const size = layout.sizes[key];
    const isEmph = layout.emphasis[key];
    const isSelected = !result && selectedKey === key;

    const selectClass = isSelected
      ? 'outline-2 outline-dashed outline-[#3B82F6] outline-offset-1'
      : 'hover:outline-1 hover:outline-dashed hover:outline-white/40';

    if (key === 'cta') {
      return (
        <button
          key={key}
          ref={(el) => {
            elemRefs.current[key] = el;
          }}
          type="button"
          onClick={() => {
            if (!result) {
              playClick();
              setSelectedKey(key);
              setMobileTab('element');
            }
          }}
          style={{
            backgroundColor: scenario.ctaBg,
            color: scenario.ctaText,
            fontSize: `${size}px`,
            padding: `${Math.max(5, Math.round(size * 0.48))}px ${Math.max(10, Math.round(size * 0.95))}px`,
          }}
          className={`inline-flex items-center justify-center leading-none whitespace-nowrap shrink-0 transition-all cursor-pointer ${
            isEmph ? 'font-extrabold tracking-tight' : 'font-semibold'
          } ${selectClass}`}
        >
          {meta.text}
        </button>
      );
    }

    const isBenefit = key === 'benefit';
    const isTitle = key === 'title';

    return (
      <div
        key={key}
        ref={(el) => {
          elemRefs.current[key] = el;
        }}
        onClick={() => {
          if (!result) {
            playClick();
            setSelectedKey(key);
            setMobileTab('element');
          }
        }}
        style={{
          fontSize: `${size}px`,
          lineHeight: isTitle ? 1.12 : 1.25,
          color: isBenefit
            ? scenario.ctaBg === '#0A0A0A'
              ? '#1D4ED8'
              : scenario.ctaBg
            : isTitle
              ? scenario.textPrimary
              : isEmph
                ? scenario.textPrimary
                : scenario.textMuted,
        }}
        className={`cursor-pointer select-none max-w-full transition-all ${
          isEmph ? 'font-extrabold' : 'font-normal'
        } ${isTitle ? 'font-display tracking-tight' : ''} ${selectClass}`}
      >
        {meta.text}
      </div>
    );
  };

  const renderBannerContent = () => {
    const nonCtaOrdered = layout.order.filter((k) => k !== 'cta');
    const pad = layout.padding;
    const gap = layout.gap;

    if (layout.preset === 'split') {
      return (
        <div
          className="w-full h-full flex items-center justify-between"
          style={{ padding: `${pad}px`, gap: `${gap + 4}px` }}
        >
          <div className="flex flex-col items-start min-w-0 flex-1" style={{ gap: `${gap}px` }}>
            {nonCtaOrdered.map((k) => renderElementNode(k))}
          </div>
          <div className="shrink-0 flex flex-col items-end justify-center">
            {renderElementNode('cta')}
          </div>
        </div>
      );
    }

    if (layout.preset === 'grid') {
      const topPair = nonCtaOrdered.slice(0, 2);
      const bottomPair = nonCtaOrdered.slice(2, 4);
      return (
        <div
          className="w-full h-full flex flex-col justify-between"
          style={{ padding: `${pad}px`, gap: `${gap}px` }}
        >
          <div className="flex flex-col items-start" style={{ gap: `${Math.max(2, gap - 1)}px` }}>
            {topPair.map((k) => renderElementNode(k))}
          </div>
          <div className="flex items-end justify-between" style={{ gap: `${gap}px` }}>
            <div className="flex flex-col items-start min-w-0" style={{ gap: `${Math.max(2, Math.floor(gap * 0.6))}px` }}>
              {bottomPair.map((k) => renderElementNode(k))}
            </div>
            <div className="shrink-0">{renderElementNode('cta')}</div>
          </div>
        </div>
      );
    }

    if (layout.preset === 'focal') {
      const first = nonCtaOrdered[0];
      const rest = nonCtaOrdered.slice(1);
      return (
        <div
          className="w-full h-full flex flex-col justify-between"
          style={{ padding: `${pad}px`, gap: `${gap}px` }}
        >
          <div className="flex items-start justify-between" style={{ gap: `${gap}px` }}>
            <div className="min-w-0 flex-1">{renderElementNode(first)}</div>
            <div className="shrink-0">{renderElementNode('cta')}</div>
          </div>
          <div className="flex flex-wrap items-center" style={{ gap: `${gap}px ${gap + 6}px` }}>
            {rest.map((k) => renderElementNode(k))}
          </div>
        </div>
      );
    }

    return (
      <div
        className="w-full h-full flex flex-col items-start justify-between"
        style={{ padding: `${pad}px`, gap: `${gap}px` }}
      >
        <div className="w-full flex flex-col items-start" style={{ gap: `${gap}px` }}>
          {layout.order.slice(0, 3).map((k) => renderElementNode(k))}
        </div>
        <div className="w-full flex items-center justify-between" style={{ gap: `${gap}px` }}>
          <div className="flex flex-col items-start min-w-0" style={{ gap: `${Math.max(2, Math.floor(gap * 0.5))}px` }}>
            {layout.order.slice(3, 5).filter((k) => k !== 'cta').map((k) => renderElementNode(k))}
          </div>
          {layout.order.slice(3, 5).includes('cta') && (
            <div className="shrink-0">{renderElementNode('cta')}</div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-10">
      {/* Compact Header */}
      <div className="flex items-end justify-between gap-3 pb-3 sm:pb-5 border-b border-neutral-200 mb-4 sm:mb-6">
        <div className="min-w-0">
          <p className="font-mono text-[11px] sm:text-xs text-[#1D4ED8] font-semibold">
            TEST 02 / 05 · DESIGN COMPRESSION
          </p>
          <h1 className="font-display text-lg sm:text-3xl font-extrabold text-[#0A0A0A] mt-0.5 sm:mt-1 leading-snug">
            “이 정보를 전부 넣으면서 깔끔하게 만들어봐.”
          </h1>
        </div>
        <div
          className={`font-mono text-lg sm:text-xl font-extrabold tabular-nums whitespace-nowrap shrink-0 ${
            timeLeft <= 10 && !result ? 'text-red-600' : 'text-[#0A0A0A]'
          }`}
        >
          {result ? '완료' : `00:${String(timeLeft).padStart(2, '0')}`}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start">
        {/* Left: Live 320x160 Mobile Ad Banner Artboard */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white border border-neutral-200 p-3 sm:p-6">
            <div className="flex items-center justify-between mb-2.5 sm:mb-4">
              <span className="font-mono text-[11px] sm:text-xs text-neutral-500">
                BANNER · 320 × 160 PX
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-neutral-500 tabular-nums sm:hidden">
                  P:{layout.padding} · G:{layout.gap}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setShowGrid((g) => !g);
                  }}
                  className={`inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 border transition-colors cursor-pointer ${
                    showGrid
                      ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                      : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                  }`}
                >
                  <Grid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>그리드</span>
                </button>
              </div>
            </div>

            {/* Artboard Workspace — Fits narrow 360px phones cleanly without scrolling */}
            <div className="py-3 sm:py-8 px-1.5 sm:px-2 bg-neutral-100 lab-grid-bg border border-neutral-200 flex items-center justify-center">
              <div
                ref={canvasRef}
                style={{
                  width: '100%',
                  maxWidth: `${BANNER_W}px`,
                  height: `${BANNER_H}px`,
                  backgroundColor: scenario.surfaceBg,
                }}
                className="relative shrink-0 overflow-hidden shadow-sm border border-neutral-300"
              >
                {showGrid && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(59,130,246,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.14) 1px, transparent 1px)',
                      backgroundSize: '16px 16px',
                    }}
                  />
                )}
                {renderBannerContent()}
              </div>
            </div>

            <div className="hidden sm:flex mt-4 flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
              <span>배너 안의 요소를 직접 탭해서 크기를 조절할 수 있습니다.</span>
              <span className="font-mono tabular-nums">
                PAD {layout.padding}px · GAP {layout.gap}px
              </span>
            </div>
          </div>

          {/* Rules reminder (desktop left column) */}
          <div className="hidden lg:block bg-white border border-neutral-200 p-4 text-xs text-neutral-600 space-y-1">
            <p className="font-semibold text-[#0A0A0A] mb-1">채점 원칙 (단일 정답 없음 · 다중 해법 인정)</p>
            <p>· 필수 5개 요소가 프레임 안에 잘림·겹침 없이 모두 수용되어야 합니다.</p>
            <p>· 행사명과 핵심 혜택이 날짜/장소보다 뚜렷한 시각적 위계를 가져야 합니다.</p>
            <p>· 최소 가독 크기(메타 10px+, 혜택/CTA 11px+, 행사명 16px+)와 숨 쉴 여백을 확보하세요.</p>
          </div>
        </div>

        {/* Right: Zero-scroll Tabbed Mobile Controls / Full Desktop Controls */}
        <div className="lg:col-span-6">
          {result && evaluation ? (
            <TestReviewCard
              testNumber="02"
              score={result.score}
              headline="배너 정보 압축 평가 완료"
              explanation={`배치 프리셋(${LAYOUT_PRESETS.find((p) => p.id === layout.preset)?.name})에서 겹침 ${evaluation.overlapCount}건, 경계 잘림 ${evaluation.clippedCount}건, 공간 점유율 ${Math.round(evaluation.fillRatio * 100)}%로 측정되었습니다.`}
              breakdown={result.breakdown}
              nextLabel="TEST 03 — 접근성 대비 개선으로 이동"
              onNext={() => onComplete(result)}
            />
          ) : (
            <div className="bg-white border border-neutral-200 p-4 sm:p-6 space-y-4 sm:space-y-5">
              {/* Mobile Tab Switcher so Banner + Active Controls fit in ONE viewport */}
              <div className="grid grid-cols-3 gap-1 p-1 bg-neutral-100 lg:hidden">
                {(
                  [
                    { id: 'element', label: '요소 크기·순서' },
                    { id: 'preset', label: '배치 프리셋' },
                    { id: 'spacing', label: '여백·간격' },
                  ] as { id: MobileTab; label: string }[]
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      setMobileTab(t.id);
                    }}
                    className={`h-9 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      mobileTab === t.id
                        ? 'bg-[#0A0A0A] text-white'
                        : 'text-neutral-600 hover:text-[#0A0A0A]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* 1. Layout Preset Selector */}
              <div className={mobileTab === 'preset' ? 'block' : 'hidden lg:block'}>
                <p className="font-mono text-xs text-neutral-500 mb-2">1. 배치 프리셋</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LAYOUT_PRESETS.map((preset) => {
                    const active = layout.preset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          playClick();
                          setLayout((prev) => ({ ...prev, preset: preset.id }));
                        }}
                        className={`p-3 sm:p-2.5 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                            : 'bg-white text-[#0A0A0A] border-neutral-200 hover:border-[#0A0A0A]'
                        }`}
                      >
                        <p className="text-xs font-bold whitespace-nowrap">{preset.name}</p>
                        <p
                          className={`text-[10px] mt-0.5 truncate ${
                            active ? 'text-neutral-300' : 'text-neutral-500'
                          }`}
                        >
                          {preset.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Element Inspector (Select + Size + Priority + Emphasis) */}
              <div
                className={`lg:pt-4 lg:border-t lg:border-neutral-200 ${
                  mobileTab === 'element' ? 'block' : 'hidden lg:block'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-mono text-xs text-neutral-500">
                    요소 선택 · 크기 · 우선순위
                  </p>
                  <span className="font-mono text-xs text-[#1D4ED8] font-semibold">
                    {scenario.elements[selectedKey].label}
                  </span>
                </div>

                {/* Element Tabs */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {layout.order.map((k, index) => {
                    const active = selectedKey === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          playClick();
                          setSelectedKey(k);
                        }}
                        className={`h-9 px-2.5 sm:px-3 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                            : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-neutral-400'
                        }`}
                      >
                        <span className="font-mono opacity-70 mr-1">{index + 1}.</span>
                        {scenario.elements[k].label}
                      </button>
                    );
                  })}
                </div>

                {/* Active Element Controls */}
                <div className="bg-neutral-50 border border-neutral-200 p-3.5 sm:p-4 space-y-3.5">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-[#0A0A0A]">
                        {scenario.elements[selectedKey].label} 글자 크기
                      </span>
                      <span className="font-mono font-bold tabular-nums text-[#0A0A0A]">
                        {layout.sizes[selectedKey]}px
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="글자 크기 1px 줄이기"
                        onClick={() => {
                          playClick();
                          setSize(selectedKey, layout.sizes[selectedKey] - 1);
                        }}
                        className="w-10 h-10 shrink-0 bg-white border border-neutral-300 flex items-center justify-center hover:border-[#0A0A0A] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <input
                        type="range"
                        min={8}
                        max={24}
                        step={1}
                        value={layout.sizes[selectedKey]}
                        onChange={(e) => setSize(selectedKey, Number(e.target.value))}
                        className="studio-slider flex-1"
                        aria-label={`${scenario.elements[selectedKey].label} 글자 크기`}
                      />
                      <button
                        type="button"
                        aria-label="글자 크기 1px 키우기"
                        onClick={() => {
                          playClick();
                          setSize(selectedKey, layout.sizes[selectedKey] + 1);
                        }}
                        className="w-10 h-10 shrink-0 bg-white border border-neutral-300 flex items-center justify-center hover:border-[#0A0A0A] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => moveOrder(selectedKey, -1)}
                        disabled={layout.order.indexOf(selectedKey) === 0}
                        className="h-10 px-3 bg-white border border-neutral-300 text-xs font-medium inline-flex items-center gap-1 hover:border-[#0A0A0A] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                        위로
                      </button>
                      <button
                        type="button"
                        onClick={() => moveOrder(selectedKey, 1)}
                        disabled={layout.order.indexOf(selectedKey) === layout.order.length - 1}
                        className="h-10 px-3 bg-white border border-neutral-300 text-xs font-medium inline-flex items-center gap-1 hover:border-[#0A0A0A] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                        아래로
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleEmphasis(selectedKey)}
                      className={`h-10 px-3.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        layout.emphasis[selectedKey]
                          ? 'bg-[#0A0A0A] text-[#CCFF00] border-[#0A0A0A]'
                          : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#0A0A0A]'
                      }`}
                    >
                      굵게 강조: {layout.emphasis[selectedKey] ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>
              </div>

              {/* 3. Global Spacing & Padding */}
              <div
                className={`lg:pt-4 lg:border-t lg:border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4 ${
                  mobileTab === 'spacing' ? 'grid' : 'hidden lg:grid'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-neutral-700">외곽 여백 (Padding)</span>
                    <span className="font-mono font-bold tabular-nums">{layout.padding}px</span>
                  </div>
                  <input
                    type="range"
                    min={6}
                    max={24}
                    step={1}
                    value={layout.padding}
                    onChange={(e) =>
                      setLayout((prev) => ({ ...prev, padding: Number(e.target.value) }))
                    }
                    className="studio-slider"
                    aria-label="배너 외곽 여백"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-neutral-700">요소 간 간격 (Gap)</span>
                    <span className="font-mono font-bold tabular-nums">{layout.gap}px</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={16}
                    step={1}
                    value={layout.gap}
                    onChange={(e) =>
                      setLayout((prev) => ({ ...prev, gap: Number(e.target.value) }))
                    }
                    className="studio-slider"
                    aria-label="요소 간 간격"
                  />
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-3 sm:pt-4 border-t border-neutral-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setLayout(getInitialBannerState());
                  }}
                  className="inline-flex items-center gap-1.5 h-11 px-3 text-xs font-medium text-neutral-600 hover:text-[#0A0A0A] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  초기 상태
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="h-12 px-6 sm:px-7 bg-[#0A0A0A] text-white font-semibold text-sm hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  레이아웃 제출하기
                </button>
              </div>
            </div>
          )}

          {/* Mobile rules reminder safely placed below controls */}
          {!result && (
            <div className="lg:hidden mt-3 bg-white border border-neutral-200 p-3.5 text-xs text-neutral-600 space-y-1">
              <p className="font-semibold text-[#0A0A0A]">채점 기준 요약</p>
              <p>· 5개 요소 잘림/겹침 없음 · 행사명(16px+)과 혜택이 날짜/장소보다 뚜렷한 위계 · 충분한 여백</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
