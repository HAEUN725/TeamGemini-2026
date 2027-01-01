import { useEffect, useState } from 'react';
import { Eye, EyeOff, Check } from 'lucide-react';
import { PosterElementMeta, PosterScenario, scoreTest01 } from '../data/test01Posters';
import { TestResult } from '../types/game';
import { PosterSvg } from './PosterSvg';
import { TestReviewCard } from './TestReviewCard';
import { playClick, playComplete, playTick } from '../utils/sound';

interface Test01Props {
  poster: PosterScenario;
  onComplete: (result: TestResult) => void;
}

type Phase = 'READY' | 'VIEWING' | 'ANSWERING' | 'REVIEW';

const VIEW_DURATION_MS = 4000;

export function Test01FirstImpression({ poster, onComplete }: Test01Props) {
  const [phase, setPhase] = useState<Phase>('READY');
  const [remainingMs, setRemainingMs] = useState(VIEW_DURATION_MS);
  const [firstPick, setFirstPick] = useState<PosterElementMeta['id'] | null>(null);
  const [secondPick, setSecondPick] = useState<PosterElementMeta['id'] | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);

  // Shuffle display order deterministically by poster id so A isn't always rank 1
  const orderedOptions = [...poster.elements].sort((a, b) => a.id.localeCompare(b.id));

  useEffect(() => {
    if (phase !== 'VIEWING') return;
    const start = performance.now();
    let lastSec = 4;
    let rafId = 0;

    const loop = (now: number) => {
      const elapsed = now - start;
      const left = Math.max(0, VIEW_DURATION_MS - elapsed);
      setRemainingMs(left);

      const currentSec = Math.ceil(left / 1000);
      if (currentSec < lastSec && currentSec > 0) {
        lastSec = currentSec;
        playTick(currentSec === 1);
      }

      if (left <= 0) {
        setPhase('ANSWERING');
        return;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  const handleStartViewing = () => {
    playClick();
    setRemainingMs(VIEW_DURATION_MS);
    setPhase('VIEWING');
  };

  const handleSelectOption = (id: PosterElementMeta['id']) => {
    playClick();
    if (firstPick === id) {
      setFirstPick(null);
      return;
    }
    if (secondPick === id) {
      setSecondPick(null);
      return;
    }
    if (!firstPick) {
      setFirstPick(id);
    } else if (!secondPick) {
      setSecondPick(id);
    } else {
      // Replace second pick if both are already set
      setSecondPick(id);
    }
  };

  const handleSubmit = () => {
    if (!firstPick || !secondPick) return;
    const evalRes = scoreTest01(poster, firstPick, secondPick);
    const built: TestResult = {
      testId: 'test01',
      title: 'FIRST IMPRESSION',
      koreanTitle: '시각적 주목도와 정보 위계',
      skillName: '시선 위계 판단',
      score: evalRes.score,
      maxScore: 20,
      summary: poster.modelNote,
      breakdown: evalRes.breakdown,
      variantId: poster.id,
    };
    playComplete(evalRes.score >= 16);
    setResult(built);
    setPhase('REVIEW');
  };

  const progressPct = (remainingMs / VIEW_DURATION_MS) * 100;

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-10">
      {/* Trial Header */}
      <div className="flex items-end justify-between gap-3 pb-3 sm:pb-5 border-b border-neutral-200 mb-4 sm:mb-8">
        <div className="min-w-0">
          <p className="font-mono text-[11px] sm:text-xs text-[#1D4ED8] font-semibold">
            TEST 01 / 05 · SET {poster.code}
          </p>
          <h1 className="font-display text-lg sm:text-3xl font-extrabold text-[#0A0A0A] mt-0.5 sm:mt-1 leading-snug">
            “사람들은 이 포스터에서 뭘 먼저 볼까?”
          </h1>
        </div>
        <div className="font-mono text-xs sm:text-sm text-neutral-600 tabular-nums whitespace-nowrap shrink-0">
          {phase === 'VIEWING' ? (
            <span className="text-[#1D4ED8] font-bold text-base sm:text-lg">
              {(remainingMs / 1000).toFixed(1)}s
            </span>
          ) : (
            <span>4.0s · 20점</span>
          )}
        </div>
      </div>

      {/* Main Two-Column Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start">
        {/* Left: Poster Viewport (3:4 Aspect) — Hidden on mobile during ANSWERING so options appear immediately */}
        <div
          className={`lg:col-span-5 flex-col items-center ${
            phase === 'ANSWERING' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <div className="w-full max-w-[272px] sm:max-w-[360px] bg-white border border-neutral-200 p-2.5 sm:p-3">
            {/* Viewing Countdown Track */}
            <div className="h-1.5 w-full bg-neutral-100 mb-2.5 sm:mb-3 overflow-hidden">
              <div
                className="h-full bg-[#1D4ED8] transition-none"
                style={{
                  width:
                    phase === 'VIEWING'
                      ? `${progressPct}%`
                      : phase === 'READY'
                        ? '100%'
                        : '0%',
                }}
              />
            </div>

            <div className="relative aspect-[3/4] w-full overflow-hidden border border-neutral-200 bg-[#0A0A0A]">
              {phase === 'READY' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-5 sm:p-6 text-center text-white lab-grid-dark">
                  <Eye className="w-7 h-7 sm:w-8 sm:h-8 text-[#CCFF00] mb-3 sm:mb-4" aria-hidden="true" />
                  <p className="font-display text-base sm:text-lg font-bold mb-2">4초 동안 포스터를 관찰하세요</p>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-5 sm:mb-6">
                    단순히 크기가 큰 요소가 아니라 명도 대비, 색채 돌출, 고립 효과, 시선 진입
                    위치를 함께 읽어야 합니다.
                  </p>
                  <button
                    type="button"
                    onClick={handleStartViewing}
                    className="h-12 px-7 bg-[#CCFF00] text-[#0A0A0A] font-bold text-sm hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    포스터 4초 보기
                  </button>
                </div>
              )}

              {phase === 'VIEWING' && <PosterSvg poster={poster} />}

              {phase === 'ANSWERING' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white lab-grid-dark">
                  <EyeOff className="w-8 h-8 text-neutral-400 mb-4" aria-hidden="true" />
                  <p className="font-display text-lg font-bold mb-1">포스터 노출 종료</p>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    방금 본 포스터에서 가장 먼저 시선을 끈 요소(1순위)와 두 번째 요소(2순위)를
                    선택하세요.
                  </p>
                </div>
              )}

              {phase === 'REVIEW' && (
                <PosterSvg
                  poster={poster}
                  showOverlay
                  pickedFirst={firstPick}
                  pickedSecond={secondPick}
                />
              )}
            </div>

            {phase === 'REVIEW' && (
              <p className="mt-2.5 text-[11px] text-neutral-500 leading-relaxed">
                ※ 실제 시선 추적 데이터가 아닌, 명도 대비·색채 돌출·여백 고립·시선 진입 위치를
                조합해 사전 설계한 시각적 주목도 추정 모델입니다.
              </p>
            )}
          </div>
        </div>

        {/* Right: Interaction / Answer / Review Panel */}
        <div className="lg:col-span-7">
          {phase === 'READY' && (
            <div className="bg-white border border-neutral-200 p-6 sm:p-8">
              <p className="font-mono text-xs text-neutral-500 mb-2">BRIEFING</p>
              <h2 className="font-display text-xl font-bold text-[#0A0A0A] mb-3">
                시각적 주목도 판단 프로토콜
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                포스터에는 크기·대비·위치가 서로 다른 5개의 요소가 배치되어 있습니다. 4초 뒤
                포스터가 사라지면 <strong>1순위 주목 요소</strong>와 <strong>2순위 주목 요소</strong>를
                차례로 선택합니다.
              </p>
              <div className="border-t border-neutral-200 pt-4 text-xs text-neutral-500 space-y-1.5">
                <p>· 기준 1: 배경 대비 명도 차이와 채도 돌출 (Contrast &amp; Pop-out)</p>
                <p>· 기준 2: 여백 속 고립 효과 및 시선 유도 구조 (Isolation &amp; Gaze Anchor)</p>
                <p>· 기준 3: 단순 면적보다 실제 시각적 질량과 밀도 (Visual Mass)</p>
              </div>
            </div>
          )}

          {phase === 'VIEWING' && (
            <div className="bg-white border border-neutral-200 p-6 sm:p-8">
              <p className="font-mono text-xs text-[#1D4ED8] font-semibold mb-2">OBSERVING</p>
              <h2 className="font-display text-xl font-bold text-[#0A0A0A] mb-2">
                포스터에 집중하세요
              </h2>
              <p className="text-sm text-neutral-600">
                눈이 가장 먼저 꽂힌 지점과 그 직후 이동한 두 번째 지점을 기억해 두세요.
              </p>
              <div className="mt-6 font-mono text-5xl font-extrabold tabular-nums text-[#0A0A0A]">
                {(remainingMs / 1000).toFixed(1)}s
              </div>
            </div>
          )}

          {phase === 'ANSWERING' && (
            <div className="bg-white border border-neutral-200 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-neutral-200 mb-4">
                <div>
                  <p className="font-mono text-xs text-[#1D4ED8] font-semibold">SELECT TOP 2</p>
                  <h2 className="font-display text-lg font-bold text-[#0A0A0A] mt-0.5">
                    시선을 가장 먼저 끈 1순위, 2순위 요소를 고르세요
                  </h2>
                </div>
                <span className="font-mono text-xs text-neutral-500 tabular-nums whitespace-nowrap shrink-0">
                  {[firstPick, secondPick].filter(Boolean).length} / 2 선택
                </span>
              </div>

              {/* Current Pick Summary Line */}
              <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                <div className="border border-neutral-200 bg-neutral-50 p-3">
                  <span className="font-mono text-neutral-500 block">1ST ATTENTION</span>
                  <span className="font-semibold text-[#0A0A0A] mt-1 block truncate">
                    {firstPick
                      ? poster.elements.find((e) => e.id === firstPick)?.shortTag
                      : '선택 대기 중'}
                  </span>
                </div>
                <div className="border border-neutral-200 bg-neutral-50 p-3">
                  <span className="font-mono text-neutral-500 block">2ND ATTENTION</span>
                  <span className="font-semibold text-[#0A0A0A] mt-1 block truncate">
                    {secondPick
                      ? poster.elements.find((e) => e.id === secondPick)?.shortTag
                      : '선택 대기 중'}
                  </span>
                </div>
              </div>

              {/* 5 Selectable Elements */}
              <div className="space-y-2.5">
                {orderedOptions.map((el) => {
                  const isFirst = firstPick === el.id;
                  const isSecond = secondPick === el.id;
                  return (
                    <button
                      key={el.id}
                      type="button"
                      onClick={() => handleSelectOption(el.id)}
                      className={`w-full text-left p-3.5 sm:p-4 border transition-colors flex items-center justify-between gap-3 cursor-pointer min-h-[54px] ${
                        isFirst
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                          : isSecond
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                            : 'bg-white text-[#0A0A0A] border-neutral-200 hover:border-[#0A0A0A]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug">{el.label}</p>
                        <p
                          className={`text-xs mt-0.5 ${
                            isFirst || isSecond ? 'text-white/75' : 'text-neutral-500'
                          }`}
                        >
                          {el.shortTag}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1">
                        {isFirst && (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            1순위
                          </>
                        )}
                        {isSecond && (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            2순위
                          </>
                        )}
                        {!isFirst && !isSecond && (
                          <span className="text-neutral-400">선택</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-neutral-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setFirstPick(null);
                    setSecondPick(null);
                  }}
                  className="h-11 px-4 text-xs font-medium text-neutral-600 hover:text-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  선택 초기화
                </button>
                <button
                  type="button"
                  disabled={!firstPick || !secondPick}
                  onClick={handleSubmit}
                  className="h-12 px-7 bg-[#0A0A0A] text-white font-semibold text-sm hover:bg-[#1D4ED8] disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  판단 제출하기
                </button>
              </div>
            </div>
          )}

          {phase === 'REVIEW' && result && (
            <div className="space-y-4">
              <TestReviewCard
                testNumber="01"
                score={result.score}
                headline={poster.themeTitle}
                explanation={poster.modelNote}
                breakdown={result.breakdown}
                nextLabel="TEST 02 — 디자인 압축으로 이동"
                onNext={() => onComplete(result)}
              />

              {/* Full Ranked Saliency Model Table */}
              <div className="bg-white border border-neutral-200 p-5">
                <p className="font-mono text-xs text-neutral-500 mb-3">
                  ESTIMATED SALIENCY ORDER (MODEL REFERENCE)
                </p>
                <ol className="divide-y divide-neutral-100 text-xs">
                  {[...poster.elements]
                    .sort((a, b) => a.saliencyRank - b.saliencyRank)
                    .map((el) => (
                      <li key={el.id} className="py-2.5 flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <span className="font-mono font-bold text-[#0A0A0A] tabular-nums shrink-0">
                            #{el.saliencyRank}
                          </span>
                          <div>
                            <span className="font-semibold text-[#0A0A0A]">{el.shortTag}</span>
                            <p className="text-neutral-500 mt-0.5">{el.reason}</p>
                          </div>
                        </div>
                        <span className="font-mono text-neutral-400 tabular-nums shrink-0">
                          {el.saliencyScore}pt
                        </span>
                      </li>
                    ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
