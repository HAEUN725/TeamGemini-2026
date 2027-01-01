import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Layers,
  Minus,
  Plus,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  TestScoreRecord,
  VisualElementSpec,
  VisualMemoryProblem,
} from '../../types/game';
import { clamp } from '../../utils/colorMath';
import { scoreVisualMemory, VisualMemoryScoreResult } from '../../utils/scoring';
import { labSound } from '../../utils/sound';
import { PreTestCountdown } from '../PreTestCountdown';

interface Test05VisualMemoryProps {
  problem: VisualMemoryProblem;
  onTimerUpdate: (seconds: number | null, maxSeconds?: number | null, label?: string) => void;
  onComplete: (record: TestScoreRecord) => void;
}

type Phase = 'countdown' | 'observe' | 'input' | 'reveal';

const OBSERVE_SEC = 5.0;
const MIN_SIZE = 0.06;
const MAX_SIZE = 0.85;

function createNeutralStartingElements(
  elements: VisualElementSpec[]
): VisualElementSpec[] {
  const count = elements.length;
  return elements.map((el, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const colsInRow = row === 0 ? Math.min(3, count) : Math.max(1, count - 3);
    const x = (col + 0.5) / colsInRow;
    const y = row === 0 ? 0.72 : 0.88;

    // Neutralized starting dimensions preserving only rough aspect hint for pill/text
    let w = 0.22;
    let h = 0.16;
    if (el.kind === 'pill') {
      w = 0.24;
      h = 0.08;
    } else if (el.kind === 'text') {
      w = 0.26;
      h = 0.10;
    } else if (el.kind === 'circle') {
      w = 0.20;
      h = 0.16;
    }

    return {
      ...el,
      x: clamp(x, 0.16, 0.84),
      y,
      w,
      h,
    };
  });
}

function renderShapeGraphic(el: VisualElementSpec) {
  if (el.kind === 'rect') {
    return <div className="w-full h-full" style={{ backgroundColor: el.color }} />;
  }
  if (el.kind === 'circle') {
    return (
      <div
        className="w-full h-full rounded-full"
        style={{ backgroundColor: el.color }}
      />
    );
  }
  if (el.kind === 'pill') {
    return (
      <div
        className="w-full h-full rounded-full"
        style={{ backgroundColor: el.color }}
      />
    );
  }
  if (el.kind === 'triangle') {
    return (
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <polygon points="50,0 100,100 0,100" fill={el.color} />
      </svg>
    );
  }
  if (el.kind === 'text') {
    return (
      <svg
        viewBox="0 0 160 56"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block overflow-visible"
      >
        <text
          x="80"
          y="42"
          textAnchor="middle"
          fill={el.textColor || el.color}
          fontSize="44"
          fontWeight="800"
          fontFamily='"Plus Jakarta Sans", sans-serif'
          letterSpacing="-0.03em"
        >
          {el.text}
        </text>
      </svg>
    );
  }
  return null;
}

interface StaticVisualPosterProps {
  bgColor: string;
  elements: VisualElementSpec[];
  ghostTargets?: VisualElementSpec[];
}

function StaticVisualPoster({
  bgColor,
  elements,
  ghostTargets,
}: StaticVisualPosterProps) {
  return (
    <div
      className="relative w-full aspect-[4/5] border border-[#0A0A0B] overflow-hidden select-none"
      style={{ backgroundColor: bgColor }}
    >
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute"
          style={{
            left: `${(el.x - el.w / 2) * 100}%`,
            top: `${(el.y - el.h / 2) * 100}%`,
            width: `${el.w * 100}%`,
            height: `${el.h * 100}%`,
          }}
        >
          {renderShapeGraphic(el)}
        </div>
      ))}

      {ghostTargets &&
        ghostTargets.map((t) => (
          <div
            key={`ghost-${t.id}`}
            className="pointer-events-none absolute border-2 border-dashed border-[#1D4ED8] bg-[#1D4ED8]/10"
            style={{
              left: `${(t.x - t.w / 2) * 100}%`,
              top: `${(t.y - t.h / 2) * 100}%`,
              width: `${t.w * 100}%`,
              height: `${t.h * 100}%`,
            }}
          />
        ))}
    </div>
  );
}

export function Test05VisualMemory({
  problem,
  onTimerUpdate,
  onComplete,
}: Test05VisualMemoryProps) {
  const [phase, setPhase] = useState<Phase>('countdown');
  const [observeLeft, setObserveLeft] = useState(OBSERVE_SEC);
  const [userElements, setUserElements] = useState<VisualElementSpec[]>(() =>
    createNeutralStartingElements(problem.elements)
  );
  const [selectedId, setSelectedId] = useState<string>(problem.elements[0]?.id || '');
  const [mobileToolTab, setMobileToolTab] = useState<'size' | 'nudge'>('size');
  const [scoreResult, setScoreResult] = useState<VisualMemoryScoreResult | null>(null);
  const [showGhostOverlay, setShowGhostOverlay] = useState(true);

  const elementsRef = useRef(userElements);
  elementsRef.current = userElements;
  const submittedRef = useRef(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const interactionRef = useRef<{
    mode: 'move' | 'resize';
    id: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const res = scoreVisualMemory(problem.elements, elementsRef.current);
    setScoreResult(res);
    setPhase('reveal');
    onTimerUpdate(null);
    labSound.submit();
  }, [onTimerUpdate, problem.elements]);

  useEffect(() => {
    submittedRef.current = false;
    setPhase('countdown');
    setUserElements(createNeutralStartingElements(problem.elements));
    setSelectedId(problem.elements[0]?.id || '');
    setScoreResult(null);
    setShowGhostOverlay(true);
    onTimerUpdate(null);
  }, [problem, onTimerUpdate]);

  useEffect(() => {
    if (phase === 'observe') {
      const start = performance.now();
      setObserveLeft(OBSERVE_SEC);
      onTimerUpdate(OBSERVE_SEC, OBSERVE_SEC, '구성 관찰');

      const id = window.setInterval(() => {
        const elapsed = (performance.now() - start) / 1000;
        const left = Math.max(0, OBSERVE_SEC - elapsed);
        setObserveLeft(left);
        onTimerUpdate(left, OBSERVE_SEC, '구성 관찰');
        if (left <= 0) {
          window.clearInterval(id);
          labSound.tick(true);
          setPhase('input');
        }
      }, 50);

      return () => window.clearInterval(id);
    }

    if (phase === 'input') {
      onTimerUpdate(null);
      return undefined;
    }

    onTimerUpdate(null);
    return undefined;
  }, [phase, onTimerUpdate]);

  const updateSelected = useCallback(
    (updater: (el: VisualElementSpec) => VisualElementSpec) => {
      setUserElements((prev) =>
        prev.map((el) => (el.id === selectedId ? updater(el) : el))
      );
    },
    [selectedId]
  );

  // Keyboard shortcuts during input phase
  useEffect(() => {
    if (phase !== 'input') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        const idx = elementsRef.current.findIndex((x) => x.id === selectedId);
        const next = elementsRef.current[(idx + 1) % elementsRef.current.length];
        if (next) setSelectedId(next.id);
        return;
      }
      const step = e.shiftKey ? 0.03 : 0.01;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        updateSelected((el) => ({ ...el, x: clamp(el.x - step, 0.05, 0.95) }));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        updateSelected((el) => ({ ...el, x: clamp(el.x + step, 0.05, 0.95) }));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        updateSelected((el) => ({ ...el, y: clamp(el.y - step, 0.05, 0.95) }));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        updateSelected((el) => ({ ...el, y: clamp(el.y + step, 0.05, 0.95) }));
      } else if (e.key === '[') {
        e.preventDefault();
        updateSelected((el) => ({
          ...el,
          w: clamp(el.w - 0.02, MIN_SIZE, MAX_SIZE),
          h: clamp(el.h - 0.02, MIN_SIZE, MAX_SIZE),
        }));
      } else if (e.key === ']') {
        e.preventDefault();
        updateSelected((el) => ({
          ...el,
          w: clamp(el.w + 0.02, MIN_SIZE, MAX_SIZE),
          h: clamp(el.h + 0.02, MIN_SIZE, MAX_SIZE),
        }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, selectedId, updateSelected, handleSubmit]);

  const startPointerInteraction = (
    e: React.PointerEvent,
    mode: 'move' | 'resize',
    el: VisualElementSpec
  ) => {
    e.stopPropagation();
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setSelectedId(el.id);
    interactionRef.current = {
      mode,
      id: el.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: el.x,
      origY: el.y,
      origW: el.w,
      origH: el.h,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent) => {
    const active = interactionRef.current;
    const stage = stageRef.current;
    if (!active || !stage) return;

    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dx = (e.clientX - active.startClientX) / rect.width;
    const dy = (e.clientY - active.startClientY) / rect.height;

    setUserElements((prev) =>
      prev.map((item) => {
        if (item.id !== active.id) return item;
        if (active.mode === 'move') {
          return {
            ...item,
            x: clamp(active.origX + dx, 0.04, 0.96),
            y: clamp(active.origY + dy, 0.04, 0.96),
          };
        }
        // Resize from bottom-right corner keeping top-left anchored or centered symmetric
        const newW = clamp(active.origW + dx * 2, MIN_SIZE, MAX_SIZE);
        const newH = clamp(active.origH + dy * 2, MIN_SIZE, MAX_SIZE);
        return {
          ...item,
          w: newW,
          h: newH,
        };
      })
    );
  };

  const endPointerInteraction = () => {
    interactionRef.current = null;
  };

  if (phase === 'countdown') {
    return (
      <PreTestCountdown
        testNumber="05"
        testTitle="VISUAL MEMORY"
        subtitle="“5초 만에 본 디자인을 다시 만들어봐.”"
        instruction="도형과 텍스트로 구성된 포스터를 5초간 기억한 뒤, 시간 제한 없이 각 요소의 위치와 크기를 드래그·핸들·컨트롤로 복원하세요. 화면 크기와 무관하게 비율 기준으로 채점됩니다."
        onComplete={() => setPhase('observe')}
      />
    );
  }

  if (phase === 'observe') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-3xl mx-auto px-4 py-6 sm:py-8"
      >
        <div className="bg-white border border-[#0A0A0B] p-4 sm:p-8">
          <div className="flex items-center justify-between text-xs font-mono-tabular text-[#525660] mb-4">
            <span>OBSERVE COMPOSITION · {problem.elements.length} ELEMENTS</span>
            <span className="font-bold text-[#1D4ED8]">{observeLeft.toFixed(1)}s</span>
          </div>

          <div className="max-w-[270px] sm:max-w-[350px] mx-auto">
            <StaticVisualPoster
              bgColor={problem.bgColor}
              elements={problem.elements}
            />
          </div>

          <div className="mt-4 sm:mt-5 max-w-[270px] sm:max-w-[350px] mx-auto">
            <div className="w-full h-1.5 bg-[#E2E4E8]">
              <div
                className="h-full bg-[#1D4ED8] origin-left"
                style={{ transform: `scaleX(${observeLeft / OBSERVE_SEC})` }}
              />
            </div>
            <p className="text-center text-xs text-[#525660] mt-2.5">
              각 도형과 텍스트의 중심 위치와 가로·세로 크기 비율을 눈에 새기세요.
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (phase === 'reveal' && scoreResult) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl mx-auto px-4 py-6 sm:py-8"
      >
        <div className="bg-white border border-[#0A0A0B] p-5 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#E2E4E8]">
            <div>
              <span className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                TEST 05 RESULT · VISUAL MEMORY
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A0A0B] mt-0.5">
                원본 구성 vs 복원 결과 비교
              </h3>
            </div>
            <div className="font-mono-tabular">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0B]">
                {scoreResult.score}
              </span>
              <span className="text-lg font-semibold text-[#525660]"> / 20</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <div className="font-mono-tabular text-xs font-bold text-[#1D4ED8] mb-2">
                ORIGINAL COMPOSITION
              </div>
              <div className="max-w-[340px] mx-auto">
                <StaticVisualPoster
                  bgColor={problem.bgColor}
                  elements={problem.elements}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-tabular text-xs font-bold text-[#0A0A0B]">
                  YOUR RECONSTRUCTION
                </span>
                <button
                  type="button"
                  onClick={() => setShowGhostOverlay((v) => !v)}
                  className="inline-flex items-center gap-1 font-mono-tabular text-[11px] font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{showGhostOverlay ? '정답 가이드 숨기기' : '정답 가이드 겹쳐보기'}</span>
                </button>
              </div>
              <div className="max-w-[340px] mx-auto">
                <StaticVisualPoster
                  bgColor={problem.bgColor}
                  elements={userElements}
                  ghostTargets={showGhostOverlay ? problem.elements : undefined}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-[#E2E4E8] mb-6 font-mono-tabular">
            <div>
              <div className="text-[11px] text-[#717682]">위치 정확도 (POS)</div>
              <div className="text-lg font-bold text-[#0A0A0B]">
                {scoreResult.positionScore} / 12
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#717682]">크기 정확도 (SIZE)</div>
              <div className="text-lg font-bold text-[#0A0A0B]">
                {scoreResult.sizeScore} / 8
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#717682]">평균 위치 오차</div>
              <div className="text-sm font-bold text-[#0A0A0B] mt-1">
                ±{scoreResult.avgPositionErrorPct}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#717682]">평균 크기 오차</div>
              <div className="text-sm font-bold text-[#0A0A0B] mt-1">
                ±{scoreResult.avgSizeErrorPct}%
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onComplete({
                key: 'visualMemory',
                code: '05',
                label: 'VISUAL MEMORY',
                score: scoreResult.score,
                maxScore: 20,
                summary: `위치 ${scoreResult.positionScore}/12 · 크기 ${scoreResult.sizeScore}/8`,
              })
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-sm px-8 py-4 transition-colors cursor-pointer"
          >
            <span>최종 결과 리포트 보기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  }

  // INPUT PHASE
  const selectedEl =
    userElements.find((el) => el.id === selectedId) || userElements[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl mx-auto px-2.5 sm:px-4 py-2.5 sm:py-8"
    >
      <div className="bg-white border border-[#0A0A0B] p-3 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-4 mb-3 sm:mb-5 border-b border-[#E2E4E8]">
          <div>
            <span className="font-mono-tabular text-[11px] sm:text-xs font-semibold text-[#1D4ED8]">
              TEST 05 · VISUAL MEMORY
            </span>
            <h2 className="text-base sm:text-xl font-extrabold text-[#0A0A0B]">
              요소들을 드래그해 원래 위치와 크기로 배치하세요
            </h2>
          </div>
          <span className="text-xs text-[#525660] hidden sm:inline">
            드래그 이동 · 모서리 핸들/슬라이더 크기 조절 · 방향키 미세 이동
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-6 items-start">
          {/* Interactive Normalized 4:5 Canvas — compact on mobile so stage + controls fit together */}
          <div className="md:col-span-6">
            <div
              ref={stageRef}
              onPointerMove={handleStagePointerMove}
              onPointerUp={endPointerInteraction}
              onPointerCancel={endPointerInteraction}
              className="relative w-full max-w-[235px] sm:max-w-[300px] md:max-w-[360px] mx-auto aspect-[4/5] border border-[#0A0A0B] overflow-hidden select-none touch-none"
              style={{ backgroundColor: problem.bgColor }}
            >
              {/* Subtle reference crosshairs (quarter guides) */}
              <div className="pointer-events-none absolute inset-0 opacity-20">
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#717682]" />
                <div className="absolute top-1/2 left-0 right-0 h-px bg-[#717682]" />
              </div>

              {userElements.map((el) => {
                const isSelected = el.id === selectedId;
                return (
                  <div
                    key={el.id}
                    onPointerDown={(e) => startPointerInteraction(e, 'move', el)}
                    className={`absolute cursor-grab active:cursor-grabbing touch-none ${
                      isSelected
                        ? 'z-20 outline-2 outline-[#1D4ED8] outline-offset-2'
                        : 'z-10 hover:outline-1 hover:outline-dashed hover:outline-[#1D4ED8]/60'
                    }`}
                    style={{
                      left: `${(el.x - el.w / 2) * 100}%`,
                      top: `${(el.y - el.h / 2) * 100}%`,
                      width: `${el.w * 100}%`,
                      height: `${el.h * 100}%`,
                    }}
                  >
                    {renderShapeGraphic(el)}

                    {/* Larger 36px touch hitbox corner resize handle */}
                    {isSelected && (
                      <div
                        onPointerDown={(e) => startPointerInteraction(e, 'resize', el)}
                        title="드래그하여 크기 조절"
                        className="absolute -right-4 -bottom-4 w-9 h-9 flex items-center justify-center cursor-nwse-resize touch-none"
                      >
                        <span className="w-6 h-6 bg-[#1D4ED8] border-2 border-white shadow flex items-center justify-center">
                          <span className="w-1.5 h-1.5 bg-white block" />
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="text-center text-[11px] text-[#717682] mt-1.5 hidden sm:block">
              요소를 드래그해 배치하고, 파란 우하단 핸들 또는 우측 슬라이더로 크기를 맞추세요.
            </p>
          </div>

          {/* Element Selector & Precision Size/Position Controls */}
          <div className="md:col-span-6 space-y-3 md:space-y-5">
            <div>
              <div className="text-xs font-mono-tabular font-bold text-[#525660] mb-1.5 hidden md:block">
                요소 선택 ({userElements.length} ITEMS)
              </div>
              {/* Single horizontal scrollable row on mobile, 3-col grid on desktop */}
              <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-0.5 md:grid md:grid-cols-3 md:overflow-visible">
                {userElements.map((el) => {
                  const isActive = el.id === selectedId;
                  return (
                    <button
                      key={el.id}
                      type="button"
                      onClick={() => setSelectedId(el.id)}
                      className={`min-h-[42px] px-2.5 py-2 border text-left text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 md:shrink md:truncate ${
                        isActive
                          ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                          : 'bg-white text-[#0A0A0B] border-[#D8DCE2] hover:border-[#0A0A0B]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 shrink-0 border border-black/20"
                        style={{ backgroundColor: el.color }}
                      />
                      <span className="md:truncate">{el.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedEl && (
              <div className="border border-[#E2E4E8] bg-[#FAFAFB] p-3 sm:p-4 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular border-b border-[#E2E4E8] pb-2">
                  <span className="font-bold text-[#0A0A0B] truncate">
                    {selectedEl.label}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {/* Mobile switcher: Size vs Fine Move D-Pad */}
                    <div className="flex md:hidden border border-[#D8DCE2] bg-white">
                      <button
                        type="button"
                        onClick={() => setMobileToolTab('size')}
                        className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                          mobileToolTab === 'size'
                            ? 'bg-[#1D4ED8] text-white'
                            : 'text-[#525660]'
                        }`}
                      >
                        크기
                      </button>
                      <button
                        type="button"
                        onClick={() => setMobileToolTab('nudge')}
                        className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                          mobileToolTab === 'nudge'
                            ? 'bg-[#1D4ED8] text-white'
                            : 'text-[#525660]'
                        }`}
                      >
                        미세이동
                      </button>
                    </div>
                    <span className="text-[#525660] hidden sm:inline">
                      X {Math.round(selectedEl.x * 100)}% · Y {Math.round(selectedEl.y * 100)}%
                    </span>
                  </div>
                </div>

                {/* Size Controls (shown always on desktop, or when 'size' tab active on mobile) */}
                <div className={mobileToolTab === 'size' ? 'space-y-3 sm:space-y-4' : 'hidden md:block md:space-y-4'}>
                  {/* Width control */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono-tabular mb-0.5">
                      <span className="font-bold text-[#0A0A0B]">가로 (W)</span>
                      <span className="font-bold text-[#1D4ED8]">
                        {Math.round(selectedEl.w * 100)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="가로 축소"
                        onClick={() =>
                          updateSelected((el) => ({
                            ...el,
                            w: clamp(el.w - 0.02, MIN_SIZE, MAX_SIZE),
                          }))
                        }
                        className="w-11 h-11 shrink-0 flex items-center justify-center bg-white border border-[#D8DCE2] hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        type="range"
                        min={Math.round(MIN_SIZE * 100)}
                        max={Math.round(MAX_SIZE * 100)}
                        step={1}
                        value={Math.round(selectedEl.w * 100)}
                        onChange={(e) =>
                          updateSelected((el) => ({
                            ...el,
                            w: Number(e.target.value) / 100,
                          }))
                        }
                        className="lab-slider flex-1"
                      />
                      <button
                        type="button"
                        aria-label="가로 확대"
                        onClick={() =>
                          updateSelected((el) => ({
                            ...el,
                            w: clamp(el.w + 0.02, MIN_SIZE, MAX_SIZE),
                          }))
                        }
                        className="w-11 h-11 shrink-0 flex items-center justify-center bg-white border border-[#D8DCE2] hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Height control */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono-tabular mb-0.5">
                      <span className="font-bold text-[#0A0A0B]">세로 (H)</span>
                      <span className="font-bold text-[#1D4ED8]">
                        {Math.round(selectedEl.h * 100)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="세로 축소"
                        onClick={() =>
                          updateSelected((el) => ({
                            ...el,
                            h: clamp(el.h - 0.02, MIN_SIZE, MAX_SIZE),
                          }))
                        }
                        className="w-11 h-11 shrink-0 flex items-center justify-center bg-white border border-[#D8DCE2] hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        type="range"
                        min={Math.round(MIN_SIZE * 100)}
                        max={Math.round(MAX_SIZE * 100)}
                        step={1}
                        value={Math.round(selectedEl.h * 100)}
                        onChange={(e) =>
                          updateSelected((el) => ({
                            ...el,
                            h: Number(e.target.value) / 100,
                          }))
                        }
                        className="lab-slider flex-1"
                      />
                      <button
                        type="button"
                        aria-label="세로 확대"
                        onClick={() =>
                          updateSelected((el) => ({
                            ...el,
                            h: clamp(el.h + 0.02, MIN_SIZE, MAX_SIZE),
                          }))
                        }
                        className="w-11 h-11 shrink-0 flex items-center justify-center bg-white border border-[#D8DCE2] hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mobile Touch D-Pad for precision placement without finger blocking element */}
                <div className={mobileToolTab === 'nudge' ? 'block md:hidden' : 'hidden'}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="grid grid-cols-3 gap-1.5 w-36 mx-auto">
                      <div />
                      <button
                        type="button"
                        aria-label="위로 이동"
                        onClick={() =>
                          updateSelected((el) => ({ ...el, y: clamp(el.y - 0.02, 0.04, 0.96) }))
                        }
                        className="h-11 bg-white border border-[#0A0A0B] active:bg-[#1D4ED8] active:text-white flex items-center justify-center cursor-pointer"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <div />
                      <button
                        type="button"
                        aria-label="왼쪽으로 이동"
                        onClick={() =>
                          updateSelected((el) => ({ ...el, x: clamp(el.x - 0.02, 0.04, 0.96) }))
                        }
                        className="h-11 bg-white border border-[#0A0A0B] active:bg-[#1D4ED8] active:text-white flex items-center justify-center cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <div className="h-11 flex items-center justify-center font-mono-tabular text-[10px] text-[#717682]">
                        ±2%
                      </div>
                      <button
                        type="button"
                        aria-label="오른쪽으로 이동"
                        onClick={() =>
                          updateSelected((el) => ({ ...el, x: clamp(el.x + 0.02, 0.04, 0.96) }))
                        }
                        className="h-11 bg-white border border-[#0A0A0B] active:bg-[#1D4ED8] active:text-white flex items-center justify-center cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <div />
                      <button
                        type="button"
                        aria-label="아래로 이동"
                        onClick={() =>
                          updateSelected((el) => ({ ...el, y: clamp(el.y + 0.02, 0.04, 0.96) }))
                        }
                        className="h-11 bg-white border border-[#0A0A0B] active:bg-[#1D4ED8] active:text-white flex items-center justify-center cursor-pointer"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <div />
                    </div>
                    <div className="font-mono-tabular text-xs text-[#525660] space-y-1 pr-2">
                      <div>X: <strong className="text-[#0A0A0B]">{Math.round(selectedEl.x * 100)}%</strong></div>
                      <div>Y: <strong className="text-[#0A0A0B]">{Math.round(selectedEl.y * 100)}%</strong></div>
                      <div className="text-[10px] text-[#717682]">손가락에 가릴 때<br />정밀 보정용</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full min-h-[48px] bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-bold text-sm py-3.5 px-5 transition-all cursor-pointer"
            >
              구성 제출하기
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
