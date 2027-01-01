import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Check, Minus, Plus } from 'lucide-react';
import {
  DetailLevel,
  LogoConfigState,
  LogoEvaluation,
  LogoScenario,
  SymbolForm,
  evaluateLogoSurvival,
  getInitialLogoState,
} from '../data/test04Logos';
import { TestResult } from '../types/game';
import { LogoSvg } from './LogoSvg';
import { TestReviewCard } from './TestReviewCard';
import { playClick, playComplete, playTick } from '../utils/sound';

interface Test04Props {
  scenario: LogoScenario;
  onComplete: (result: TestResult) => void;
}

type MobileTab = 'simplify' | 'tuning';

const TIME_LIMIT_SEC = 35;

export function Test04LogoSurvival({ scenario, onComplete }: Test04Props) {
  const [config, setConfig] = useState<LogoConfigState>(() => getInitialLogoState());
  const [mobileTab, setMobileTab] = useState<MobileTab>('simplify');
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT_SEC);
  const [evaluation, setEvaluation] = useState<LogoEvaluation | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);
  const submittedRef = useRef(false);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const evalRes = evaluateLogoSurvival(scenario, config);
    setEvaluation(evalRes);
    playComplete(evalRes.score >= 16);

    const built: TestResult = {
      testId: 'test04',
      title: 'LOGO SURVIVAL',
      koreanTitle: '16px 로고 축소 생존력',
      skillName: '시각 단순화와 로고 축소',
      score: evalRes.score,
      maxScore: 20,
      summary: `16px 환산 선 두께 ${evalRes.effectiveStrokeAt16px}px, 요소 간격 ${evalRes.effectiveGapAt16px}px로 로고를 최적화했습니다.`,
      breakdown: evalRes.breakdown,
      variantId: scenario.id,
    };
    setResult(built);
  }, [config, scenario]);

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

  const effective16Stroke = ((config.strokeWidth * 16) / 128).toFixed(2);

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-10">
      {/* Compact Header */}
      <div className="flex items-end justify-between gap-3 pb-3 sm:pb-5 border-b border-neutral-200 mb-4 sm:mb-6">
        <div className="min-w-0">
          <p className="font-mono text-[11px] sm:text-xs text-[#1D4ED8] font-semibold truncate">
            TEST 04 / 05 · {scenario.brandName}
          </p>
          <h1 className="font-display text-lg sm:text-3xl font-extrabold text-[#0A0A0A] mt-0.5 sm:mt-1 leading-snug">
            “이 로고, 16px에서도 살아남을까?”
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
        {/* Left: Multi-Scale Real-Time Preview Lab (128 / 64 / 32 / 16px) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white border border-neutral-200 p-3 sm:p-6">
            <div className="flex items-center justify-between text-xs mb-2.5 sm:mb-4">
              <span className="font-mono text-[11px] text-neutral-500">128 · 64 · 32 · 16 PX</span>
              <span className="font-mono text-[11px] sm:text-xs text-neutral-600 tabular-nums">
                16px 선 두께 {effective16Stroke}px
              </span>
            </div>

            {/* Compact 4-Scale Row so mobile keeps all 4 live sizes visible above controls */}
            <div className="bg-neutral-50 lab-grid-bg border border-neutral-200 px-2 py-3 sm:p-6 flex items-end justify-around gap-2 sm:gap-6 overflow-x-auto">
              {[128, 64, 32, 16].map((sz) => (
                <div key={sz} className="flex flex-col items-center gap-1.5 sm:gap-3 shrink-0">
                  <div
                    className={`bg-white border border-neutral-200 flex items-center justify-center ${
                      sz === 16 ? 'p-2 sm:p-3 ring-2 ring-[#1D4ED8]' : 'p-1 sm:p-2'
                    }`}
                  >
                    <LogoSvg scenario={scenario} config={config} size={sz} />
                  </div>
                  <span
                    className={`font-mono text-[11px] sm:text-xs tabular-nums ${
                      sz === 16 ? 'font-bold text-[#1D4ED8]' : 'text-neutral-500'
                    }`}
                  >
                    {sz}px
                  </span>
                </div>
              ))}
            </div>

            {/* Real-World 16px Browser Favicon Tab Simulation (compact inline on mobile) */}
            <div className="mt-2.5 sm:mt-4 border border-neutral-200 bg-neutral-100 px-3 py-2 sm:p-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-neutral-500 whitespace-nowrap">
                16PX 탭
              </span>
              <div className="inline-flex items-center gap-2 bg-white border border-neutral-300 px-2.5 py-1 rounded-t min-w-0">
                <LogoSvg scenario={scenario} config={config} size={16} />
                <span className="text-[11px] sm:text-xs font-medium text-[#0A0A0A] truncate">
                  {scenario.brandName}
                </span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block bg-white border border-neutral-200 p-4 text-xs text-neutral-600">
            <p className="font-semibold text-[#0A0A0A] mb-1">브랜드 핵심 형태 브리프</p>
            <p>{scenario.identityBrief}</p>
            <p className="text-neutral-500 mt-1">
              ※ 지나치게 단순화해 브랜드 고유 실루엣을 지워버리면 감점됩니다.
            </p>
          </div>
        </div>

        {/* Right: Parametric SVG Controls or Review */}
        <div className="lg:col-span-6">
          {result && evaluation ? (
            <TestReviewCard
              testNumber="04"
              score={result.score}
              headline={`${scenario.brandName} 축소 생존 분석`}
              explanation="16px 환경에서는 얇은 장식과 미세 텍스트가 픽셀 노이즈로 변합니다. 브랜드 핵심 실루엣을 살리면서 선 두께와 내부 여백(Negative Space)을 광학 보정하는 것이 관건입니다."
              breakdown={result.breakdown}
              nextLabel="TEST 05 — UX 디버깅으로 이동"
              onNext={() => onComplete(result)}
            />
          ) : (
            <div className="bg-white border border-neutral-200 p-4 sm:p-6 space-y-4 sm:space-y-5">
              {/* Mobile 2-Tab Switcher so live 16px logos stay in view while tweaking */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-neutral-100 lg:hidden">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setMobileTab('simplify');
                  }}
                  className={`h-9 text-xs font-semibold transition-colors cursor-pointer ${
                    mobileTab === 'simplify'
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-neutral-600'
                  }`}
                >
                  1. 장식 제거 · 단순화
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setMobileTab('tuning');
                  }}
                  className={`h-9 text-xs font-semibold transition-colors cursor-pointer ${
                    mobileTab === 'tuning'
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-neutral-600'
                  }`}
                >
                  2. 형태 · 두께 · 간격
                </button>
              </div>

              {/* Group A: Ornaments & Detail Simplification */}
              <div className={mobileTab === 'simplify' ? 'space-y-4' : 'hidden lg:block lg:space-y-5'}>
                {/* 1. Ornament Removal Toggles */}
                <div>
                  <p className="font-mono text-xs text-neutral-500 mb-2">1. 장식 및 미세 요소 제거</p>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {[
                      { key: 'removeOuterOrnaments' as const, label: '외곽 장식' },
                      { key: 'removeMicroText' as const, label: '서브 텍스트' },
                      { key: 'removeInnerHatching' as const, label: '내부 미세선' },
                    ].map((item) => {
                      const checked = config[item.key];
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => {
                            playClick();
                            setConfig((prev) => ({ ...prev, [item.key]: !prev[item.key] }));
                          }}
                          className={`h-11 px-2.5 sm:px-3 text-xs font-semibold border transition-colors inline-flex items-center justify-between gap-1 cursor-pointer ${
                            checked
                              ? 'bg-[#0A0A0A] text-[#CCFF00] border-[#0A0A0A]'
                              : 'bg-white text-neutral-700 border-neutral-200 hover:border-[#0A0A0A]'
                          }`}
                        >
                          <span className="truncate">{item.label}</span>
                          {checked && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Detail Simplification Level */}
                <div className="pt-3 sm:pt-4 border-t border-neutral-200">
                  <p className="font-mono text-xs text-neutral-500 mb-2">2. 디테일 단순화 수준</p>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {(
                      [
                        { id: 'detailed', label: '원본 복잡', desc: '세부선 유지' },
                        { id: 'balanced', label: '균형 단순화', desc: '핵심 형태 보존' },
                        { id: 'extreme', label: '극단 단순화', desc: '기본 도형화' },
                      ] as { id: DetailLevel; label: string; desc: string }[]
                    ).map((opt) => {
                      const active = config.detailLevel === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            playClick();
                            setConfig((prev) => ({ ...prev, detailLevel: opt.id }));
                          }}
                          className={`p-2.5 text-left border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                              : 'bg-white text-[#0A0A0A] border-neutral-200 hover:border-[#0A0A0A]'
                          }`}
                        >
                          <p className="text-xs font-bold whitespace-nowrap">{opt.label}</p>
                          <p
                            className={`text-[10px] mt-0.5 truncate ${
                              active ? 'text-white/80' : 'text-neutral-500'
                            }`}
                          >
                            {opt.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Group B: Symbol Form + Stroke Weight & Gap Sliders */}
              <div className={mobileTab === 'tuning' ? 'space-y-4' : 'hidden lg:block lg:space-y-5'}>
                {/* 3. Symbol Form */}
                <div className="lg:pt-4 lg:border-t lg:border-neutral-200">
                  <p className="font-mono text-xs text-neutral-500 mb-2">3. 심볼 실루엣 형태</p>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {(
                      [
                        { id: 'framed', label: '원형 프레임' },
                        { id: 'standalone', label: '심볼 단독' },
                        { id: 'badge', label: '솔리드 배지' },
                      ] as { id: SymbolForm; label: string }[]
                    ).map((opt) => {
                      const active = config.symbolForm === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            playClick();
                            setConfig((prev) => ({ ...prev, symbolForm: opt.id }));
                          }}
                          className={`h-11 px-2 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                              : 'bg-white text-[#0A0A0A] border-neutral-200 hover:border-[#0A0A0A]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Stroke Weight & Element Gap Sliders with +/- Steppers */}
                <div className="pt-3 sm:pt-4 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-0.5">
                      <span className="font-semibold text-[#0A0A0A]">선 두께 (Stroke)</span>
                      <span className="font-mono font-bold tabular-nums">
                        {config.strokeWidth.toFixed(1)}px
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="선 두께 줄이기"
                        onClick={() => {
                          playClick();
                          setConfig((prev) => ({
                            ...prev,
                            strokeWidth: Math.max(1.5, Number((prev.strokeWidth - 0.5).toFixed(1))),
                          }));
                        }}
                        className="w-9 h-9 shrink-0 bg-neutral-50 border border-neutral-300 flex items-center justify-center hover:border-[#0A0A0A] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <input
                        type="range"
                        min={1.5}
                        max={11}
                        step={0.5}
                        value={config.strokeWidth}
                        onChange={(e) =>
                          setConfig((prev) => ({ ...prev, strokeWidth: Number(e.target.value) }))
                        }
                        className="studio-slider flex-1"
                        aria-label="로고 선 두께"
                      />
                      <button
                        type="button"
                        aria-label="선 두께 키우기"
                        onClick={() => {
                          playClick();
                          setConfig((prev) => ({
                            ...prev,
                            strokeWidth: Math.min(11, Number((prev.strokeWidth + 0.5).toFixed(1))),
                          }));
                        }}
                        className="w-9 h-9 shrink-0 bg-neutral-50 border border-neutral-300 flex items-center justify-center hover:border-[#0A0A0A] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs mb-0.5">
                      <span className="font-semibold text-[#0A0A0A]">요소 간격 (Spacing)</span>
                      <span className="font-mono font-bold tabular-nums">{config.elementGap}px</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="요소 간격 좁히기"
                        onClick={() => {
                          playClick();
                          setConfig((prev) => ({
                            ...prev,
                            elementGap: Math.max(1, prev.elementGap - 1),
                          }));
                        }}
                        className="w-9 h-9 shrink-0 bg-neutral-50 border border-neutral-300 flex items-center justify-center hover:border-[#0A0A0A] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <input
                        type="range"
                        min={1}
                        max={14}
                        step={1}
                        value={config.elementGap}
                        onChange={(e) =>
                          setConfig((prev) => ({ ...prev, elementGap: Number(e.target.value) }))
                        }
                        className="studio-slider flex-1"
                        aria-label="로고 요소 간격"
                      />
                      <button
                        type="button"
                        aria-label="요소 간격 넓히기"
                        onClick={() => {
                          playClick();
                          setConfig((prev) => ({
                            ...prev,
                            elementGap: Math.min(14, prev.elementGap + 1),
                          }));
                        }}
                        className="w-9 h-9 shrink-0 bg-neutral-50 border border-neutral-300 flex items-center justify-center hover:border-[#0A0A0A] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-3 sm:pt-4 border-t border-neutral-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setConfig(getInitialLogoState());
                  }}
                  className="inline-flex items-center gap-1.5 h-11 px-3 text-xs font-medium text-neutral-600 hover:text-[#0A0A0A] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  원본 초기화
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="h-12 px-6 sm:px-7 bg-[#0A0A0A] text-white font-semibold text-sm hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  로고 최적화 제출
                </button>
              </div>
            </div>
          )}

          {/* Mobile brief safely placed below controls */}
          {!result && (
            <div className="lg:hidden mt-3 bg-white border border-neutral-200 p-3.5 text-xs text-neutral-600">
              <p className="font-semibold text-[#0A0A0A] mb-0.5">핵심 형태 브리프</p>
              <p>{scenario.identityBrief}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
