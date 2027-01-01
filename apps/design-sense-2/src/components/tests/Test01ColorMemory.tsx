import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { ColorItem, TestScoreRecord } from '../../types/game';
import {
  clamp,
  getContrastTextColor,
  HSV,
  hsvToHex,
  hsvToRgb,
} from '../../utils/colorMath';
import { ColorScoreResult, scoreColorMemory } from '../../utils/scoring';
import { labSound } from '../../utils/sound';
import { PreTestCountdown } from '../PreTestCountdown';

interface Test01ColorMemoryProps {
  problem: ColorItem;
  onTimerUpdate: (seconds: number | null, maxSeconds?: number | null, label?: string) => void;
  onComplete: (record: TestScoreRecord) => void;
}

type Phase = 'countdown' | 'observe' | 'wash' | 'input' | 'reveal';

const OBSERVE_SEC = 3.0;
const WASH_SEC = 1.0;

export function Test01ColorMemory({
  problem,
  onTimerUpdate,
  onComplete,
}: Test01ColorMemoryProps) {
  const [phase, setPhase] = useState<Phase>('countdown');
  const [observeLeft, setObserveLeft] = useState(OBSERVE_SEC);
  const [hsv, setHsv] = useState<HSV>({ h: 180, s: 0.5, v: 0.65 });
  const [scoreResult, setScoreResult] = useState<ColorScoreResult | null>(null);

  const hsvRef = useRef<HSV>(hsv);
  hsvRef.current = hsv;

  const submittedRef = useRef(false);
  const svBoxRef = useRef<HTMLDivElement | null>(null);
  const hueBarRef = useRef<HTMLDivElement | null>(null);
  const draggingSvRef = useRef(false);
  const draggingHueRef = useRef(false);

  const userHex = hsvToHex(hsv);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const finalHex = hsvToHex(hsvRef.current);
    const res = scoreColorMemory(problem.hex, finalHex);
    setScoreResult(res);
    setPhase('reveal');
    onTimerUpdate(null);
    labSound.submit();
  }, [onTimerUpdate, problem.hex]);

  // Reset when problem changes
  useEffect(() => {
    submittedRef.current = false;
    setPhase('countdown');
    setHsv({ h: 180, s: 0.5, v: 0.65 });
    setScoreResult(null);
    onTimerUpdate(null);
  }, [problem.id, onTimerUpdate]);

  // Observe 3s -> Wash 1s -> Input 20s timers
  useEffect(() => {
    if (phase === 'observe') {
      const start = performance.now();
      setObserveLeft(OBSERVE_SEC);
      onTimerUpdate(OBSERVE_SEC, OBSERVE_SEC, '관찰');

      const id = window.setInterval(() => {
        const elapsed = (performance.now() - start) / 1000;
        const left = Math.max(0, OBSERVE_SEC - elapsed);
        setObserveLeft(left);
        onTimerUpdate(left, OBSERVE_SEC, '관찰');
        if (left <= 0) {
          window.clearInterval(id);
          setPhase('wash');
        }
      }, 50);

      return () => window.clearInterval(id);
    }

    if (phase === 'wash') {
      onTimerUpdate(WASH_SEC, WASH_SEC, '잔상 제거');
      const id = window.setTimeout(() => {
        labSound.tick(true);
        setPhase('input');
      }, WASH_SEC * 1000);
      return () => window.clearTimeout(id);
    }

    if (phase === 'input') {
      onTimerUpdate(null);
      return undefined;
    }

    onTimerUpdate(null);
    return undefined;
  }, [phase, onTimerUpdate]);

  // Keyboard support during input phase (arrows for S/V, Q/E for Hue, Enter to submit)
  useEffect(() => {
    if (phase !== 'input') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
        return;
      }
      const step = e.shiftKey ? 0.05 : 0.02;
      const hStep = e.shiftKey ? 10 : 3;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setHsv((prev) => ({ ...prev, s: clamp(prev.s + step, 0, 1) }));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setHsv((prev) => ({ ...prev, s: clamp(prev.s - step, 0, 1) }));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHsv((prev) => ({ ...prev, v: clamp(prev.v + step, 0, 1) }));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHsv((prev) => ({ ...prev, v: clamp(prev.v - step, 0, 1) }));
      } else if (e.key === '[' || e.key === 'q' || e.key === 'Q') {
        e.preventDefault();
        setHsv((prev) => ({ ...prev, h: (prev.h - hStep + 360) % 360 }));
      } else if (e.key === ']' || e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        setHsv((prev) => ({ ...prev, h: (prev.h + hStep) % 360 }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handleSubmit]);

  const updateSvFromPointer = (clientX: number, clientY: number) => {
    const el = svBoxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const s = clamp((clientX - rect.left) / rect.width, 0, 1);
    const v = clamp(1 - (clientY - rect.top) / rect.height, 0, 1);
    setHsv((prev) => ({ ...prev, s, v }));
  };

  const updateHueFromPointer = (clientX: number) => {
    const el = hueBarRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    setHsv((prev) => ({ ...prev, h: Math.round(ratio * 359) }));
  };

  const handleSvPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingSvRef.current = true;
    updateSvFromPointer(e.clientX, e.clientY);
  };

  const handleSvPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingSvRef.current) return;
    updateSvFromPointer(e.clientX, e.clientY);
  };

  const handleSvPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingSvRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleHuePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingHueRef.current = true;
    updateHueFromPointer(e.clientX);
  };

  const handleHuePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingHueRef.current) return;
    updateHueFromPointer(e.clientX);
  };

  const handleHuePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingHueRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  if (phase === 'countdown') {
    return (
      <PreTestCountdown
        testNumber="01"
        testTitle="COLOR MEMORY"
        subtitle="“방금 본 색, 정확히 기억해?”"
        instruction="중앙에 표시되는 색상을 3초간 집중해서 기억하세요. 1초의 중립 회색 화면이 지나간 뒤, 시간 제한 없이 2D 색상 팔레트와 Hue 슬라이더로 기억한 색을 정밀하게 재현합니다."
        onComplete={() => setPhase('observe')}
      />
    );
  }

  if (phase === 'observe') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-3xl mx-auto px-4 py-8 sm:py-12"
      >
        <div className="bg-white border border-[#0A0A0B] p-6 sm:p-10">
          <div className="flex items-center justify-between text-xs font-mono-tabular text-[#525660] mb-5">
            <span>OBSERVE COLOR SAMPLE</span>
            <span className="font-bold text-[#1D4ED8]">
              {observeLeft.toFixed(1)}s
            </span>
          </div>

          <div
            className="w-full aspect-[4/3] sm:aspect-[16/10] border border-[#0A0A0B]/20 transition-none"
            style={{ backgroundColor: problem.hex }}
            aria-label="기억해야 할 색상 샘플"
          />

          <div className="mt-5 w-full h-1.5 bg-[#E2E4E8]">
            <div
              className="h-full bg-[#0A0A0B] origin-left"
              style={{ transform: `scaleX(${observeLeft / OBSERVE_SEC})` }}
            />
          </div>
          <p className="mt-3 text-center text-xs text-[#525660]">
            색상, 채도, 명도를 눈으로 정확히 기억하세요.
          </p>
        </div>
      </motion.div>
    );
  }

  if (phase === 'wash') {
    return (
      <div className="w-full min-h-[calc(100dvh-56px)] bg-[#808080] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="font-mono-tabular text-xs tracking-widest text-white/90 font-semibold">
            NEUTRAL GRAY RESET · 1.0S
          </p>
          <p className="text-sm text-white/80 mt-2">
            시각 잔상을 초기화하는 중입니다
          </p>
        </div>
      </div>
    );
  }

  if (phase === 'reveal' && scoreResult) {
    const targetText = getContrastTextColor(problem.hex);
    const userText = getContrastTextColor(userHex);

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl mx-auto px-4 py-8 sm:py-10"
      >
        <div className="bg-white border border-[#0A0A0B] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E4E8] pb-4 mb-6">
            <div>
              <span className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                TEST 01 RESULT · COLOR MEMORY
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A0A0B] mt-1">
                {scoreResult.verdict}
              </h3>
            </div>
            <div className="font-mono-tabular">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0B]">
                {scoreResult.score}
              </span>
              <span className="text-lg font-semibold text-[#525660]"> / 20</span>
            </div>
          </div>

          {/* Side-by-side color comparison */}
          <div className="grid grid-cols-2 border border-[#0A0A0B] mb-6">
            <div
              className="aspect-[4/3] p-4 sm:p-5 flex flex-col justify-between"
              style={{ backgroundColor: problem.hex, color: targetText }}
            >
              <span className="font-mono-tabular text-[11px] font-semibold tracking-wider opacity-85">
                ORIGINAL
              </span>
              <div>
                <div className="font-mono-tabular text-base sm:text-lg font-bold">
                  {problem.hex}
                </div>
                <div className="text-xs opacity-85 mt-0.5">{problem.name}</div>
              </div>
            </div>

            <div
              className="aspect-[4/3] p-4 sm:p-5 flex flex-col justify-between border-l border-[#0A0A0B]/20"
              style={{ backgroundColor: userHex, color: userText }}
            >
              <span className="font-mono-tabular text-[11px] font-semibold tracking-wider opacity-85">
                YOUR RECALL
              </span>
              <div>
                <div className="font-mono-tabular text-base sm:text-lg font-bold">
                  {userHex}
                </div>
                <div className="text-xs opacity-85 mt-0.5">재현 색상</div>
              </div>
            </div>
          </div>

          {/* Perceptual Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-[#E2E4E8] mb-5 font-mono-tabular">
            <div>
              <div className="text-[11px] text-[#717682]">CIEDE2000 (ΔE00)</div>
              <div className="text-lg font-bold text-[#0A0A0B]">
                {scoreResult.deltaE00.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#717682]">OKLab DISTANCE</div>
              <div className="text-lg font-bold text-[#0A0A0B]">
                {scoreResult.deltaOklab.toFixed(4)}
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-[11px] text-[#717682]">SCORE BASIS</div>
              <div className="text-xs font-medium text-[#525660] mt-1">
                ΔE00 ≤ 1.5 만점 기준
              </div>
            </div>
          </div>

          <p className="text-xs text-[#717682] leading-relaxed mb-6">
            디스플레이 색역·밝기 및 주변 조명 환경에 따라 색상이 다르게 인지될 수 있으며,
            본 결과는 절대적인 색채 능력 진단이 아닌 게임 측정치입니다.
          </p>

          <button
            type="button"
            onClick={() =>
              onComplete({
                key: 'colorMemory',
                code: '01',
                label: 'COLOR MEMORY',
                score: scoreResult.score,
                maxScore: 20,
                summary: `ΔE00 ${scoreResult.deltaE00.toFixed(1)} · ${problem.name}`,
              })
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-sm px-7 py-3.5 transition-colors cursor-pointer"
          >
            <span>다음 테스트로 (TEST 02)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  }

  // INPUT PHASE
  const pureHueHex = hsvToHex({ h: hsv.h, s: 1, v: 1 });
  const rgb = hsvToRgb(hsv);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto px-2.5 sm:px-4 py-3 sm:py-8"
    >
      <div className="bg-white border border-[#0A0A0B] p-3.5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4 mb-3.5 sm:mb-5 border-b border-[#E2E4E8]">
          <div>
            <span className="font-mono-tabular text-[11px] sm:text-xs font-semibold text-[#1D4ED8]">
              TEST 01 · COLOR MEMORY
            </span>
            <h2 className="text-base sm:text-xl font-extrabold text-[#0A0A0B]">
              기억하는 색상을 재현하세요
            </h2>
          </div>
          <span className="text-xs text-[#525660] hidden sm:inline">
            드래그 또는 방향키 · [ / ] Hue 조절 · Enter 제출
          </span>
        </div>

        {/* Mobile-only compact live preview bar ABOVE picker so thumb never covers selected color */}
        <div className="md:hidden flex items-center gap-3 mb-3.5 p-2 border border-[#0A0A0B] bg-[#FAFAFB]">
          <div
            className="w-16 h-12 shrink-0 border border-[#0A0A0B]/30"
            style={{ backgroundColor: userHex }}
          />
          <div className="flex-1 grid grid-cols-3 gap-1 font-mono-tabular text-xs">
            <div>
              <span className="text-[#717682] block text-[10px]">HUE</span>
              <strong>{Math.round(hsv.h)}°</strong>
            </div>
            <div>
              <span className="text-[#717682] block text-[10px]">SAT</span>
              <strong>{Math.round(hsv.s * 100)}%</strong>
            </div>
            <div>
              <span className="text-[#717682] block text-[10px]">VAL</span>
              <strong>{Math.round(hsv.v * 100)}%</strong>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start">
          {/* 2D Saturation-Value Plane + Hue Slider */}
          <div className="md:col-span-8 space-y-3.5 sm:space-y-4">
            <div
              ref={svBoxRef}
              onPointerDown={handleSvPointerDown}
              onPointerMove={handleSvPointerMove}
              onPointerUp={handleSvPointerUp}
              onPointerCancel={handleSvPointerUp}
              className="relative w-full aspect-[16/11] sm:aspect-[16/10] border border-[#0A0A0B] cursor-crosshair select-none touch-none overflow-hidden"
              style={{
                backgroundColor: pureHueHex,
                backgroundImage:
                  'linear-gradient(to top, #000000, rgba(0,0,0,0)), linear-gradient(to right, #FFFFFF, rgba(255,255,255,0))',
              }}
              role="application"
              aria-label="2D 채도 및 명도 선택 영역"
            >
              {/* Larger visible reticle for finger clarity */}
              <div
                className="pointer-events-none absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_2px_#0A0A0B]"
                style={{
                  left: `${hsv.s * 100}%`,
                  top: `${(1 - hsv.v) * 100}%`,
                }}
              />
            </div>

            {/* Hue Slider Bar — 44px touch height */}
            <div>
              <div className="flex items-center justify-between text-xs font-mono-tabular text-[#525660] mb-1.5">
                <span>HUE SPECTRUM</span>
                <span className="font-bold text-[#0A0A0B]">{Math.round(hsv.h)}°</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setHsv((p) => ({ ...p, h: (Math.round(p.h) - 2 + 360) % 360 }))
                  }
                  aria-label="Hue 감소"
                  className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#D8DCE2] bg-white hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div
                  ref={hueBarRef}
                  onPointerDown={handleHuePointerDown}
                  onPointerMove={handleHuePointerMove}
                  onPointerUp={handleHuePointerUp}
                  onPointerCancel={handleHuePointerUp}
                  className="relative flex-1 h-11 border border-[#0A0A0B] cursor-ew-resize select-none touch-none"
                  style={{
                    background:
                      'linear-gradient(to right, #FF0000 0%, #FFFF00 17%, #00FF00 33%, #00FFFF 50%, #0000FF 67%, #FF00FF 83%, #FF0000 100%)',
                  }}
                >
                  <div
                    className="pointer-events-none absolute top-[-3px] bottom-[-3px] w-4 -translate-x-1/2 bg-white border-2 border-[#0A0A0B]"
                    style={{ left: `${(hsv.h / 359) * 100}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setHsv((p) => ({ ...p, h: (Math.round(p.h) + 2) % 360 }))
                  }
                  aria-label="Hue 증가"
                  className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#D8DCE2] bg-white hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Live Preview (Desktop) & Submit */}
          <div className="md:col-span-4 flex flex-col justify-between space-y-4">
            <div className="hidden md:block">
              <div className="text-xs font-mono-tabular text-[#525660] mb-1.5">
                CURRENT SELECTION
              </div>
              <div
                className="w-full h-40 border border-[#0A0A0B]"
                style={{ backgroundColor: userHex }}
              />

              <div className="grid grid-cols-3 gap-2 mt-3 font-mono-tabular text-xs border border-[#E2E4E8] p-2.5 bg-[#F9FAFB]">
                <div>
                  <span className="text-[#717682] block text-[10px]">HUE</span>
                  <strong>{Math.round(hsv.h)}°</strong>
                </div>
                <div>
                  <span className="text-[#717682] block text-[10px]">SAT</span>
                  <strong>{Math.round(hsv.s * 100)}%</strong>
                </div>
                <div>
                  <span className="text-[#717682] block text-[10px]">VAL</span>
                  <strong>{Math.round(hsv.v * 100)}%</strong>
                </div>
              </div>
              <div className="mt-1.5 font-mono-tabular text-[11px] text-[#717682]">
                RGB ({rgb.r}, {rgb.g}, {rgb.b})
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full min-h-[48px] bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-bold text-sm py-3.5 px-5 transition-all cursor-pointer"
            >
              색상 제출하기
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
