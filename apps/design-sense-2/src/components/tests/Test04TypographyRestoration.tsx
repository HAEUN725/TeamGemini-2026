import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import {
  TestScoreRecord,
  TypoBlockStyle,
  TypographyProblem,
  TypoPosterState,
} from '../../types/game';
import { clamp } from '../../utils/colorMath';
import {
  scoreTypographyRestoration,
  TypographyScoreResult,
} from '../../utils/scoring';
import { labSound } from '../../utils/sound';
import { PreTestCountdown } from '../PreTestCountdown';

interface Test04TypographyRestorationProps {
  problem: TypographyProblem;
  onTimerUpdate: (seconds: number | null, maxSeconds?: number | null, label?: string) => void;
  onComplete: (record: TestScoreRecord) => void;
}

type Phase = 'countdown' | 'observe' | 'input' | 'reveal';
type BlockKey = keyof TypoPosterState;

const OBSERVE_SEC = 5.0;
const POSTER_W = 400;
const POSTER_H = 500;
const WEIGHT_OPTIONS = [300, 400, 500, 600, 700, 800];

const FLAT_INITIAL_STATE: TypoPosterState = {
  headline: { fontSize: 18, fontWeight: 400, lineHeight: 1.4 },
  subhead: { fontSize: 18, fontWeight: 400, lineHeight: 1.4 },
  body: { fontSize: 18, fontWeight: 400, lineHeight: 1.4 },
};

const BLOCK_META: Array<{ key: BlockKey; code: string; label: string; minSize: number; maxSize: number }> = [
  { key: 'headline', code: '01', label: '제목', minSize: 16, maxSize: 64 },
  { key: 'subhead', code: '02', label: '부제', minSize: 12, maxSize: 36 },
  { key: 'body', code: '03', label: '본문', minSize: 10, maxSize: 24 },
];

interface ScaledTypographyPosterProps {
  problem: TypographyProblem;
  styles: TypoPosterState;
  activeBlock?: BlockKey | null;
  onSelectBlock?: (key: BlockKey) => void;
  interactive?: boolean;
}

function ScaledTypographyPoster({
  problem,
  styles,
  activeBlock,
  onSelectBlock,
  interactive = false,
}: ScaledTypographyPosterProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / POSTER_W);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const alignClass = problem.align === 'center' ? 'text-center' : 'text-left';

  const blockButtonStyle = (key: BlockKey) => {
    if (!interactive) return '';
    const isActive = activeBlock === key;
    return isActive
      ? 'outline-2 outline-[#1D4ED8] outline-offset-4 bg-[#1D4ED8]/5 cursor-pointer'
      : 'hover:outline-1 hover:outline-dashed hover:outline-[#717682] hover:outline-offset-4 cursor-pointer';
  };

  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden border border-[#0A0A0B]"
      style={{
        aspectRatio: `${POSTER_W} / ${POSTER_H}`,
        backgroundColor: problem.bgColor,
      }}
    >
      <div
        className="origin-top-left"
        style={{
          width: `${POSTER_W}px`,
          height: `${POSTER_H}px`,
          transform: `scale(${scale})`,
          padding: '34px 32px',
          color: problem.inkColor,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: '"Noto Sans KR", "Plus Jakarta Sans", sans-serif',
        }}
      >
        <div>
          {/* Static subtle editorial meta header */}
          <div
            className={`font-mono-tabular text-[11px] font-semibold tracking-widest pb-3 mb-6 border-b ${alignClass}`}
            style={{
              borderColor: `${problem.inkColor}22`,
              color: problem.accentColor,
            }}
          >
            {problem.metaLabel}
          </div>

          {/* 3 Editable Typography Blocks */}
          <div className={`space-y-5 ${alignClass}`}>
            <div
              onClick={interactive ? () => onSelectBlock?.('headline') : undefined}
              className={`whitespace-pre-line break-keep transition-colors ${blockButtonStyle('headline')}`}
              style={{
                fontSize: `${styles.headline.fontSize}px`,
                fontWeight: styles.headline.fontWeight,
                lineHeight: styles.headline.lineHeight,
                letterSpacing: '-0.025em',
              }}
            >
              {problem.headlineText}
            </div>

            <div
              onClick={interactive ? () => onSelectBlock?.('subhead') : undefined}
              className={`break-keep transition-colors ${blockButtonStyle('subhead')}`}
              style={{
                fontSize: `${styles.subhead.fontSize}px`,
                fontWeight: styles.subhead.fontWeight,
                lineHeight: styles.subhead.lineHeight,
                letterSpacing: '-0.015em',
                opacity: 0.9,
              }}
            >
              {problem.subheadText}
            </div>

            <div
              onClick={interactive ? () => onSelectBlock?.('body') : undefined}
              className={`break-keep transition-colors ${blockButtonStyle('body')}`}
              style={{
                fontSize: `${styles.body.fontSize}px`,
                fontWeight: styles.body.fontWeight,
                lineHeight: styles.body.lineHeight,
                opacity: 0.82,
              }}
            >
              {problem.bodyText}
            </div>
          </div>
        </div>

        {/* Footer line */}
        <div
          className="pt-3 border-t flex items-center justify-between font-mono-tabular text-[10px]"
          style={{
            borderColor: `${problem.inkColor}22`,
            color: `${problem.inkColor}99`,
          }}
        >
          <span>TYPOGRAPHY SPECIMEN</span>
          <span>04 / LAB</span>
        </div>
      </div>
    </div>
  );
}

export function Test04TypographyRestoration({
  problem,
  onTimerUpdate,
  onComplete,
}: Test04TypographyRestorationProps) {
  const [phase, setPhase] = useState<Phase>('countdown');
  const [observeLeft, setObserveLeft] = useState(OBSERVE_SEC);
  const [activeBlock, setActiveBlock] = useState<BlockKey>('headline');
  const [mobilePropTab, setMobilePropTab] = useState<'size' | 'weight' | 'lineHeight'>('size');
  const [userState, setUserState] = useState<TypoPosterState>(FLAT_INITIAL_STATE);
  const [scoreResult, setScoreResult] = useState<TypographyScoreResult | null>(null);

  const userStateRef = useRef(userState);
  userStateRef.current = userState;
  const submittedRef = useRef(false);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const res = scoreTypographyRestoration(problem.target, userStateRef.current);
    setScoreResult(res);
    setPhase('reveal');
    onTimerUpdate(null);
    labSound.submit();
  }, [onTimerUpdate, problem.target]);

  useEffect(() => {
    submittedRef.current = false;
    setPhase('countdown');
    setActiveBlock('headline');
    setUserState({
      headline: { ...FLAT_INITIAL_STATE.headline },
      subhead: { ...FLAT_INITIAL_STATE.subhead },
      body: { ...FLAT_INITIAL_STATE.body },
    });
    setScoreResult(null);
    onTimerUpdate(null);
  }, [problem.id, onTimerUpdate]);

  useEffect(() => {
    if (phase === 'observe') {
      const start = performance.now();
      setObserveLeft(OBSERVE_SEC);
      onTimerUpdate(OBSERVE_SEC, OBSERVE_SEC, '위계 관찰');

      const id = window.setInterval(() => {
        const elapsed = (performance.now() - start) / 1000;
        const left = Math.max(0, OBSERVE_SEC - elapsed);
        setObserveLeft(left);
        onTimerUpdate(left, OBSERVE_SEC, '위계 관찰');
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

  // Keyboard shortcuts: 1/2/3 select block, Enter submit
  useEffect(() => {
    if (phase !== 'input') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1') setActiveBlock('headline');
      else if (e.key === '2') setActiveBlock('subhead');
      else if (e.key === '3') setActiveBlock('body');
      else if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handleSubmit]);

  const updateActiveStyle = (patch: Partial<TypoBlockStyle>) => {
    setUserState((prev) => ({
      ...prev,
      [activeBlock]: {
        ...prev[activeBlock],
        ...patch,
      },
    }));
  };

  if (phase === 'countdown') {
    return (
      <PreTestCountdown
        testNumber="04"
        testTitle="TYPOGRAPHY RESTORATION"
        subtitle="“무너진 타이포그래피를 복원해.”"
        instruction="완성된 타이포그래피 포스터를 5초간 관찰하세요. 이후 모든 텍스트가 동일한 크기와 굵기로 초기화되며, 시간 제한 없이 제목·부제·본문의 크기, 굵기, 행간을 복원합니다."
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
            <span>OBSERVE TYPOGRAPHIC HIERARCHY · SIZE / WEIGHT / LEADING</span>
            <span className="font-bold text-[#1D4ED8]">{observeLeft.toFixed(1)}s</span>
          </div>

          <div className="max-w-[270px] sm:max-w-[360px] mx-auto">
            <ScaledTypographyPoster problem={problem} styles={problem.target} />
          </div>

          <div className="mt-4 sm:mt-5 max-w-[270px] sm:max-w-[360px] mx-auto">
            <div className="w-full h-1.5 bg-[#E2E4E8]">
              <div
                className="h-full bg-[#1D4ED8] origin-left"
                style={{ transform: `scaleX(${observeLeft / OBSERVE_SEC})` }}
              />
            </div>
            <p className="text-center text-xs text-[#525660] mt-2.5">
              제목·부제·본문의 크기 낙차, 글자 굵기, 줄 사이 행간 호흡을 기억하세요.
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
                TEST 04 RESULT · TYPOGRAPHY RESTORATION
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A0A0B] mt-0.5">
                원본 vs 복원 타이포그래피 비교
              </h3>
            </div>
            <div className="font-mono-tabular">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0B]">
                {scoreResult.score}
              </span>
              <span className="text-lg font-semibold text-[#525660]"> / 20</span>
            </div>
          </div>

          {/* Side-by-side poster comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <div className="font-mono-tabular text-xs font-bold text-[#1D4ED8] mb-2">
                ORIGINAL POSTER
              </div>
              <div className="max-w-[340px] mx-auto">
                <ScaledTypographyPoster problem={problem} styles={problem.target} />
              </div>
            </div>
            <div>
              <div className="font-mono-tabular text-xs font-bold text-[#0A0A0B] mb-2">
                YOUR RESTORATION
              </div>
              <div className="max-w-[340px] mx-auto">
                <ScaledTypographyPoster problem={problem} styles={userState} />
              </div>
            </div>
          </div>

          {/* Separate Hierarchy vs Original Accuracy Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-[#E2E4E8] mb-5 font-mono-tabular">
            <div>
              <div className="text-[11px] text-[#717682]">시각적 위계 (HIERARCHY)</div>
              <div className="text-lg font-bold text-[#0A0A0B]">
                {scoreResult.hierarchyScore} / 6
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#717682]">원본 정밀도 (ACCURACY)</div>
              <div className="text-lg font-bold text-[#0A0A0B]">
                {scoreResult.accuracyScore} / 14
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#717682]">크기 / 굵기 정확도</div>
              <div className="text-sm font-bold text-[#0A0A0B] mt-1">
                {scoreResult.sizeAccuracyPct}% · {scoreResult.weightAccuracyPct}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#717682]">행간 정확도</div>
              <div className="text-sm font-bold text-[#0A0A0B] mt-1">
                {scoreResult.lineHeightAccuracyPct}%
              </div>
            </div>
          </div>

          {/* Per-block numeric table */}
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left font-mono-tabular text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#0A0A0B] text-[#525660]">
                  <th className="py-2 pr-3">BLOCK</th>
                  <th className="py-2 px-3">SIZE (원본 / 내 값)</th>
                  <th className="py-2 px-3">WEIGHT</th>
                  <th className="py-2 pl-3">LINE-HEIGHT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E4E8]">
                {BLOCK_META.map((b) => (
                  <tr key={b.key}>
                    <td className="py-2.5 pr-3 font-bold text-[#0A0A0B]">
                      {b.code} {b.label}
                    </td>
                    <td className="py-2.5 px-3">
                      {problem.target[b.key].fontSize}pt /{' '}
                      <strong className="text-[#1D4ED8]">{userState[b.key].fontSize}pt</strong>
                    </td>
                    <td className="py-2.5 px-3">
                      {problem.target[b.key].fontWeight} /{' '}
                      <strong className="text-[#1D4ED8]">{userState[b.key].fontWeight}</strong>
                    </td>
                    <td className="py-2.5 pl-3">
                      {problem.target[b.key].lineHeight.toFixed(2)} /{' '}
                      <strong className="text-[#1D4ED8]">
                        {userState[b.key].lineHeight.toFixed(2)}
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={() =>
              onComplete({
                key: 'typographyRestoration',
                code: '04',
                label: 'TYPOGRAPHY',
                score: scoreResult.score,
                maxScore: 20,
                summary: `위계 ${scoreResult.hierarchyScore}/6 · 정밀도 ${scoreResult.accuracyScore}/14`,
              })
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-sm px-7 py-3.5 transition-colors cursor-pointer"
          >
            <span>마지막 테스트로 (TEST 05)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  }

  // INPUT PHASE
  const activeMeta = BLOCK_META.find((b) => b.key === activeBlock) || BLOCK_META[0];
  const currentStyle = userState[activeBlock];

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
              TEST 04 · TYPOGRAPHY RESTORATION
            </span>
            <h2 className="text-base sm:text-xl font-extrabold text-[#0A0A0B]">
              각 텍스트 블록을 선택해 위계를 복원하세요
            </h2>
          </div>
          <span className="text-xs text-[#525660] hidden sm:inline">
            블록 클릭 또는 1·2·3 전환 · Enter 제출
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-6 items-start">
          {/* Live Poster Preview — compact on mobile so poster stays visible above controls */}
          <div className="md:col-span-6">
            <div className="max-w-[220px] sm:max-w-[280px] md:max-w-[350px] mx-auto">
              <ScaledTypographyPoster
                problem={problem}
                styles={userState}
                activeBlock={activeBlock}
                onSelectBlock={setActiveBlock}
                interactive
              />
            </div>
            <p className="text-center text-[11px] text-[#717682] mt-1.5 hidden sm:block">
              미리보기 텍스트를 직접 탭하여 편집할 블록을 전환할 수 있습니다.
            </p>
          </div>

          {/* Controls */}
          <div className="md:col-span-6 space-y-3 md:space-y-5">
            {/* Block Selector Segmented Control */}
            <div>
              <div className="text-xs font-mono-tabular font-bold text-[#525660] mb-1.5 hidden md:block">
                편집할 텍스트 블록 선택
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {BLOCK_META.map((b) => {
                  const isActive = b.key === activeBlock;
                  return (
                    <button
                      key={b.key}
                      type="button"
                      onClick={() => setActiveBlock(b.key)}
                      className={`min-h-[44px] py-2 px-2 border text-center transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                          : 'bg-white text-[#0A0A0B] border-[#D8DCE2] hover:border-[#0A0A0B]'
                      }`}
                    >
                      <span className="font-mono-tabular text-[10px] opacity-75 mr-1">
                        {b.code}
                      </span>
                      <span className="text-xs sm:text-sm font-bold">{b.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile-only property tab switcher so only 1 active control shows under the poster */}
            <div className="grid grid-cols-3 gap-1 md:hidden">
              {(
                [
                  { id: 'size', label: '크기', val: `${currentStyle.fontSize}pt` },
                  { id: 'weight', label: '굵기', val: `${currentStyle.fontWeight}` },
                  { id: 'lineHeight', label: '행간', val: currentStyle.lineHeight.toFixed(2) },
                ] as const
              ).map((tab) => {
                const active = mobilePropTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMobilePropTab(tab.id)}
                    className={`min-h-[44px] px-1.5 py-1 border text-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#FAFAFB] text-[#0A0A0B] border-[#D8DCE2]'
                    }`}
                  >
                    <span className="text-[11px] font-bold mr-1">{tab.label}</span>
                    <span className="font-mono-tabular text-[11px] opacity-90">{tab.val}</span>
                  </button>
                );
              })}
            </div>

            {/* Active block property sliders & +/- controls */}
            <div className="border border-[#E2E4E8] bg-[#FAFAFB] p-3 sm:p-5 space-y-4 md:space-y-5">
              {/* Font Size */}
              <div className={mobilePropTab === 'size' ? 'block' : 'hidden md:block'}>
                <div className="flex items-center justify-between text-xs font-mono-tabular mb-1">
                  <span className="font-bold text-[#0A0A0B]">
                    {activeMeta.label} 크기 (SIZE)
                  </span>
                  <span className="font-bold text-[#1D4ED8]">
                    {currentStyle.fontSize} pt
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="크기 줄이기"
                    onClick={() =>
                      updateActiveStyle({
                        fontSize: clamp(
                          currentStyle.fontSize - 1,
                          activeMeta.minSize,
                          activeMeta.maxSize
                        ),
                      })
                    }
                    className="w-11 h-11 shrink-0 flex items-center justify-center bg-white border border-[#D8DCE2] hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="range"
                    min={activeMeta.minSize}
                    max={activeMeta.maxSize}
                    step={1}
                    value={currentStyle.fontSize}
                    onChange={(e) =>
                      updateActiveStyle({ fontSize: Number(e.target.value) })
                    }
                    className="lab-slider flex-1"
                  />
                  <button
                    type="button"
                    aria-label="크기 키우기"
                    onClick={() =>
                      updateActiveStyle({
                        fontSize: clamp(
                          currentStyle.fontSize + 1,
                          activeMeta.minSize,
                          activeMeta.maxSize
                        ),
                      })
                    }
                    className="w-11 h-11 shrink-0 flex items-center justify-center bg-white border border-[#D8DCE2] hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Font Weight */}
              <div className={mobilePropTab === 'weight' ? 'block' : 'hidden md:block'}>
                <div className="flex items-center justify-between text-xs font-mono-tabular mb-2">
                  <span className="font-bold text-[#0A0A0B]">
                    {activeMeta.label} 굵기 (WEIGHT)
                  </span>
                  <span className="font-bold text-[#1D4ED8]">
                    {currentStyle.fontWeight}
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {WEIGHT_OPTIONS.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => updateActiveStyle({ fontWeight: w })}
                      className={`h-11 font-mono-tabular text-xs font-bold border transition-colors cursor-pointer ${
                        currentStyle.fontWeight === w
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-white text-[#0A0A0B] border-[#D8DCE2] hover:border-[#0A0A0B]'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              {/* Line Height */}
              <div className={mobilePropTab === 'lineHeight' ? 'block' : 'hidden md:block'}>
                <div className="flex items-center justify-between text-xs font-mono-tabular mb-1">
                  <span className="font-bold text-[#0A0A0B]">
                    {activeMeta.label} 행간 (LINE-HEIGHT)
                  </span>
                  <span className="font-bold text-[#1D4ED8]">
                    {currentStyle.lineHeight.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="행간 좁히기"
                    onClick={() =>
                      updateActiveStyle({
                        lineHeight: Number(
                          clamp(currentStyle.lineHeight - 0.05, 0.9, 2.0).toFixed(2)
                        ),
                      })
                    }
                    className="w-11 h-11 shrink-0 flex items-center justify-center bg-white border border-[#D8DCE2] hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="range"
                    min={0.9}
                    max={2.0}
                    step={0.05}
                    value={currentStyle.lineHeight}
                    onChange={(e) =>
                      updateActiveStyle({ lineHeight: Number(e.target.value) })
                    }
                    className="lab-slider flex-1"
                  />
                  <button
                    type="button"
                    aria-label="행간 넓히기"
                    onClick={() =>
                      updateActiveStyle({
                        lineHeight: Number(
                          clamp(currentStyle.lineHeight + 0.05, 0.9, 2.0).toFixed(2)
                        ),
                      })
                    }
                    className="w-11 h-11 shrink-0 flex items-center justify-center bg-white border border-[#D8DCE2] hover:border-[#0A0A0B] active:bg-[#F4F5F7] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Compact summary of all 3 blocks (Desktop) */}
            <div className="hidden md:grid grid-cols-3 gap-2 font-mono-tabular text-[11px] text-[#525660]">
              {BLOCK_META.map((b) => (
                <div
                  key={b.key}
                  className="border border-[#E2E4E8] px-2.5 py-2 bg-white"
                >
                  <div className="font-bold text-[#0A0A0B]">{b.label}</div>
                  <div>
                    {userState[b.key].fontSize}pt · {userState[b.key].fontWeight} ·{' '}
                    {userState[b.key].lineHeight.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full min-h-[48px] bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-bold text-sm py-3.5 px-5 transition-all cursor-pointer"
            >
              타이포그래피 제출하기
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
