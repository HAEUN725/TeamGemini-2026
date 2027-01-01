import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { TestResultRecord } from '../../types/game';
import { formatOklchLabel } from '../../utils/colorMath';
import { ColorRoundSpec, generateColorRounds } from '../../utils/scoring';
import { playCommitSound, playTickSound } from '../../utils/sound';

interface ColorPerceptionTestProps {
  sessionSeed: number;
  existingResult?: TestResultRecord;
  onComplete: (record: TestResultRecord) => void;
  onNext: () => void;
}

export default function ColorPerceptionTest({
  sessionSeed,
  onComplete,
  onNext,
}: ColorPerceptionTestProps) {
  // Generate 3 rounds with escalating OKLCH difficulty & randomized tile positions
  const rounds: ColorRoundSpec[] = useMemo(() => {
    const baseRounds = generateColorRounds(sessionSeed);
    // Randomize target tile index [0..24] per round on mount
    return baseRounds.map((r) => ({
      ...r,
      targetIndex: Math.floor(Math.random() * 25),
    }));
  }, [sessionSeed]);

  const [currentRoundIdx, setCurrentRoundIdx] = useState<number>(0); // 0, 1, 2
  const [picks, setPicks] = useState<Array<number | null>>([null, null, null]);
  const [focusedTile, setFocusedTile] = useState<number>(12);
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    setCurrentRoundIdx(0);
    setPicks([null, null, null]);
    setFocusedTile(12);
    setSubmitted(false);
  }, [rounds]);

  const activeRound = rounds[currentRoundIdx];
  const allRoundsPicked = picks.every((p) => p !== null);

  const handleTileSelect = (tileIdx: number) => {
    if (submitted) return;
    playTickSound();

    const nextPicks = [...picks];
    nextPicks[currentRoundIdx] = tileIdx;
    setPicks(nextPicks);
    setFocusedTile(tileIdx);

    // Advance automatically on Rounds 1 & 2 when clicking a tile
    if (currentRoundIdx < 2) {
      setTimeout(() => {
        setCurrentRoundIdx((prev) => Math.min(2, prev + 1));
      }, 140);
    }
  };

  const handleGridKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (submitted) return;
    const row = Math.floor(focusedTile / 5);
    const col = focusedTile % 5;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setFocusedTile(row * 5 + ((col + 1) % 5));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setFocusedTile(row * 5 + ((col + 4) % 5));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedTile(((row + 1) % 5) * 5 + col);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedTile(((row + 4) % 5) * 5 + col);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleTileSelect(focusedTile);
    }
  };

  const handleSubmit = () => {
    if (submitted || !allRoundsPicked) return;

    let totalPoints = 0;
    let correctCount = 0;
    rounds.forEach((r, idx) => {
      if (picks[idx] === r.targetIndex) {
        totalPoints += r.points;
        correctCount += 1;
      }
    });

    setSubmitted(true);
    playCommitSound(totalPoints);

    onComplete({
      testId: 'color',
      score: totalPoints,
      maxScore: 20,
      accuracyLabel: `3라운드 중 ${correctCount}개 정답`,
      feedbackSummary:
        '라운드마다 OKLCH 지각 색공간의 명도(L)·채도(C)·색상각(H) 편차(ΔE_OK)를 단계적으로 좁혀 미세 색채 변별력을 측정했습니다.',
      completedAt: Date.now(),
    });
  };

  const earnedScore = rounds.reduce(
    (sum, r, idx) => sum + (picks[idx] === r.targetIndex ? r.points : 0),
    0
  );
  const correctRoundsCount = rounds.filter((r, idx) => picks[idx] === r.targetIndex).length;

  return (
    <div className="space-y-8">
      {/* Header & Instructions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DFDDD4]">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-xs text-[#345BFF] font-semibold mb-2">
            <span>TEST 04</span>
            <span aria-hidden="true">·</span>
            <span>COLOR PERCEPTION</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight">
            “이 중에서 색이 다른 하나는?”
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-[#5C5A54] md:text-right max-w-[42ch]">
          5×5 타일 중 미세하게 다른 색상의 타일 1개를 클릭하세요. 총 3라운드로 진행되며 갈수록 색차(ΔE)가 좁아집니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left 5x5 Color Matrix Stage */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="flex-1 bg-[#EFECE6] border border-[#DFDDD4] flex flex-col items-center justify-between p-6 sm:p-8">
            {/* Round Tabs (Interactive Selector to inspect rounds) */}
            <div className="w-full max-w-[380px] flex items-center justify-between gap-2 mb-6">
              {rounds.map((r, idx) => {
                const isCurrent = idx === currentRoundIdx;
                const hasPick = picks[idx] !== null;
                return (
                  <button
                    key={r.round}
                    type="button"
                    onClick={() => setCurrentRoundIdx(idx)}
                    className={`flex-1 py-2 px-2.5 text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                      isCurrent
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : hasPick
                          ? 'bg-[#FFFFFF] text-[#171717] border-[#171717]/40'
                          : 'bg-[#F7F6F2] text-[#5C5A54] border-[#DFDDD4]'
                    }`}
                  >
                    R0{r.round} {hasPick ? '· 선택됨' : ''}
                  </button>
                );
              })}
            </div>

            {/* 5x5 Tile Grid */}
            <div
              role="grid"
              tabIndex={0}
              onKeyDown={handleGridKeyDown}
              aria-label={`라운드 ${activeRound.round} 5x5 색상 타일 그리드. 방향키와 Enter로 타일을 선택할 수 있습니다.`}
              className="w-full max-w-[380px] aspect-square bg-[#F7F6F2] p-3 border border-[#171717] grid grid-cols-5 gap-2 sm:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345BFF]"
            >
              {Array.from({ length: 25 }).map((_, tileIdx) => {
                const isTarget = tileIdx === activeRound.targetIndex;
                const isUserPick = picks[currentRoundIdx] === tileIdx;
                const isKeyboardFocus = focusedTile === tileIdx;
                const bgHex = isTarget ? activeRound.variantHex : activeRound.baseHex;

                const row = Math.floor(tileIdx / 5) + 1;
                const col = (tileIdx % 5) + 1;

                return (
                  <button
                    key={tileIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleTileSelect(tileIdx)}
                    aria-label={`${row}행 ${col}열 타일${isUserPick ? ' (선택됨)' : ''}`}
                    style={{ backgroundColor: bgHex }}
                    className={`relative w-full h-full transition-transform duration-100 cursor-pointer focus:outline-none ${
                      !submitted && 'hover:scale-[0.96] active:scale-90'
                    } ${
                      isUserPick && !submitted
                        ? 'ring-2 ring-offset-2 ring-[#171717]'
                        : isKeyboardFocus && !submitted
                          ? 'ring-1 ring-[#171717]/40'
                          : ''
                    } ${
                      submitted && isTarget
                        ? 'ring-3 ring-offset-2 ring-[#345BFF] z-10'
                        : submitted && isUserPick && !isTarget
                          ? 'ring-2 ring-offset-2 ring-[#171717]'
                          : ''
                    }`}
                  >
                    {/* Explicit non-hue-only text/glyph markers after submission */}
                    {submitted && isTarget && (
                      <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-bold text-white bg-[#171717]/55">
                        정답
                      </span>
                    )}
                    {submitted && isUserPick && !isTarget && (
                      <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-bold text-white bg-[#171717]/45">
                        선택
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Stage Caption */}
            <div className="w-full max-w-[380px] flex items-center justify-between text-xs text-[#5C5A54] mt-5 font-mono tabular-nums">
              <span>{activeRound.difficultyLabel}</span>
              <span>배점 {activeRound.points}점</span>
            </div>
          </div>
        </div>

        {/* Right Status & OKLCH Analysis Deck */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-[#EFECE6] border border-[#DFDDD4] p-6 gap-6">
          <div className="space-y-5">
            <div>
              <h2 className="text-sm font-bold text-[#171717] mb-3">라운드 진행 현황</h2>
              <div className="space-y-2.5">
                {rounds.map((r, idx) => {
                  const picked = picks[idx];
                  const isCorrect = picked === r.targetIndex;
                  return (
                    <div
                      key={r.round}
                      onClick={() => setCurrentRoundIdx(idx)}
                      className={`p-3.5 border cursor-pointer transition-colors ${
                        currentRoundIdx === idx
                          ? 'bg-[#FFFFFF] border-[#171717]'
                          : 'bg-[#F7F6F2] border-[#DFDDD4]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono tabular-nums mb-1">
                        <span className="font-semibold text-[#171717]">
                          ROUND 0{r.round} · {r.paletteName}
                        </span>
                        <span className="text-[#5C5A54]">{r.points} PTS</span>
                      </div>

                      {!submitted ? (
                        <p className="text-xs text-[#5C5A54]">
                          {picked !== null
                            ? `선택 완료 (${Math.floor(picked / 5) + 1}행 ${(picked % 5) + 1}열) — 클릭하여 수정 가능`
                            : '타일을 클릭해 선택해 주세요'}
                        </p>
                      ) : (
                        <div className="space-y-1 pt-1 text-xs font-mono tabular-nums">
                          <p className={isCorrect ? 'text-[#345BFF] font-semibold' : 'text-[#171717]'}>
                            {isCorrect
                              ? `✓ 정답 (+${r.points}점)`
                              : `✕ 오답 (정답: ${Math.floor(r.targetIndex / 5) + 1}행 ${(r.targetIndex % 5) + 1}열)`}
                          </p>
                          <p className="text-[11px] text-[#5C5A54]">
                            지각 색차 ΔE_OK: {r.deltaEOk.toFixed(2)} · {formatOklchLabel(r.variantOklch)}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="text-xs text-[#5C5A54] leading-relaxed">
              주변 배경 밝기와 인접 타일의 동시 대비(Simultaneous Contrast) 때문에 동일한 RGB 간격이라도 채도와 색상각에 따라 체감 난이도가 달라집니다.
            </div>
          </div>

          {!submitted ? (
            <button
              type="button"
              disabled={!allRoundsPicked}
              onClick={handleSubmit}
              className="w-full py-4 px-5 bg-[#171717] hover:bg-[#345BFF] disabled:bg-[#C8C5BC] disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Check className="w-4 h-4" />
              <span>
                {allRoundsPicked
                  ? '완료 — 3라운드 색채 채점하기'
                  : `3개 라운드를 모두 선택하세요 (${picks.filter((p) => p !== null).length}/3)`}
              </span>
            </button>
          ) : (
            <div className="space-y-4 border-t border-[#171717] pt-4">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs text-[#5C5A54]">TEST 04 SCORE</span>
                <span className="font-display text-3xl font-extrabold text-[#345BFF] tabular-nums">
                  {earnedScore} <span className="text-base font-mono text-[#5C5A54]">/ 20점</span>
                </span>
              </div>
              <p className="font-mono text-xs text-[#171717] tabular-nums">
                총 3라운드 중 {correctRoundsCount}개 라운드 변별 성공
              </p>
              <p className="text-xs text-[#5C5A54] leading-relaxed">
                상단 R01~R03 탭을 클릭하면 각 라운드의 정답 타일 위치와 OKLCH 지각 색차(ΔE_OK) 수치를 비교할 수 있습니다.
              </p>
              <button
                type="button"
                onClick={onNext}
                className="w-full py-4 px-5 bg-[#345BFF] hover:bg-[#171717] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>마지막 테스트로 이동 (05/05)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
