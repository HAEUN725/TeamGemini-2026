import { useEffect, useMemo, useRef, useState } from 'react';
import { Download, RotateCcw, Copy, Check, Share2, ChevronDown, ChevronUp } from 'lucide-react';
import { TestResult } from '../types/game';
import {
  GRADE_TIERS,
  buildDynamicCommentary,
  buildXShareText,
  getGradeTier,
  getNextGradeInfo,
} from '../data/results';
import { downloadPosterPng, renderResultPosterCanvas } from '../utils/posterExport';
import { playClick } from '../utils/sound';

interface ResultViewProps {
  results: TestResult[];
  onRetry: () => void;
}

export function ResultView({ results, onRetry }: ResultViewProps) {
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const totalScore = useMemo(
    () => results.reduce((sum, r) => sum + r.score, 0),
    [results]
  );

  const grade = useMemo(() => getGradeTier(totalScore), [totalScore]);
  const nextGrade = useMemo(() => getNextGradeInfo(totalScore), [totalScore]);

  const { strongest, weakest } = useMemo(() => {
    const sorted = [...results].sort((a, b) => b.score - a.score);
    return {
      strongest: sorted[0],
      weakest: sorted[sorted.length - 1],
    };
  }, [results]);

  const commentary = useMemo(
    () => buildDynamicCommentary(totalScore, strongest, weakest),
    [totalScore, strongest, weakest]
  );

  const siteUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '';

  const shareText = useMemo(
    () => buildXShareText(totalScore, siteUrl),
    [totalScore, siteUrl]
  );

  const xIntentHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  // Generate crisp 1080x1350 editorial poster PNG once fonts are loaded
  useEffect(() => {
    let active = true;
    const generate = async () => {
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Proceed with fallback fonts
        }
      }
      if (!active) return;

      const now = new Date();
      const dateLabel = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;

      const canvas = renderResultPosterCanvas({
        totalScore,
        grade,
        results,
        strongest,
        weakest,
        commentary,
        dateLabel,
      });
      canvasRef.current = canvas;
      setPosterUrl(canvas.toDataURL('image/png'));
    };

    generate();
    return () => {
      active = false;
    };
  }, [totalScore, grade, results, strongest, weakest, commentary]);

  const handleDownload = () => {
    playClick();
    if (canvasRef.current) {
      downloadPosterPng(canvasRef.current, totalScore);
    }
  };

  const handleCopyShare = async () => {
    playClick();
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <main className="min-h-[calc(100vh-3.5rem)] lab-grid-bg py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Score Banner & 2-Column Editorial Report */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Detailed Diagnostic Report */}
          <div className="lg:col-span-7 space-y-6">
            {/* Hero Grade & Score Block (Grade on top, Score directly underneath) */}
            <div className="bg-[#0A0A0A] text-white p-6 sm:p-9 lab-grid-dark">
              <div className="flex items-center justify-between font-mono text-xs text-neutral-400 pb-4 border-b border-white/15">
                <span>FINAL EVALUATION REPORT</span>
                <span className="text-[#CCFF00]">{grade.englishTag}</span>
              </div>

              {/* 1. Primary Focal Anchor: Grade Stamp + Grade Title */}
              <div className="mt-6 flex items-center gap-4 sm:gap-5">
                <div className="w-16 h-16 sm:w-22 sm:h-22 bg-[#CCFF00] text-[#0A0A0A] flex flex-col items-center justify-center shrink-0">
                  <span className="font-mono text-[10px] font-bold tracking-widest leading-none">
                    GRADE
                  </span>
                  <span className="font-mono text-3xl sm:text-5xl font-extrabold leading-none mt-1 tabular-nums">
                    {grade.rank}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-neutral-400 tabular-nums">
                    {grade.rangeLabel} 구간
                  </p>
                  <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white mt-0.5 leading-tight">
                    {grade.title}
                  </h1>
                </div>
              </div>

              {/* 2. Score directly underneath Grade */}
              <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs text-neutral-400 mr-1">TOTAL SCORE</span>
                  <span className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums leading-none text-white">
                    {totalScore}
                  </span>
                  <span className="font-mono text-lg sm:text-xl text-neutral-500">
                    / 100
                  </span>
                </div>
                {nextGrade && (
                  <p className="text-xs sm:text-sm text-[#CCFF00] font-medium tabular-nums">
                    다음 등급 {nextGrade.nextTier.rank} ({nextGrade.nextTier.title})까지 +{nextGrade.pointsNeeded}점
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mt-5 pt-5 border-t border-white/15">
                {commentary}
              </p>
            </div>

            {/* Strongest vs Weakest 2-Column Diagnostic Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-neutral-200 p-5">
                <p className="font-mono text-xs text-[#1D4ED8] font-semibold">
                  STRONGEST SKILL · 가장 뛰어난 능력
                </p>
                <p className="font-display text-lg font-extrabold text-[#0A0A0A] mt-1.5">
                  {strongest.skillName}
                </p>
                <p className="font-mono text-xs text-neutral-500 mt-1 tabular-nums">
                  {strongest.title} · {strongest.score} / 20점
                </p>
              </div>
              <div className="bg-white border border-neutral-200 p-5">
                <p className="font-mono text-xs text-neutral-500 font-semibold">
                  WEAKEST SKILL · 가장 부족한 능력
                </p>
                <p className="font-display text-lg font-extrabold text-[#0A0A0A] mt-1.5">
                  {weakest.skillName}
                </p>
                <p className="font-mono text-xs text-neutral-500 mt-1 tabular-nums">
                  {weakest.title} · {weakest.score} / 20점
                </p>
              </div>
            </div>

            {/* 5-Test Score Breakdown with Expandable Details */}
            <div className="bg-white border border-neutral-200 p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 mb-2">
                <h2 className="font-display text-base font-bold text-[#0A0A0A]">
                  문제별 세부 점수 및 진단
                </h2>
                <span className="font-mono text-xs text-neutral-500">5 TRIALS × 20 PTS</span>
              </div>

              <div className="divide-y divide-neutral-100">
                {results.map((res, idx) => {
                  const isOpen = expandedId === res.testId;
                  const pct = Math.round((res.score / 20) * 100);
                  return (
                    <div key={res.testId} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          setExpandedId(isOpen ? null : res.testId);
                        }}
                        className="w-full text-left cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="font-mono text-xs text-neutral-400 tabular-nums shrink-0 mt-0.5">
                              0{idx + 1}
                            </span>
                            <div className="min-w-0">
                              <span className="font-display text-sm font-bold text-[#0A0A0A] group-hover:text-[#1D4ED8] transition-colors block sm:inline">
                                {res.title}
                              </span>
                              <span className="text-xs text-neutral-500 block sm:inline sm:ml-2">
                                {res.skillName}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono text-sm font-extrabold tabular-nums text-[#0A0A0A]">
                              {res.score} / 20
                            </span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                            )}
                          </div>
                        </div>

                        <div className="mt-2 h-1.5 w-full bg-neutral-100 overflow-hidden">
                          <div
                            className={`h-full ${
                              res.score >= 16
                                ? 'bg-[#1D4ED8]'
                                : res.score >= 12
                                  ? 'bg-[#0A0A0A]'
                                  : 'bg-neutral-400'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="mt-3 pt-3 border-t border-neutral-100 space-y-2 text-xs">
                          <p className="text-neutral-600">{res.summary}</p>
                          <ul className="space-y-1.5 pt-1">
                            {res.breakdown.map((b) => (
                              <li
                                key={b.label}
                                className="flex items-start justify-between gap-3 text-neutral-700"
                              >
                                <span>
                                  <strong>{b.label}</strong> — {b.note}
                                </span>
                                <span className="font-mono font-semibold tabular-nums shrink-0">
                                  {b.earned}/{b.max}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Full 7-Tier Grade Table (등급표) */}
            <div className="bg-white border border-neutral-200 p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 mb-3">
                <h2 className="font-display text-base font-bold text-[#0A0A0A]">
                  전체 등급표
                </h2>
                <span className="font-mono text-xs text-neutral-500">
                  GRADE SYSTEM · S+ TO F
                </span>
              </div>

              <ol className="divide-y divide-neutral-100">
                {GRADE_TIERS.map((tier) => {
                  const isCurrent = tier.rank === grade.rank;
                  return (
                    <li
                      key={tier.rank}
                      className={`px-3 py-2.5 flex items-center justify-between gap-3 transition-colors ${
                        isCurrent ? 'bg-[#0A0A0A] text-white' : 'text-neutral-700'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 font-mono text-sm font-extrabold tabular-nums shrink-0 ${
                            isCurrent ? 'text-[#CCFF00]' : 'text-[#0A0A0A]'
                          }`}
                        >
                          {tier.rank}
                        </span>
                        <span
                          className={`text-xs sm:text-sm truncate ${
                            isCurrent ? 'font-bold text-white' : 'font-medium text-neutral-800'
                          }`}
                        >
                          {tier.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        {isCurrent && (
                          <span className="font-mono text-[11px] font-bold text-[#CCFF00] whitespace-nowrap">
                            내 등급
                          </span>
                        )}
                        <span
                          className={`font-mono text-xs tabular-nums whitespace-nowrap ${
                            isCurrent ? 'text-neutral-300' : 'text-neutral-400'
                          }`}
                        >
                          {tier.rangeLabel}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Right Column: 1080x1350 Graphic Poster Preview & Share Actions */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-neutral-200 p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-mono text-neutral-500">RESULT POSTER · 1080 × 1350 PX</span>
                <span className="font-mono text-[#1D4ED8] font-semibold">4:5 PNG</span>
              </div>

              <div className="aspect-[4/5] w-full bg-[#0A0A0A] border border-neutral-200 overflow-hidden flex items-center justify-center">
                {posterUrl ? (
                  <img
                    src={posterUrl}
                    alt={`디자인 재능 테스트 3탄 결과 포스터 ${totalScore}점`}
                    className="w-full h-full object-contain block"
                  />
                ) : (
                  <span className="font-mono text-xs text-neutral-400">포스터 생성 중...</span>
                )}
              </div>

              {/* Primary Export & Share Buttons */}
              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!posterUrl}
                  className="w-full h-12 px-5 bg-[#0A0A0A] text-white font-semibold text-sm hover:bg-[#1D4ED8] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>결과 이미지 저장</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={xIntentHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClick()}
                    className="h-11 px-4 bg-[#CCFF00] text-[#0A0A0A] font-bold text-xs sm:text-sm hover:brightness-95 transition-all inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>X에 공유</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyShare}
                    className="h-11 px-4 bg-white border border-neutral-300 text-[#0A0A0A] font-semibold text-xs sm:text-sm hover:border-[#0A0A0A] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                        <span>복사 완료</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>문구 복사</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    onRetry();
                  }}
                  className="w-full h-11 px-5 bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>다시 도전하기 (새 문제 세트)</span>
                </button>
              </div>
            </div>

            {/* X Share Preview Copy */}
            <div className="bg-white border border-neutral-200 p-4 text-xs text-neutral-600">
              <p className="font-mono text-[11px] text-neutral-400 mb-1.5">X SHARE PREVIEW</p>
              <p className="whitespace-pre-line leading-relaxed text-[#0A0A0A]">{shareText}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
