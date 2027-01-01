import { useEffect, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { TestResultRecord } from '../../types/game';
import {
  evaluateVisualHierarchy,
  INITIAL_HIERARCHY_STATE,
  PosterElementKey,
  PosterElementStyle,
  PosterHierarchyState,
} from '../../utils/scoring';
import { playCommitSound, playTickSound } from '../../utils/sound';

interface VisualHierarchyTestProps {
  sessionSeed: number;
  existingResult?: TestResultRecord;
  onComplete: (record: TestResultRecord) => void;
  onNext: () => void;
}

const ELEMENT_META: Array<{
  key: PosterElementKey;
  priorityBadge: string;
  label: string;
}> = [
  { key: 'title', priorityBadge: '1순위', label: '전시 제목' },
  { key: 'date', priorityBadge: '2순위', label: '핵심 날짜 (부제)' },
  { key: 'venue', priorityBadge: '3순위', label: '전시 장소' },
  { key: 'description', priorityBadge: '4순위', label: '세부 설명 본문' },
  { key: 'cta', priorityBadge: '액션', label: '하단 예약 버튼' },
];

const WEIGHT_OPTIONS = [300, 400, 500, 600, 700, 800];

export default function VisualHierarchyTest({
  sessionSeed,
  onComplete,
  onNext,
}: VisualHierarchyTestProps) {
  const [posterState, setPosterState] = useState<PosterHierarchyState>(INITIAL_HIERARCHY_STATE);
  const [selectedKey, setSelectedKey] = useState<PosterElementKey>('title');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<ReturnType<typeof evaluateVisualHierarchy> | null>(
    null
  );

  useEffect(() => {
    setPosterState(INITIAL_HIERARCHY_STATE);
    setSelectedKey('title');
    setSubmitted(false);
    setEvaluation(null);
  }, [sessionSeed]);

  const activeStyle = posterState[selectedKey];

  const updateActiveStyle = (patch: Partial<PosterElementStyle>) => {
    if (submitted) return;
    setPosterState((prev) => ({
      ...prev,
      [selectedKey]: {
        ...prev[selectedKey],
        ...patch,
      },
    }));
  };

  const resolveTextColor = (style: PosterElementStyle) => {
    if (style.useAccent) return '#345BFF';
    // Interpolate from #A3A096 (30% contrast) to #171717 (100% contrast)
    const t = Math.max(0, Math.min(1, (style.contrast - 30) / 70));
    const r = Math.round(163 - t * (163 - 23));
    const g = Math.round(160 - t * (160 - 23));
    const b = Math.round(150 - t * (150 - 23));
    return `rgb(${r}, ${g}, ${b})`;
  };

  const handleSubmit = () => {
    if (submitted) return;
    const res = evaluateVisualHierarchy(posterState);
    setEvaluation(res);
    setSubmitted(true);
    playCommitSound(res.score);

    onComplete({
      testId: 'hierarchy',
      score: res.score,
      maxScore: 20,
      accuracyLabel: `위계·대비·여백 종합 ${res.score}/20`,
      feedbackSummary: res.notes[0],
      completedAt: Date.now(),
    });
  };

  return (
    <div className="space-y-8">
      {/* Header & Priority Brief */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DFDDD4]">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-xs text-[#345BFF] font-semibold mb-2">
            <span>TEST 05</span>
            <span aria-hidden="true">·</span>
            <span>VISUAL HIERARCHY</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight">
            “가장 먼저 눈에 들어오는 건 뭐야?”
          </h1>
        </div>
        <div className="text-xs sm:text-sm text-[#5C5A54] md:text-right max-w-[46ch]">
          <p className="font-semibold text-[#171717] mb-0.5">
            목표 우선순위: 1. 전시 제목 → 2. 핵심 날짜 → 3. 장소 → 4. 세부 설명
          </p>
          <p>포스터의 각 요소를 클릭해 크기, 굵기, 명도 대비, 간격을 위계에 맞게 설계하세요.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Live Interactive Swiss Exhibition Poster */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-[#EFECE6] border border-[#DFDDD4] flex flex-col items-center justify-center p-5 sm:p-8">
            <div className="w-full max-w-[430px] min-h-[480px] bg-[#FFFFFF] border border-[#171717] p-7 sm:p-9 flex flex-col justify-between">
              {/* Top Archival Hairline */}
              <div className="flex items-center justify-between text-[10px] font-mono text-[#9E9B90] border-b border-[#DFDDD4] pb-3 mb-2 select-none">
                <span>EXHIBITION POSTER DRAFT</span>
                <span>CLICK ELEMENT TO EDIT</span>
              </div>

              {/* Editable Poster Content Stack */}
              <div className="my-auto py-3">
                {/* 1. Title */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => !submitted && setSelectedKey('title')}
                  onKeyDown={(e) => {
                    if (!submitted && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedKey('title');
                    }
                  }}
                  style={{
                    marginTop: `${posterState.title.marginTop}px`,
                    fontSize: `${posterState.title.fontSize}px`,
                    fontWeight: posterState.title.fontWeight,
                    color: resolveTextColor(posterState.title),
                    lineHeight: 1.08,
                  }}
                  className={`font-display tracking-tight transition-colors p-1.5 -mx-1.5 cursor-pointer ${
                    selectedKey === 'title' && !submitted
                      ? 'outline-1 outline-dashed outline-[#345BFF] bg-[#345BFF]/[0.04]'
                      : 'hover:bg-[#F7F6F2]'
                  }`}
                >
                  FORMS OF SILENCE
                </div>

                {/* 2. Key Date (Subtitle) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => !submitted && setSelectedKey('date')}
                  onKeyDown={(e) => {
                    if (!submitted && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedKey('date');
                    }
                  }}
                  style={{
                    marginTop: `${posterState.date.marginTop}px`,
                    fontSize: `${posterState.date.fontSize}px`,
                    fontWeight: posterState.date.fontWeight,
                    color: resolveTextColor(posterState.date),
                    lineHeight: 1.25,
                  }}
                  className={`font-mono tabular-nums transition-colors p-1.5 -mx-1.5 cursor-pointer ${
                    selectedKey === 'date' && !submitted
                      ? 'outline-1 outline-dashed outline-[#345BFF] bg-[#345BFF]/[0.04]'
                      : 'hover:bg-[#F7F6F2]'
                  }`}
                >
                  2026. 11. 24 — 12. 30
                </div>

                {/* 3. Venue */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => !submitted && setSelectedKey('venue')}
                  onKeyDown={(e) => {
                    if (!submitted && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedKey('venue');
                    }
                  }}
                  style={{
                    marginTop: `${posterState.venue.marginTop}px`,
                    fontSize: `${posterState.venue.fontSize}px`,
                    fontWeight: posterState.venue.fontWeight,
                    color: resolveTextColor(posterState.venue),
                    lineHeight: 1.35,
                  }}
                  className={`transition-colors p-1.5 -mx-1.5 cursor-pointer ${
                    selectedKey === 'venue' && !submitted
                      ? 'outline-1 outline-dashed outline-[#345BFF] bg-[#345BFF]/[0.04]'
                      : 'hover:bg-[#F7F6F2]'
                  }`}
                >
                  서울 디자인 뮤지엄 제2전시실 (HALL B)
                </div>

                {/* 4. Body Description */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => !submitted && setSelectedKey('description')}
                  onKeyDown={(e) => {
                    if (!submitted && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedKey('description');
                    }
                  }}
                  style={{
                    marginTop: `${posterState.description.marginTop}px`,
                    fontSize: `${posterState.description.fontSize}px`,
                    fontWeight: posterState.description.fontWeight,
                    color: resolveTextColor(posterState.description),
                    lineHeight: 1.6,
                  }}
                  className={`transition-colors p-1.5 -mx-1.5 cursor-pointer ${
                    selectedKey === 'description' && !submitted
                      ? 'outline-1 outline-dashed outline-[#345BFF] bg-[#345BFF]/[0.04]'
                      : 'hover:bg-[#F7F6F2]'
                  }`}
                >
                  스위스 국제 타이포그래피 양식부터 현대 디지털 인터페이스까지, 정교한 그리드와 여백이 만드는 시각적 질서를 탐구하는 아카이브 전시입니다.
                </div>

                {/* 5. CTA Button */}
                <div
                  style={{ marginTop: `${posterState.cta.marginTop}px` }}
                  className={`inline-block p-1 -mx-1 ${
                    selectedKey === 'cta' && !submitted
                      ? 'outline-1 outline-dashed outline-[#345BFF]'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => !submitted && setSelectedKey('cta')}
                    style={{
                      fontSize: `${posterState.cta.fontSize}px`,
                      fontWeight: posterState.cta.fontWeight,
                      backgroundColor: posterState.cta.useAccent
                        ? '#345BFF'
                        : resolveTextColor(posterState.cta),
                    }}
                    className="px-4 py-2.5 text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    사전 관람 예약하기 →
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DFDDD4] flex items-center justify-between text-[10px] font-mono text-[#9E9B90] select-none">
                <span>ADMISSION FREE</span>
                <span>10:00 — 19:00</span>
              </div>
            </div>

            {!submitted && (
              <div className="w-full max-w-[430px] flex items-center justify-between text-xs text-[#5C5A54] mt-4">
                <span>요소를 클릭하여 선택 후 우측 슬라이더로 조절</span>
                <button
                  type="button"
                  onClick={() => {
                    setPosterState(INITIAL_HIERARCHY_STATE);
                    playTickSound();
                  }}
                  className="inline-flex items-center gap-1 font-mono text-xs hover:text-[#171717] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>초기화</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Typography & Spacing Inspector Deck */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#EFECE6] border border-[#DFDDD4] p-6 gap-6">
          <div className="space-y-5">
            {/* Element Selector Tabs */}
            <div>
              <h2 className="text-sm font-bold text-[#171717] mb-2.5">편집할 포스터 요소 선택</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ELEMENT_META.map((item) => {
                  const active = selectedKey === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelectedKey(item.key)}
                      className={`px-3 py-2 text-xs border flex items-center justify-between gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#171717] text-white border-[#171717]'
                          : 'bg-[#F7F6F2] text-[#171717] border-[#DFDDD4] hover:border-[#171717]'
                      }`}
                    >
                      <span className="font-semibold truncate">{item.label}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          active ? 'text-[#A6B6FF]' : 'text-[#5C5A54]'
                        }`}
                      >
                        {item.priorityBadge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Element Property Controls */}
            <div className="p-4 bg-[#F7F6F2] border border-[#DFDDD4] space-y-4">
              {/* Font Size */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <label htmlFor="hier-size" className="font-semibold text-[#171717]">
                    글자 크기 (Size)
                  </label>
                  <span className="font-mono text-xs text-[#171717] tabular-nums">
                    {activeStyle.fontSize}px
                  </span>
                </div>
                <input
                  id="hier-size"
                  type="range"
                  min={11}
                  max={44}
                  step={1}
                  disabled={submitted}
                  value={activeStyle.fontSize}
                  onChange={(e) => updateActiveStyle({ fontSize: parseInt(e.target.value, 10) })}
                  className="w-full swiss-slider disabled:opacity-50"
                />
              </div>

              {/* Font Weight */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-[#171717]">글자 굵기 (Weight)</span>
                  <span className="font-mono text-xs text-[#171717] tabular-nums">
                    {activeStyle.fontWeight}
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {WEIGHT_OPTIONS.map((w) => (
                    <button
                      key={w}
                      type="button"
                      disabled={submitted}
                      onClick={() => {
                        updateActiveStyle({ fontWeight: w });
                        playTickSound();
                      }}
                      className={`py-1.5 font-mono text-xs border transition-colors cursor-pointer tabular-nums ${
                        activeStyle.fontWeight === w
                          ? 'bg-[#345BFF] text-white border-[#345BFF]'
                          : 'bg-[#FFFFFF] text-[#171717] border-[#DFDDD4] hover:border-[#171717]'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tonal Contrast & Cobalt Toggle */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <label htmlFor="hier-contrast" className="font-semibold text-[#171717]">
                    명도 대비 (Contrast)
                  </label>
                  <span className="font-mono text-xs text-[#171717] tabular-nums">
                    {activeStyle.useAccent ? 'COBALT ACCENT' : `${activeStyle.contrast}%`}
                  </span>
                </div>
                <input
                  id="hier-contrast"
                  type="range"
                  min={30}
                  max={100}
                  step={5}
                  disabled={submitted || Boolean(activeStyle.useAccent)}
                  value={activeStyle.contrast}
                  onChange={(e) => updateActiveStyle({ contrast: parseInt(e.target.value, 10) })}
                  className="w-full swiss-slider disabled:opacity-40"
                />
                <div className="pt-1 flex items-center justify-between">
                  <span className="text-[11px] text-[#5C5A54]">포인트 컬러 강조</span>
                  <button
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      updateActiveStyle({ useAccent: !activeStyle.useAccent });
                      playTickSound();
                    }}
                    className={`px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                      activeStyle.useAccent
                        ? 'bg-[#345BFF] text-white border-[#345BFF]'
                        : 'bg-[#FFFFFF] text-[#171717] border-[#DFDDD4]'
                    }`}
                  >
                    {activeStyle.useAccent ? '코발트 적용됨' : '코발트 블루 적용'}
                  </button>
                </div>
              </div>

              {/* Top Spacing */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <label htmlFor="hier-space" className="font-semibold text-[#171717]">
                    상단 간격 (Spacing)
                  </label>
                  <span className="font-mono text-xs text-[#171717] tabular-nums">
                    {activeStyle.marginTop}px
                  </span>
                </div>
                <input
                  id="hier-space"
                  type="range"
                  min={4}
                  max={44}
                  step={2}
                  disabled={submitted}
                  value={activeStyle.marginTop}
                  onChange={(e) => updateActiveStyle({ marginTop: parseInt(e.target.value, 10) })}
                  className="w-full swiss-slider disabled:opacity-50"
                />
              </div>
            </div>

            <p className="text-[11px] text-[#5C5A54] leading-relaxed">
              ※ 시각적 위계에는 단일 정답만 존재하지 않습니다. 크기 대비, 굵기 대비, 여백 그루핑 등 복수의 유효한 편집 구성을 폭넓게 인정하여 채점합니다.
            </p>
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-4 px-5 bg-[#171717] hover:bg-[#345BFF] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Check className="w-4 h-4" />
              <span>완료 — 위계 구성 채점하기</span>
            </button>
          ) : (
            evaluation && (
              <div className="space-y-4 border-t border-[#171717] pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-[#5C5A54]">TEST 05 SCORE</span>
                  <span className="font-display text-3xl font-extrabold text-[#345BFF] tabular-nums">
                    {evaluation.score} <span className="text-base font-mono text-[#5C5A54]">/ 20점</span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[11px] text-[#5C5A54] tabular-nums">
                  <span>주목도 순서: {evaluation.criteriaScores.ordering}/7</span>
                  <span>스케일 대비: {evaluation.criteriaScores.scaleContrast}/5</span>
                  <span>명도·굵기 대비: {evaluation.criteriaScores.tonalClarity}/4</span>
                  <span>여백 그루핑: {evaluation.criteriaScores.spatialRhythm}/4</span>
                </div>
                <p className="text-xs text-[#171717] leading-relaxed">{evaluation.notes[0]}</p>
                <button
                  type="button"
                  onClick={onNext}
                  className="w-full py-4 px-5 bg-[#345BFF] hover:bg-[#171717] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>최종 결과 리포트 확인하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
