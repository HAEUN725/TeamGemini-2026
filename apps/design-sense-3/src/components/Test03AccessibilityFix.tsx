import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Check, X, Minus, Plus } from 'lucide-react';
import {
  AccessibilityCardPalette,
  AccessibilityScenario,
  evaluateAccessibilityFix,
} from '../data/test03Cards';
import { TestResult } from '../types/game';
import { HSL, clamp, hslToHex } from '../utils/color';
import { TestReviewCard } from './TestReviewCard';
import { playClick, playComplete, playTick } from '../utils/sound';

interface Test03Props {
  scenario: AccessibilityScenario;
  onComplete: (result: TestResult) => void;
}

type LayerKey = keyof AccessibilityCardPalette;

const LAYER_TABS: { key: LayerKey; label: string }[] = [
  { key: 'bg', label: '배경' },
  { key: 'heading', label: '제목' },
  { key: 'body', label: '본문' },
  { key: 'buttonBg', label: '버튼 배경' },
  { key: 'buttonText', label: '버튼 글자' },
];

const TIME_LIMIT_SEC = 30;

export function Test03AccessibilityFix({ scenario, onComplete }: Test03Props) {
  const [palette, setPalette] = useState<AccessibilityCardPalette>(() => ({
    bg: { ...scenario.initial.bg },
    heading: { ...scenario.initial.heading },
    body: { ...scenario.initial.body },
    buttonBg: { ...scenario.initial.buttonBg },
    buttonText: { ...scenario.initial.buttonText },
  }));
  const [activeLayer, setActiveLayer] = useState<LayerKey>('body');
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT_SEC);
  const [result, setResult] = useState<TestResult | null>(null);
  const submittedRef = useRef(false);

  const liveEval = useMemo(
    () => evaluateAccessibilityFix(scenario, palette),
    [scenario, palette]
  );

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const finalEval = evaluateAccessibilityFix(scenario, palette);
    playComplete(finalEval.score >= 16);

    const built: TestResult = {
      testId: 'test03',
      title: 'ACCESSIBILITY FIX',
      koreanTitle: '컬러 대비와 접근성 개선',
      skillName: '컬러 접근성 설계',
      score: finalEval.score,
      maxScore: 20,
      summary: `본문 ${finalEval.bodyContrast.toFixed(1)}:1, 제목 ${finalEval.headingContrast.toFixed(1)}:1, 무드 보존도 ${finalEval.moodFidelityPct}%를 기록했습니다.`,
      breakdown: finalEval.breakdown,
      variantId: scenario.id,
    };
    setResult(built);
  }, [palette, scenario]);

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

  const updateChannel = (channel: keyof HSL, value: number) => {
    const max = channel === 'h' ? 360 : 100;
    setPalette((prev) => ({
      ...prev,
      [activeLayer]: {
        ...prev[activeLayer],
        [channel]: clamp(value, 0, max),
      },
    }));
  };

  const activeColor = palette[activeLayer];
  const bgHex = hslToHex(palette.bg);
  const headingHex = hslToHex(palette.heading);
  const bodyHex = hslToHex(palette.body);
  const btnBgHex = hslToHex(palette.buttonBg);
  const btnTextHex = hslToHex(palette.buttonText);

  const origBgHex = hslToHex(scenario.initial.bg);
  const origBtnHex = hslToHex(scenario.initial.buttonBg);

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-10">
      {/* Compact Header */}
      <div className="flex items-end justify-between gap-3 pb-3 sm:pb-5 border-b border-neutral-200 mb-4 sm:mb-6">
        <div className="min-w-0">
          <p className="font-mono text-[11px] sm:text-xs text-[#1D4ED8] font-semibold">
            TEST 03 / 05 · ACCESSIBILITY FIX
          </p>
          <h1 className="font-display text-lg sm:text-3xl font-extrabold text-[#0A0A0A] mt-0.5 sm:mt-1 leading-snug">
            “예쁜데 안 읽히면 무슨 소용?”
          </h1>
        </div>
        <div
          className={`font-mono text-lg sm:text-xl font-extrabold tabular-nums whitespace-nowrap shrink-0 ${
            timeLeft <= 8 && !result ? 'text-red-600' : 'text-[#0A0A0A]'
          }`}
        >
          {result ? '완료' : `00:${String(timeLeft).padStart(2, '0')}`}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start">
        {/* Left: Compact Live UI Card Preview + Real-Time WCAG Telemetry */}
        <div className="lg:col-span-6 space-y-3 sm:space-y-4">
          <div className="bg-white border border-neutral-200 p-3 sm:p-6">
            <div className="flex items-center justify-between text-xs mb-2.5 sm:mb-4">
              <span className="font-mono text-[11px] text-neutral-500">LIVE UI CARD</span>
              <span className="text-neutral-600 truncate ml-2">
                무드: <strong className="text-[#0A0A0A]">{scenario.moodName}</strong>
              </span>
            </div>

            {/* Interactive Card Canvas (Compact on mobile so sliders sit directly beneath!) */}
            <div className="p-2.5 sm:p-6 bg-neutral-100 lab-grid-bg border border-neutral-200">
              <div
                style={{ backgroundColor: bgHex }}
                className="p-4 sm:p-7 rounded-lg shadow-sm transition-colors duration-75"
              >
                <p
                  style={{ color: bodyHex }}
                  className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-widest opacity-90 mb-1 sm:mb-2"
                >
                  {scenario.eyebrow}
                </p>
                <h2
                  onClick={() => !result && setActiveLayer('heading')}
                  style={{ color: headingHex }}
                  className="font-display text-lg sm:text-2xl font-extrabold tracking-tight leading-snug mb-1.5 sm:mb-3 cursor-pointer"
                >
                  {scenario.headingText}
                </h2>
                <p
                  onClick={() => !result && setActiveLayer('body')}
                  style={{ color: bodyHex }}
                  className="text-xs sm:text-sm leading-relaxed mb-3.5 sm:mb-6 cursor-pointer"
                >
                  {scenario.bodyText}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => !result && setActiveLayer('buttonBg')}
                    style={{ backgroundColor: btnBgHex, color: btnTextHex }}
                    className="h-9 sm:h-10 px-4 sm:px-5 rounded text-xs sm:text-[13px] font-semibold cursor-pointer transition-colors"
                  >
                    {scenario.ctaText}
                  </button>
                  <span
                    style={{ color: bodyHex }}
                    className="font-mono text-[10px] sm:text-[11px] opacity-80"
                  >
                    {scenario.metaText}
                  </span>
                </div>
              </div>
            </div>

            {/* Post-Submission WCAG 2.1 Contrast & Mood Verification (Hidden while editing so answers aren't spoiled!) */}
            {result ? (
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 mt-2.5 sm:mt-4">
                <div className="border border-neutral-200 p-2 sm:p-2.5">
                  <p className="text-[10px] sm:text-[11px] text-neutral-500 truncate">본문 4.5+</p>
                  <p className="font-mono text-xs sm:text-base font-extrabold tabular-nums text-[#0A0A0A] mt-0.5">
                    {liveEval.bodyContrast.toFixed(2)}:1
                  </p>
                  <p
                    className={`font-mono text-[9px] sm:text-[10px] font-bold mt-0.5 flex items-center gap-0.5 ${
                      liveEval.bodyContrast >= 4.5 ? 'text-[#1D4ED8]' : 'text-red-600'
                    }`}
                  >
                    {liveEval.bodyContrast >= 4.5 ? (
                      <>
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" /> PASS
                      </>
                    ) : (
                      <>
                        <X className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" /> FAIL
                      </>
                    )}
                  </p>
                </div>

                <div className="border border-neutral-200 p-2 sm:p-2.5">
                  <p className="text-[10px] sm:text-[11px] text-neutral-500 truncate">제목 3.0+</p>
                  <p className="font-mono text-xs sm:text-base font-extrabold tabular-nums text-[#0A0A0A] mt-0.5">
                    {liveEval.headingContrast.toFixed(2)}:1
                  </p>
                  <p
                    className={`font-mono text-[9px] sm:text-[10px] font-bold mt-0.5 flex items-center gap-0.5 ${
                      liveEval.headingContrast >= 3.0 ? 'text-[#1D4ED8]' : 'text-red-600'
                    }`}
                  >
                    {liveEval.headingContrast >= 3.0 ? (
                      <>
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" /> PASS
                      </>
                    ) : (
                      <>
                        <X className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" /> FAIL
                      </>
                    )}
                  </p>
                </div>

                <div className="border border-neutral-200 p-2 sm:p-2.5">
                  <p className="text-[10px] sm:text-[11px] text-neutral-500 truncate">버튼 4.5+</p>
                  <p className="font-mono text-xs sm:text-base font-extrabold tabular-nums text-[#0A0A0A] mt-0.5">
                    {liveEval.buttonContrast.toFixed(2)}:1
                  </p>
                  <p
                    className={`font-mono text-[9px] sm:text-[10px] font-bold mt-0.5 flex items-center gap-0.5 ${
                      liveEval.buttonContrast >= 4.5 ? 'text-[#1D4ED8]' : 'text-red-600'
                    }`}
                  >
                    {liveEval.buttonContrast >= 4.5 ? (
                      <>
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" /> PASS
                      </>
                    ) : (
                      <>
                        <X className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" /> FAIL
                      </>
                    )}
                  </p>
                </div>

                <div className="border border-neutral-200 p-2 sm:p-2.5">
                  <p className="text-[10px] sm:text-[11px] text-neutral-500 truncate">무드 보존</p>
                  <p className="font-mono text-xs sm:text-base font-extrabold tabular-nums text-[#0A0A0A] mt-0.5">
                    {liveEval.moodFidelityPct}%
                  </p>
                  <p
                    className={`font-mono text-[9px] sm:text-[10px] font-bold mt-0.5 ${
                      liveEval.moodFidelityPct >= 80
                        ? 'text-[#1D4ED8]'
                        : liveEval.moodFidelityPct >= 60
                          ? 'text-neutral-600'
                          : 'text-red-600'
                    }`}
                  >
                    {liveEval.moodFidelityPct >= 80
                      ? 'KEEP'
                      : liveEval.moodFidelityPct >= 60
                        ? 'SHIFT'
                        : 'LOST'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-2.5 sm:mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-neutral-500 pt-2.5 border-t border-neutral-100">
                <span>본문·버튼 AA(4.5:1) · 제목(3.0:1+)과 원본 무드를 눈으로 직접 판단하세요.</span>
                <span className="font-mono text-neutral-400">제출 후 수치 공개</span>
              </div>
            )}
          </div>

          {/* Original Mood Reference Strip (Desktop left) */}
          <div className="hidden lg:flex bg-white border border-neutral-200 p-4 items-center justify-between gap-4">
            <div className="text-xs">
              <p className="font-semibold text-[#0A0A0A]">무드 가이드</p>
              <p className="text-neutral-600 mt-0.5">{scenario.moodDescription}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className="w-7 h-7 border border-neutral-300 block"
                style={{ backgroundColor: origBgHex }}
                title={`원본 배경 ${origBgHex}`}
              />
              <span
                className="w-7 h-7 border border-neutral-300 block"
                style={{ backgroundColor: origBtnHex }}
                title={`원본 포인트 ${origBtnHex}`}
              />
            </div>
          </div>
        </div>

        {/* Right: Color Controls or Evaluation Review */}
        <div className="lg:col-span-6">
          {result ? (
            <TestReviewCard
              testNumber="03"
              score={result.score}
              headline="WCAG 컬러 대비 평가 완료"
              explanation="단순히 흰 배경+검정 글씨로 바꾸는 대신, 브랜드의 색상 가족(Hue)과 명도 극성을 유지하면서 명도(Lightness) 대비를 확보하는 것이 실무 접근성 디자인의 핵심입니다."
              breakdown={result.breakdown}
              nextLabel="TEST 04 — 16px 로고 생존으로 이동"
              onNext={() => onComplete(result)}
            />
          ) : (
            <div className="bg-white border border-neutral-200 p-4 sm:p-6 space-y-4 sm:space-y-5">
              {/* Layer Selector Tabs (5-column single row on mobile & desktop!) */}
              <div>
                <p className="font-mono text-[11px] sm:text-xs text-neutral-500 mb-2">
                  조절할 색상 영역 선택
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {LAYER_TABS.map((tab) => {
                    const active = activeLayer === tab.key;
                    const hex = hslToHex(palette[tab.key]);
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => {
                          playClick();
                          setActiveLayer(tab.key);
                        }}
                        className={`p-1.5 sm:p-2 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                            : 'bg-white text-[#0A0A0A] border-neutral-200 hover:border-[#0A0A0A]'
                        }`}
                      >
                        <span
                          className="w-full h-3 block border border-black/15 mb-1"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="text-[10px] sm:text-[11px] font-semibold block truncate text-center sm:text-left">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Layer Sliders */}
              <div className="bg-neutral-50 border border-neutral-200 p-3.5 sm:p-4 space-y-3">
                <div className="flex items-center justify-between pb-2.5 border-b border-neutral-200">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-5 h-5 border border-black/20 block shrink-0"
                      style={{ backgroundColor: hslToHex(activeColor) }}
                    />
                    <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                      {LAYER_TABS.find((t) => t.key === activeLayer)?.label} 조절
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold tabular-nums text-neutral-700">
                    {hslToHex(activeColor)}
                  </span>
                </div>

                {/* Lightness with -5/+5 quick-step buttons for effortless mobile WCAG tuning */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-0.5">
                    <span className="font-semibold text-[#0A0A0A]">명도 (Lightness)</span>
                    <span className="font-mono font-bold tabular-nums">{activeColor.l}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="명도 5% 낮추기"
                      onClick={() => {
                        playClick();
                        updateChannel('l', activeColor.l - 5);
                      }}
                      className="w-9 h-9 shrink-0 bg-white border border-neutral-300 flex items-center justify-center hover:border-[#0A0A0A] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={activeColor.l}
                      onChange={(e) => updateChannel('l', Number(e.target.value))}
                      className="studio-slider flex-1"
                      aria-label="명도 조절"
                    />
                    <button
                      type="button"
                      aria-label="명도 5% 높이기"
                      onClick={() => {
                        playClick();
                        updateChannel('l', activeColor.l + 5);
                      }}
                      className="w-9 h-9 shrink-0 bg-white border border-neutral-300 flex items-center justify-center hover:border-[#0A0A0A] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Saturation */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-0.5">
                    <span className="font-medium text-neutral-700">채도 (Saturation)</span>
                    <span className="font-mono font-bold tabular-nums">{activeColor.s}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={activeColor.s}
                    onChange={(e) => updateChannel('s', Number(e.target.value))}
                    className="studio-slider"
                    aria-label="채도 조절"
                  />
                </div>

                {/* Hue */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-0.5">
                    <span className="font-medium text-neutral-700">색상 (Hue)</span>
                    <span className="font-mono font-bold tabular-nums">{activeColor.h}°</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={activeColor.h}
                    onChange={(e) => updateChannel('h', Number(e.target.value))}
                    className="studio-slider"
                    aria-label="색상 환 조절"
                  />
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-3 border-t border-neutral-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setPalette({
                      bg: { ...scenario.initial.bg },
                      heading: { ...scenario.initial.heading },
                      body: { ...scenario.initial.body },
                      buttonBg: { ...scenario.initial.buttonBg },
                      buttonText: { ...scenario.initial.buttonText },
                    });
                  }}
                  className="inline-flex items-center gap-1.5 h-11 px-3 text-xs font-medium text-neutral-600 hover:text-[#0A0A0A] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  원본 복원
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="h-12 px-6 sm:px-7 bg-[#0A0A0A] text-white font-semibold text-sm hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  대비 수정 제출하기
                </button>
              </div>
            </div>
          )}

          {/* Mobile mood guide below controls */}
          {!result && (
            <div className="lg:hidden mt-3 bg-white border border-neutral-200 p-3.5 flex items-center justify-between gap-3">
              <p className="text-xs text-neutral-600">{scenario.moodDescription}</p>
              <div className="flex items-center gap-1 shrink-0">
                <span
                  className="w-6 h-6 border border-neutral-300 block"
                  style={{ backgroundColor: origBgHex }}
                />
                <span
                  className="w-6 h-6 border border-neutral-300 block"
                  style={{ backgroundColor: origBtnHex }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
