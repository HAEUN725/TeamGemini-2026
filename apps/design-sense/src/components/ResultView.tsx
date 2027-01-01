import { useEffect, useMemo, useState } from 'react';
import { Check, Download, RotateCcw, Share2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { TestId, TestResultRecord } from '../types/game';
import {
  analyzeStrengthsAndGrowth,
  getGradeForScore,
  TEST_CATALOG,
} from '../utils/scoring';
import { generateResultPosterPng } from '../utils/shareImage';

interface ResultViewProps {
  results: Partial<Record<TestId, TestResultRecord>>;
  onRetryAll: () => void;
}

export default function ResultView({ results, onRetryAll }: ResultViewProps) {
  const prefersReducedMotion = useReducedMotion();

  const totalScore = useMemo(
    () =>
      TEST_CATALOG.reduce((sum, item) => sum + (results[item.id]?.score ?? 0), 0),
    [results]
  );

  const grade = useMemo(() => getGradeForScore(totalScore), [totalScore]);
  const diagnostics = useMemo(() => analyzeStrengthsAndGrowth(results), [results]);

  const [displayScore, setDisplayScore] = useState<number>(
    prefersReducedMotion ? totalScore : 0
  );
  const [posterPreviewUrl, setPosterPreviewUrl] = useState<string>('');
  const [posterBlob, setPosterBlob] = useState<Blob | null>(null);
  const [isGeneratingImg, setIsGeneratingImg] = useState<boolean>(false);
  const [shareStatus, setShareStatus] = useState<string>('');

  // Smooth score count-up respecting prefers-reduced-motion
  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayScore(totalScore);
      return;
    }
    let frameId = 0;
    const duration = 850;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(totalScore * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [totalScore, prefersReducedMotion]);

  // Pre-render 1080x1350 PNG poster in background for instant preview & download
  useEffect(() => {
    let active = true;
    const buildPoster = async () => {
      setIsGeneratingImg(true);
      const url = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : 'design-sense-test.app';
      const { dataUrl, blob } = await generateResultPosterPng(totalScore, results, url);
      if (active) {
        setPosterPreviewUrl(dataUrl);
        setPosterBlob(blob);
        setIsGeneratingImg(false);
      }
    };
    buildPoster();
    return () => {
      active = false;
    };
  }, [totalScore, results]);

  const handleDownloadImage = async () => {
    let targetUrl = posterPreviewUrl;
    if (!targetUrl) {
      setIsGeneratingImg(true);
      const origin = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '';
      const generated = await generateResultPosterPng(totalScore, results, origin);
      targetUrl = generated.dataUrl;
      setPosterPreviewUrl(generated.dataUrl);
      setPosterBlob(generated.blob);
      setIsGeneratingImg(false);
    }

    if (!targetUrl) return;
    const link = document.createElement('a');
    link.href = targetUrl;
    link.download = `design-sense-test-${totalScore}pts-${grade.tier}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShareStatus('1080×1350px 결과 이미지가 PNG로 저장되었습니다.');
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareTitle = 'DESIGN SENSE TEST — 당신의 디자인 감각은 몇 점?';
    const shareText = `내 디자인 감각 점수는 ${totalScore}/100점 (${grade.tier}등급 — ${grade.title})! “${grade.quote}” 당신의 눈은 얼마나 정확한지 테스트해 보세요.`;

    // 1. Try native Web Share API
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        // Attempt sharing with image file if supported, else share text + URL
        if (
          posterBlob &&
          typeof navigator.canShare === 'function'
        ) {
          const file = new File([posterBlob], `design-sense-${totalScore}.png`, {
            type: 'image/png',
          });
          if (navigator.canShare({ files: [file], title: shareTitle, text: shareText, url: shareUrl })) {
            await navigator.share({
              title: shareTitle,
              text: shareText,
              url: shareUrl,
              files: [file],
            });
            setShareStatus('공유 창을 통해 결과를 전달했습니다.');
            return;
          }
        }

        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        setShareStatus('공유 창을 통해 링크를 전달했습니다.');
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        // Fall through to clipboard copy
      }
    }

    // 2. Clipboard Copy Fallback
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setShareStatus('결과 요약과 사이트 링크가 클립보드에 복사되었습니다.');
    } catch {
      setShareStatus(`링크를 복사해 공유해 주세요: ${shareUrl}`);
    }
  };

  return (
    <main className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-24">
      {/* Top Meta Rule */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#171717] font-mono text-xs text-[#5C5A54] tabular-nums">
        <span className="text-[#171717] font-semibold">FINAL EVALUATION REPORT</span>
        <span>5 EXPERIMENTS COMPLETED · MAX 100 PTS</span>
      </div>

      {/* Hero Score & Grade Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-10 sm:py-14 border-b border-[#DFDDD4] items-stretch">
        {/* Left: Giant Score & Grade Summary */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="font-display text-sm sm:text-base font-extrabold tracking-wider text-[#345BFF] mb-3">
              YOUR DESIGN SENSE
            </p>

            <div className="flex items-baseline gap-4 mb-6">
              <span
                className="font-display font-extrabold text-[#171717] leading-none tracking-[-0.04em] tabular-nums"
                style={{ fontSize: 'clamp(4.75rem, 11vw, 8.75rem)' }}
              >
                {displayScore}
              </span>
              <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#5C5A54] tabular-nums">
                / 100
              </span>
            </div>

            <div className="pt-6 border-t border-[#DFDDD4] space-y-3">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="inline-block px-3 py-1 bg-[#345BFF] text-white font-display text-xl sm:text-2xl font-extrabold">
                  {grade.tier} 등급
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight">
                  {grade.tier} — {grade.title}
                </h1>
              </div>

              <p className="text-lg sm:text-xl font-semibold text-[#171717]">
                “{grade.quote}”
              </p>
              <p className="text-sm sm:text-base text-[#5C5A54] leading-relaxed max-w-[56ch]">
                {grade.detail}
              </p>
            </div>
          </div>

          {/* Primary Share / Download / Retry Action Row */}
          <div className="pt-8 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={isGeneratingImg}
                onClick={handleDownloadImage}
                className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#345BFF] hover:bg-[#171717] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>결과 이미지 저장하기</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#171717] hover:bg-[#345BFF] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Share2 className="w-4 h-4" />
                <span>친구에게 공유하기</span>
              </button>

              <button
                type="button"
                onClick={onRetryAll}
                className="inline-flex items-center gap-2 px-5 py-4 border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                <span>다시 도전하기</span>
              </button>
            </div>

            {shareStatus && (
              <p
                role="status"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#345BFF]"
              >
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>{shareStatus}</span>
              </p>
            )}
          </div>
        </div>

        {/* Right: 5-Test Bar Chart Breakdown */}
        <div className="lg:col-span-5 bg-[#EFECE6] border border-[#171717] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#DFDDD4] pb-3 mb-6">
              <h2 className="text-sm font-bold text-[#171717]">5개 영역별 상세 점수</h2>
              <span className="font-mono text-xs text-[#5C5A54] tabular-nums">EACH / 20 PTS</span>
            </div>

            <div className="space-y-5">
              {TEST_CATALOG.map((meta, idx) => {
                const rec = results[meta.id];
                const score = rec?.score ?? 0;
                const ratio = Math.max(0, Math.min(1, score / 20));

                return (
                  <div key={meta.id} className="space-y-1.5">
                    <div className="flex items-baseline justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[#5C5A54] tabular-nums">
                          0{meta.index}
                        </span>
                        <span className="font-display font-bold text-[#171717]">
                          {meta.titleEn}
                        </span>
                        <span className="text-[#5C5A54] hidden sm:inline">
                          · {meta.titleKo}
                        </span>
                      </div>
                      <span className="font-mono font-semibold text-[#171717] tabular-nums">
                        {String(score).padStart(2, '0')} / 20
                      </span>
                    </div>

                    <div className="w-full h-3 bg-[#DFDDD4] overflow-hidden">
                      <motion.div
                        className={`h-full w-full origin-left ${
                          score >= 17 ? 'bg-[#345BFF]' : 'bg-[#171717]'
                        }`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: Math.max(0.03, ratio) }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.55,
                                delay: idx * 0.08,
                                ease: [0.16, 1, 0.3, 1],
                              }
                        }
                      />
                    </div>

                    {rec?.accuracyLabel && (
                      <p className="font-mono text-[11px] text-[#5C5A54] tabular-nums">
                        {rec.accuracyLabel}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] text-[#5C5A54] border-t border-[#DFDDD4] pt-4 mt-6 leading-relaxed">
            17점 이상을 기록한 우수 항목은 코발트 블루 막대로 표시됩니다.
          </p>
        </div>
      </section>

      {/* Strengths, Growth Area & Live 1080x1350 Share Card Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-xl font-bold text-[#171717] tracking-tight">
            감각 진단 리포트
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Strength Card */}
            <div className="p-6 bg-[#FFFFFF] border border-[#DFDDD4] space-y-3">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#345BFF] font-semibold">STRENGTH · 강점 영역</span>
                <span className="text-[#171717] font-semibold tabular-nums">
                  {diagnostics.strongest.score} / 20점
                </span>
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#171717]">
                {diagnostics.strongest.meta.titleEn} ({diagnostics.strongest.meta.titleKo})
              </h3>
              <p className="text-xs sm:text-sm text-[#5C5A54] leading-relaxed">
                {diagnostics.strongest.comment}
              </p>
            </div>

            {/* Growth Area Card */}
            <div className="p-6 bg-[#FFFFFF] border border-[#DFDDD4] space-y-3">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#5C5A54] font-semibold">FOCUS · 보완할 영역</span>
                <span className="text-[#171717] font-semibold tabular-nums">
                  {diagnostics.weakest.score} / 20점
                </span>
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#171717]">
                {diagnostics.weakest.meta.titleEn} ({diagnostics.weakest.meta.titleKo})
              </h3>
              <p className="text-xs sm:text-sm text-[#5C5A54] leading-relaxed">
                {diagnostics.weakest.tip}
              </p>
            </div>
          </div>

          {/* Grade Scale Reference Table */}
          <div className="p-6 bg-[#EFECE6] border border-[#DFDDD4] space-y-3">
            <h3 className="text-xs font-mono font-semibold text-[#5C5A54]">
              GRADE SCALE REFERENCE
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
              {[
                { t: 'S', range: '95–100', name: '픽셀 장인' },
                { t: 'A', range: '85–94', name: '디테일 감별사' },
                { t: 'B', range: '70–84', name: '감각 있는 디자이너' },
                { t: 'C', range: '50–69', name: '성장형 디자이너' },
                { t: 'D', range: '0–49', name: '감각 탐험가' },
              ].map((row) => (
                <div
                  key={row.t}
                  className={`p-2.5 border ${
                    grade.tier === row.t
                      ? 'bg-[#FFFFFF] border-[#345BFF]'
                      : 'bg-[#F7F6F2] border-[#DFDDD4]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono tabular-nums mb-1">
                    <span className="font-bold text-[#171717]">{row.t}</span>
                    <span className="text-[11px] text-[#5C5A54]">{row.range}</span>
                  </div>
                  <p className="text-[#171717] font-medium">{row.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mandatory Fun / Educational Disclaimer */}
          <p className="text-xs text-[#5C5A54] leading-relaxed pt-2">
            ※ 안내: 본 테스트의 점수는 이 사이트의 인터랙티브 미니게임 기준(광학 중심 근사치, 시각적 무게 모델 등)에 따른 재미 및 학습용 평가이며, 개인의 전문적인 디자인 실무 역량이나 창의성을 검증하는 절대적 결과가 아닙니다.
          </p>
        </div>

        {/* Right: 1080x1350 Shareable Poster Preview */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#171717]">공유용 결과 이미지 미리보기</h2>
            <span className="font-mono text-xs text-[#5C5A54] tabular-nums">1080 × 1350 PNG</span>
          </div>

          <div className="border border-[#171717] bg-[#EFECE6] p-4 flex items-center justify-center">
            {posterPreviewUrl ? (
              <img
                src={posterPreviewUrl}
                alt={`DESIGN SENSE TEST 결과 포스터: 총점 ${totalScore}점, 등급 ${grade.tier} ${grade.title}`}
                referrerPolicy="no-referrer"
                className="w-full max-w-[340px] aspect-[4/5] object-contain border border-[#DFDDD4] bg-[#F7F6F2]"
              />
            ) : (
              <div className="w-full max-w-[340px] aspect-[4/5] bg-[#F7F6F2] border border-[#DFDDD4] flex items-center justify-center font-mono text-xs text-[#5C5A54]">
                포스터 이미지 렌더링 중...
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
