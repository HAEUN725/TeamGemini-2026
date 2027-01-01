import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { GridParams, GridPosterElement, GridProblem, TestScoreRecord } from '../../types/game';
import { clamp } from '../../utils/colorMath';
import { GridScoreResult, scoreGridDetective } from '../../utils/scoring';
import { labSound } from '../../utils/sound';
import { PreTestCountdown } from '../PreTestCountdown';

interface Test03GridDetectiveProps {
  problem: GridProblem;
  onTimerUpdate: (seconds: number | null, maxSeconds?: number | null, label?: string) => void;
  onComplete: (record: TestScoreRecord) => void;
}

type Phase = 'countdown' | 'observe' | 'input' | 'reveal';

const OBSERVE_SEC = 7.0;
const SVG_W = 400;
const SVG_H = 540;

const INITIAL_USER_GRID: GridParams = {
  columns: 4,
  marginPct: 10,
  gutterPct: 3.5,
  baselinePct: 50,
};

function computeColumnGeometry(grid: GridParams) {
  const marginX = (grid.marginPct / 100) * SVG_W;
  const gutterW = (grid.gutterPct / 100) * SVG_W;
  const usableW = SVG_W - marginX * 2;
  const totalGutter = gutterW * (grid.columns - 1);
  const colW = Math.max(4, (usableW - totalGutter) / grid.columns);
  const baselineY = (grid.baselinePct / 100) * SVG_H;

  const cols = Array.from({ length: grid.columns }, (_, i) => ({
    x: marginX + i * (colW + gutterW),
    w: colW,
  }));

  return { marginX, gutterW, colW, baselineY, cols };
}

function getSpanRect(grid: GridParams, colStart: number, colSpan: number) {
  const { cols, gutterW } = computeColumnGeometry(grid);
  const safeStart = clamp(colStart, 0, cols.length - 1);
  const safeEnd = clamp(safeStart + colSpan - 1, safeStart, cols.length - 1);
  const x = cols[safeStart].x;
  const endCol = cols[safeEnd];
  const w = endCol.x + endCol.w - x;
  return { x, w, gutterW };
}

function getElementY(el: GridPosterElement, baselineY: number): number {
  const off = (el.yOffsetPct / 100) * SVG_H;
  switch (el.yAnchor) {
    case 'top':
      return off;
    case 'above-baseline':
      return baselineY + off;
    case 'at-baseline':
      return baselineY + off;
    case 'below-baseline':
      return baselineY + off;
    case 'bottom':
      return SVG_H + off;
  }
}

function renderPosterElements(problem: GridProblem) {
  const { baselineY } = computeColumnGeometry(problem.grid);

  return problem.elements.map((el, idx) => {
    const { x, w } = getSpanRect(problem.grid, el.colStart, el.colSpan);
    const y = getElementY(el, baselineY);

    if (el.type === 'block') {
      const h = ((el.heightPct || 20) / 100) * SVG_H;
      return (
        <rect
          key={idx}
          x={x}
          y={y}
          width={w}
          height={h}
          fill={el.fill || problem.accentColor}
        />
      );
    }

    if (el.type === 'circle') {
      const r = w / 2;
      return (
        <circle
          key={idx}
          cx={x + r}
          cy={y + r}
          r={r}
          fill={el.fill || problem.accentColor}
        />
      );
    }

    if (el.type === 'rule') {
      return (
        <line
          key={idx}
          x1={x}
          y1={y}
          x2={x + w}
          y2={y}
          stroke={problem.inkColor}
          strokeWidth={2}
        />
      );
    }

    if (el.type === 'tag') {
      const anchor = el.align === 'right' ? 'end' : 'start';
      const tx = el.align === 'right' ? x + w : x;
      return (
        <text
          key={idx}
          x={tx}
          y={y}
          textAnchor={anchor}
          fill={problem.inkColor}
          fontSize={10}
          fontWeight={600}
          fontFamily='"IBM Plex Mono", monospace'
          letterSpacing="0.06em"
        >
          {el.text}
        </text>
      );
    }

    if (el.type === 'headline' && el.text) {
      const lines = el.text.split('\n');
      const fs = el.fontSize || 28;
      return (
        <text
          key={idx}
          x={x}
          y={y + fs * 0.9}
          fill={el.textColor || problem.inkColor}
          fontSize={fs}
          fontWeight={el.fontWeight || 800}
          fontFamily='"Plus Jakarta Sans", sans-serif'
          letterSpacing="-0.03em"
        >
          {lines.map((line, li) => (
            <tspan key={li} x={x} dy={li === 0 ? 0 : fs * 1.06}>
              {line}
            </tspan>
          ))}
        </text>
      );
    }

    if (el.type === 'body' && el.lines) {
      return (
        <text
          key={idx}
          x={x}
          y={y + 10}
          fill={problem.inkColor}
          fontSize={8.5}
          fontWeight={500}
          fontFamily='"IBM Plex Mono", monospace'
          opacity={0.85}
        >
          {el.lines.map((line, li) => (
            <tspan key={li} x={x} dy={li === 0 ? 0 : 12.5}>
              {line}
            </tspan>
          ))}
        </text>
      );
    }

    return null;
  });
}

function renderGridOverlay(
  grid: GridParams,
  color: string,
  dashed: boolean,
  fillOpacity: number
) {
  const { cols, baselineY } = computeColumnGeometry(grid);
  const dash = dashed ? '5 4' : undefined;

  return (
    <g pointerEvents="none">
      {cols.map((col, idx) => (
        <g key={idx}>
          <rect
            x={col.x}
            y={0}
            width={col.w}
            height={SVG_H}
            fill={color}
            fillOpacity={fillOpacity}
          />
          <line
            x1={col.x}
            y1={0}
            x2={col.x}
            y2={SVG_H}
            stroke={color}
            strokeWidth={dashed ? 1.25 : 1.2}
            strokeDasharray={dash}
          />
          <line
            x1={col.x + col.w}
            y1={0}
            x2={col.x + col.w}
            y2={SVG_H}
            stroke={color}
            strokeWidth={dashed ? 1.25 : 1.2}
            strokeDasharray={dash}
          />
        </g>
      ))}

      {/* Baseline guide */}
      <line
        x1={0}
        y1={baselineY}
        x2={SVG_W}
        y2={baselineY}
        stroke={color}
        strokeWidth={2}
        strokeDasharray={dash}
      />
    </g>
  );
}

export function Test03GridDetective({
  problem,
  onTimerUpdate,
  onComplete,
}: Test03GridDetectiveProps) {
  const [phase, setPhase] = useState<Phase>('countdown');
  const [observeLeft, setObserveLeft] = useState(OBSERVE_SEC);
  const [userGrid, setUserGrid] = useState<GridParams>(INITIAL_USER_GRID);
  const [mobileTab, setMobileTab] = useState<'columns' | 'margin' | 'gutter' | 'baseline'>('columns');
  const [scoreResult, setScoreResult] = useState<GridScoreResult | null>(null);

  const userGridRef = useRef(userGrid);
  userGridRef.current = userGrid;
  const submittedRef = useRef(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingBaselineRef = useRef(false);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const res = scoreGridDetective(problem.grid, userGridRef.current);
    setScoreResult(res);
    setPhase('reveal');
    onTimerUpdate(null);
    labSound.submit();
  }, [onTimerUpdate, problem.grid]);

  useEffect(() => {
    submittedRef.current = false;
    setPhase('countdown');
    setUserGrid(INITIAL_USER_GRID);
    setScoreResult(null);
    onTimerUpdate(null);
  }, [problem.id, onTimerUpdate]);

  useEffect(() => {
    if (phase === 'observe') {
      const start = performance.now();
      setObserveLeft(OBSERVE_SEC);
      onTimerUpdate(OBSERVE_SEC, OBSERVE_SEC, '포스터 관찰');

      const id = window.setInterval(() => {
        const elapsed = (performance.now() - start) / 1000;
        const left = Math.max(0, OBSERVE_SEC - elapsed);
        setObserveLeft(left);
        onTimerUpdate(left, OBSERVE_SEC, '포스터 관찰');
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

  // Keyboard shortcuts during input phase
  useEffect(() => {
    if (phase !== 'input') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '2' && e.key <= '8') {
        setUserGrid((prev) => ({ ...prev, columns: Number(e.key) }));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setUserGrid((prev) => ({
          ...prev,
          baselinePct: clamp(prev.baselinePct - 1, 15, 85),
        }));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setUserGrid((prev) => ({
          ...prev,
          baselinePct: clamp(prev.baselinePct + 1, 15, 85),
        }));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handleSubmit]);

  const updateBaselineFromPointer = (clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const pct = clamp(((clientY - rect.top) / rect.height) * 100, 15, 85);
    setUserGrid((prev) => ({ ...prev, baselinePct: Math.round(pct) }));
  };

  if (phase === 'countdown') {
    return (
      <PreTestCountdown
        testNumber="03"
        testTitle="GRID DETECTIVE"
        subtitle="“이 포스터의 숨겨진 그리드를 찾아라.”"
        instruction="편집 포스터를 7초간 관찰한 뒤, 시간 제한 없이 빈 캔버스에 포스터의 컬럼 수(2~8), 바깥 여백, 컬럼 간격, 기준선 위치를 정확히 재구성하세요."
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
            <span>ANALYZE POSTER STRUCTURE · COLUMNS / MARGIN / GUTTER / BASELINE</span>
            <span className="font-bold text-[#1D4ED8]">{observeLeft.toFixed(1)}s</span>
          </div>

          <div className="max-w-[270px] sm:max-w-[360px] mx-auto border border-[#0A0A0B] shadow-sm">
            <svg
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              className="w-full h-auto block"
              role="img"
              aria-label={problem.title}
            >
              <rect x={0} y={0} width={SVG_W} height={SVG_H} fill={problem.bgColor} />
              {renderPosterElements(problem)}
            </svg>
          </div>

          <div className="mt-4 sm:mt-5 max-w-[270px] sm:max-w-[360px] mx-auto">
            <div className="w-full h-1.5 bg-[#E2E4E8]">
              <div
                className="h-full bg-[#1D4ED8] origin-left"
                style={{ transform: `scaleX(${observeLeft / OBSERVE_SEC})` }}
              />
            </div>
            <p className="text-center text-xs text-[#525660] mt-2.5">
              블록의 개수, 좌우 여백 폭, 기둥 사이 간격, 가로 기준선 높이를 파악하세요.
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
        className="w-full max-w-4xl mx-auto px-4 py-6 sm:py-8"
      >
        <div className="bg-white border border-[#0A0A0B] p-5 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#E2E4E8]">
            <div>
              <span className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                TEST 03 RESULT · GRID DETECTIVE
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A0A0B] mt-0.5">
                원본 포스터 위 그리드 정밀 대조
              </h3>
            </div>
            <div className="font-mono-tabular">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0B]">
                {scoreResult.score}
              </span>
              <span className="text-lg font-semibold text-[#525660]"> / 20</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Poster + Overlaid Grids */}
            <div className="md:col-span-6">
              <div className="max-w-[340px] mx-auto border border-[#0A0A0B]">
                <svg
                  viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                  className="w-full h-auto block"
                >
                  <rect x={0} y={0} width={SVG_W} height={SVG_H} fill={problem.bgColor} />
                  {renderPosterElements(problem)}
                  {renderGridOverlay(problem.grid, '#1D4ED8', false, 0.14)}
                  {renderGridOverlay(userGrid, '#EA580C', true, 0.05)}
                </svg>
              </div>

              <div className="flex items-center justify-center gap-6 mt-3 text-xs font-mono-tabular">
                <span className="inline-flex items-center gap-1.5 text-[#1D4ED8] font-semibold">
                  <span className="w-4 h-0.5 bg-[#1D4ED8] inline-block" /> 정답 그리드
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#EA580C] font-semibold">
                  <span className="w-4 h-0.5 border-t-2 border-dashed border-[#EA580C] inline-block" /> 내 그리드
                </span>
              </div>
            </div>

            {/* Independent Breakdown */}
            <div className="md:col-span-6 flex flex-col justify-between space-y-5">
              <div className="divide-y divide-[#E2E4E8] border-y border-[#E2E4E8] font-mono-tabular text-xs sm:text-sm">
                <div className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-[#0A0A0B]">컬럼 수 (Columns)</div>
                    <div className="text-xs text-[#525660]">
                      정답 {problem.grid.columns}열 · 내 답 {userGrid.columns}열
                    </div>
                  </div>
                  <strong className="text-[#0A0A0B]">{scoreResult.columnScore} / 7</strong>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-[#0A0A0B]">바깥 여백 (Margin)</div>
                    <div className="text-xs text-[#525660]">
                      정답 {problem.grid.marginPct}% · 내 답 {userGrid.marginPct}%
                    </div>
                  </div>
                  <strong className="text-[#0A0A0B]">{scoreResult.marginScore} / 4.5</strong>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-[#0A0A0B]">컬럼 간격 (Gutter)</div>
                    <div className="text-xs text-[#525660]">
                      정답 {problem.grid.gutterPct}% · 내 답 {userGrid.gutterPct}%
                    </div>
                  </div>
                  <strong className="text-[#0A0A0B]">{scoreResult.gutterScore} / 4</strong>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-[#0A0A0B]">기준선 위치 (Baseline)</div>
                    <div className="text-xs text-[#525660]">
                      정답 {problem.grid.baselinePct}% · 내 답 {userGrid.baselinePct}%
                    </div>
                  </div>
                  <strong className="text-[#0A0A0B]">{scoreResult.baselineScore} / 4.5</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onComplete({
                    key: 'gridDetective',
                    code: '03',
                    label: 'GRID DETECTIVE',
                    score: scoreResult.score,
                    maxScore: 20,
                    summary: `${userGrid.columns}열(정답 ${problem.grid.columns}열) · 기준선 ${userGrid.baselinePct}%`,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-sm px-6 py-4 transition-colors cursor-pointer"
              >
                <span>다음 테스트로 (TEST 04)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // INPUT PHASE
  const { baselineY } = computeColumnGeometry(userGrid);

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
              TEST 03 · GRID DETECTIVE
            </span>
            <h2 className="text-base sm:text-xl font-extrabold text-[#0A0A0B]">
              기억한 포스터의 그리드를 복원하세요
            </h2>
          </div>
          <span className="text-xs text-[#525660] hidden sm:inline">
            숫자 2~8 컬럼 선택 · 캔버스 기준선 드래그 가능 · Enter 제출
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-6 items-start">
          {/* Interactive Empty Precision Canvas — compact on mobile so canvas + active control fit on 1 screen */}
          <div className="md:col-span-6">
            <div className="max-w-[215px] sm:max-w-[270px] md:max-w-[340px] mx-auto border border-[#0A0A0B] bg-[#FAFAFB] relative">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                className="w-full h-auto block select-none touch-none"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  draggingBaselineRef.current = true;
                  updateBaselineFromPointer(e.clientY);
                }}
                onPointerMove={(e) => {
                  if (!draggingBaselineRef.current) return;
                  updateBaselineFromPointer(e.clientY);
                }}
                onPointerUp={(e) => {
                  draggingBaselineRef.current = false;
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                }}
              >
                <rect x={0} y={0} width={SVG_W} height={SVG_H} fill="#FFFFFF" />

                {/* Subtle top & left ruler ticks */}
                {Array.from({ length: 21 }, (_, i) => (
                  <line
                    key={`tx-${i}`}
                    x1={(SVG_W / 20) * i}
                    y1={0}
                    x2={(SVG_W / 20) * i}
                    y2={i % 5 === 0 ? 10 : 5}
                    stroke="#9CA3AF"
                    strokeWidth={1}
                  />
                ))}
                {Array.from({ length: 21 }, (_, i) => (
                  <line
                    key={`ty-${i}`}
                    x1={0}
                    y1={(SVG_H / 20) * i}
                    x2={i % 5 === 0 ? 10 : 5}
                    y2={(SVG_H / 20) * i}
                    stroke="#9CA3AF"
                    strokeWidth={1}
                  />
                ))}

                {renderGridOverlay(userGrid, '#1D4ED8', false, 0.12)}

                {/* Draggable baseline tag */}
                <g className="cursor-ns-resize">
                  <rect
                    x={SVG_W - 102}
                    y={baselineY - 14}
                    width={94}
                    height={28}
                    fill="#1D4ED8"
                  />
                  <text
                    x={SVG_W - 55}
                    y={baselineY + 4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={11}
                    fontWeight={700}
                    fontFamily='"IBM Plex Mono", monospace'
                  >
                    Y {userGrid.baselinePct}% ↕
                  </text>
                </g>
              </svg>
            </div>
            <p className="text-center text-[11px] text-[#717682] mt-1.5">
              캔버스를 상하로 드래그하면 기준선이 바로 이동합니다.
            </p>
          </div>

          {/* Precision Control Column */}
          <div className="md:col-span-6 space-y-3.5 md:space-y-5">
            {/* Mobile-only 4-tab parameter selector so live canvas never scrolls out of sight */}
            <div className="grid grid-cols-4 gap-1 md:hidden">
              {(
                [
                  { id: 'columns', label: '컬럼', val: `${userGrid.columns}열` },
                  { id: 'margin', label: '여백', val: `${userGrid.marginPct}%` },
                  { id: 'gutter', label: '간격', val: `${userGrid.gutterPct.toFixed(1)}%` },
                  { id: 'baseline', label: '기준선', val: `${userGrid.baselinePct}%` },
                ] as const
              ).map((tab) => {
                const active = mobileTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMobileTab(tab.id)}
                    className={`min-h-[48px] px-1 py-1.5 border text-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                        : 'bg-[#FAFAFB] text-[#0A0A0B] border-[#D8DCE2]'
                    }`}
                  >
                    <span className="block text-[10px] opacity-80 leading-tight">
                      {tab.label}
                    </span>
                    <span className="block font-mono-tabular text-xs font-bold mt-0.5">
                      {tab.val}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Columns 2..8 */}
            <div className={mobileTab === 'columns' ? 'block' : 'hidden md:block'}>
              <div className="flex items-center justify-between text-xs font-mono-tabular mb-2">
                <span className="font-bold text-[#0A0A0B]">01. 컬럼 수 (COLUMNS)</span>
                <span className="font-bold text-[#1D4ED8]">{userGrid.columns} COL</span>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setUserGrid((p) => ({ ...p, columns: n }))}
                    className={`h-11 font-mono-tabular text-sm font-bold border transition-colors cursor-pointer ${
                      userGrid.columns === n
                        ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                        : 'bg-white text-[#0A0A0B] border-[#D8DCE2] hover:border-[#0A0A0B]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Outer Margin 4..18% */}
            <div className={mobileTab === 'margin' ? 'block' : 'hidden md:block'}>
              <div className="flex items-center justify-between text-xs font-mono-tabular mb-1">
                <span className="font-bold text-[#0A0A0B]">02. 바깥 여백 (MARGIN)</span>
                <span className="font-bold text-[#1D4ED8]">{userGrid.marginPct}%</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="여백 감소"
                  onClick={() =>
                    setUserGrid((p) => ({
                      ...p,
                      marginPct: clamp(p.marginPct - 1, 4, 18),
                    }))
                  }
                  className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#D8DCE2] bg-white hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="range"
                  min={4}
                  max={18}
                  step={1}
                  value={userGrid.marginPct}
                  onChange={(e) =>
                    setUserGrid((p) => ({ ...p, marginPct: Number(e.target.value) }))
                  }
                  className="lab-slider flex-1"
                />
                <button
                  type="button"
                  aria-label="여백 증가"
                  onClick={() =>
                    setUserGrid((p) => ({
                      ...p,
                      marginPct: clamp(p.marginPct + 1, 4, 18),
                    }))
                  }
                  className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#D8DCE2] bg-white hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Gutter 1..8% */}
            <div className={mobileTab === 'gutter' ? 'block' : 'hidden md:block'}>
              <div className="flex items-center justify-between text-xs font-mono-tabular mb-1">
                <span className="font-bold text-[#0A0A0B]">03. 컬럼 간격 (GUTTER)</span>
                <span className="font-bold text-[#1D4ED8]">
                  {userGrid.gutterPct.toFixed(1)}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="간격 감소"
                  onClick={() =>
                    setUserGrid((p) => ({
                      ...p,
                      gutterPct: Number(clamp(p.gutterPct - 0.5, 1, 8).toFixed(1)),
                    }))
                  }
                  className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#D8DCE2] bg-white hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={0.5}
                  value={userGrid.gutterPct}
                  onChange={(e) =>
                    setUserGrid((p) => ({ ...p, gutterPct: Number(e.target.value) }))
                  }
                  className="lab-slider flex-1"
                />
                <button
                  type="button"
                  aria-label="간격 증가"
                  onClick={() =>
                    setUserGrid((p) => ({
                      ...p,
                      gutterPct: Number(clamp(p.gutterPct + 0.5, 1, 8).toFixed(1)),
                    }))
                  }
                  className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#D8DCE2] bg-white hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Baseline Y 15..85% */}
            <div className={mobileTab === 'baseline' ? 'block' : 'hidden md:block'}>
              <div className="flex items-center justify-between text-xs font-mono-tabular mb-1">
                <span className="font-bold text-[#0A0A0B]">04. 기준선 위치 (BASELINE)</span>
                <span className="font-bold text-[#1D4ED8]">{userGrid.baselinePct}%</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="기준선 위로"
                  onClick={() =>
                    setUserGrid((p) => ({
                      ...p,
                      baselinePct: clamp(p.baselinePct - 2, 15, 85),
                    }))
                  }
                  className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#D8DCE2] bg-white hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="range"
                  min={15}
                  max={85}
                  step={1}
                  value={userGrid.baselinePct}
                  onChange={(e) =>
                    setUserGrid((p) => ({ ...p, baselinePct: Number(e.target.value) }))
                  }
                  className="lab-slider flex-1"
                />
                <button
                  type="button"
                  aria-label="기준선 아래로"
                  onClick={() =>
                    setUserGrid((p) => ({
                      ...p,
                      baselinePct: clamp(p.baselinePct + 2, 15, 85),
                    }))
                  }
                  className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#D8DCE2] bg-white hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full min-h-[48px] bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-bold text-sm py-3.5 px-5 transition-all cursor-pointer"
            >
              그리드 제출하기
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
