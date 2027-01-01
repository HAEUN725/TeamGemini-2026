import React, { useMemo, useState } from 'react';
import { Check, Download, Link2, RotateCcw, Share2, X } from 'lucide-react';
import { ERAS } from '../data/eras';
import { EraPosterStore } from '../hooks/useEraPosters';
import { ERA_ORDER, EraId, SpecimenId, TestResult } from '../types/designTest';
import { downloadDataUrl, generateResultPosterDataUrl } from '../utils/posterGenerator';
import { encodeAnswersToCode } from '../utils/scoring';
import { ResultEraHero } from './ResultEraHero';

interface ResultScreenProps {
  result: TestResult;
  answers: Record<number, SpecimenId> | null;
  posterStore: EraPosterStore;
  isPreviewMode?: boolean;
  onRestart: () => void;
  onInspectEra: (eraId: EraId) => void;
  onReturnToMyResult?: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  answers,
  posterStore,
  isPreviewMode = false,
  onRestart,
  onInspectEra,
  onReturnToMyResult,
}) => {
  const [copied, setCopied] = useState(false);
  const [isGeneratingPoster, setIsGeneratingPoster] = useState(false);
  const [posterPreviewUrl, setPosterPreviewUrl] = useState<string | null>(null);
  const [posterError, setPosterError] = useState<string | null>(null);

  const era = result.winningEra;
  const {
    posters,
    variantCountByEra,
    activePositionByEra,
    cyclePoster,
  } = posterStore;
  const artworkUrl = posters[era.id];
  const variantCount = variantCountByEra[era.id] ?? 1;
  const activeVariantPosition = activePositionByEra[era.id] ?? 1;

  const compatibleEra = ERAS[era.compatibleEraId];
  const oppositeEra = ERAS[era.oppositeEraId];
  const isDarkEra = era.id === '1995' || era.id === '2035';

  // Era-specific page shell classes so the ENTIRE result page breathes the winning era
  const pageShellStyle: React.CSSProperties = {
    backgroundColor: era.palette.bg,
    color: era.palette.text,
  };

  const cardSurfaceStyle: React.CSSProperties = {
    backgroundColor: era.palette.surface,
    borderColor: isDarkEra ? 'rgba(255,255,255,0.16)' : 'rgba(17,17,17,0.14)',
  };

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const url = new URL(window.location.href);
    url.search = '';
    if (answers && !isPreviewMode) {
      url.searchParams.set('r', encodeAnswersToCode(answers));
    } else {
      url.searchParams.set('era', era.id);
    }
    return url.toString();
  }, [answers, era.id, isPreviewMode]);

  const twitterShareHref = useMemo(() => {
    const text = `내 디자인 감각은 ${era.year}년 [${era.title}]!\n“${era.oneLiner}”\n\nDESIGN TIME MACHINE에서 나의 디자인 시대 확인하기`;
    const params = new URLSearchParams({
      text,
      url: shareUrl,
    });
    return `https://twitter.com/intent/tweet?${params.toString()}`;
  }, [era.year, era.title, era.oneLiner, shareUrl]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted iframe/clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSavePoster = async () => {
    setPosterError(null);
    setIsGeneratingPoster(true);
    try {
      const dataUrl = await generateResultPosterDataUrl(era, artworkUrl);
      setPosterPreviewUrl(dataUrl);
      // Trigger direct download immediately; preview modal also stays open for mobile long-press save
      downloadDataUrl(dataUrl, `design-time-machine-${era.year}.png`);
    } catch {
      setPosterError('포스터 이미지를 생성하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsGeneratingPoster(false);
    }
  };

  return (
    <div
      style={pageShellStyle}
      className={`min-h-screen transition-colors duration-300 ${
        era.id === '1978' ? 'paper-grain' : ''
      } ${era.id === '2003' ? 'y2k-grid' : ''} ${era.id === '2012' ? 'skeuo-linen' : ''} ${
        era.id === '2035' ? 'future-grid' : ''
      }`}
    >
      {/* Top Bar */}
      <header
        className="sticky top-0 z-30 backdrop-blur-sm border-b"
        style={{
          backgroundColor: `${era.palette.bg}EB`,
          borderColor: isDarkEra ? 'rgba(255,255,255,0.14)' : 'rgba(17,17,17,0.12)',
        }}
      >
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onRestart}
            className="font-display text-xs sm:text-sm tracking-tight min-w-0 truncate min-h-[44px] flex items-center cursor-pointer"
          >
            DESIGN TIME MACHINE
          </button>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {isPreviewMode && onReturnToMyResult && (
              <button
                type="button"
                onClick={onReturnToMyResult}
                className="px-2.5 sm:px-3 py-1.5 min-h-[38px] text-[11px] sm:text-xs font-semibold border cursor-pointer whitespace-nowrap"
                style={{
                  borderColor: era.palette.border,
                  color: era.palette.text,
                }}
              >
                <span className="sm:hidden">내 결과</span>
                <span className="hidden sm:inline">내 결과로 돌아가기</span>
              </button>
            )}
            <button
              type="button"
              onClick={onRestart}
              className="px-2.5 sm:px-3.5 py-2 min-h-[38px] text-[11px] sm:text-xs font-bold cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: era.palette.accent,
                color: era.palette.accentText,
              }}
            >
              <span className="sm:hidden">다시하기</span>
              <span className="hidden sm:inline">다시 테스트하기</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Poster & Analysis Body */}
      <main className="max-w-[1040px] mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-6 sm:space-y-8">
        {isPreviewMode && (
          <div
            className="px-4 py-3 border text-xs sm:text-sm flex flex-wrap items-center justify-between gap-3"
            style={cardSurfaceStyle}
          >
            <span>
              현재 <strong>{era.year} — {era.title}</strong> 결과 포스터를 미리 보고 있습니다.
            </span>
            <div className="flex items-center gap-2">
              {onReturnToMyResult && (
                <button
                  type="button"
                  onClick={onReturnToMyResult}
                  className="underline font-semibold cursor-pointer"
                >
                  내 결과 보기
                </button>
              )}
              <button
                type="button"
                onClick={onRestart}
                className="underline font-semibold cursor-pointer"
              >
                직접 테스트하기
              </button>
            </div>
          </div>
        )}

        {/* 1. Bespoke Era-Specific Museum Poster Hero */}
        <ResultEraHero
          era={era}
          artworkUrl={artworkUrl}
          variantCount={variantCount}
          activeVariantPosition={activeVariantPosition}
          onCycleArtwork={() => cyclePoster(era.id)}
        />

        {/* 2. Primary Action Bar (Save 1080×1350 Poster / Share X / Copy Link / Retake) */}
        <section
          aria-label="결과 공유 및 저장"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
        >
          <button
            type="button"
            onClick={handleSavePoster}
            disabled={isGeneratingPoster}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-3.5 min-h-[48px] text-xs sm:text-sm font-bold transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: era.palette.accent,
              color: era.palette.accentText,
            }}
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isGeneratingPoster ? '이미지 생성 중...' : '결과 이미지 저장'}</span>
          </button>

          <a
            href={twitterShareHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-3.5 min-h-[48px] text-xs sm:text-sm font-bold border transition-opacity hover:opacity-85 whitespace-nowrap"
            style={cardSurfaceStyle}
          >
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>X(트위터) 공유</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-3.5 min-h-[48px] text-xs sm:text-sm font-bold border transition-opacity hover:opacity-85 cursor-pointer whitespace-nowrap"
            style={cardSurfaceStyle}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>링크 복사 완료</span>
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>링크 복사</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-3.5 min-h-[48px] text-xs sm:text-sm font-bold border transition-opacity hover:opacity-85 cursor-pointer whitespace-nowrap"
            style={cardSurfaceStyle}
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>다시 테스트하기</span>
          </button>
        </section>

        {posterError && (
          <p className="text-xs font-medium text-red-600">{posterError}</p>
        )}

        {/* 3. Signature Traits (3) + Working Habit Interpretation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 3 Signature Design Traits */}
          <div className="lg:col-span-5 border p-6 sm:p-7" style={cardSurfaceStyle}>
            <p
              className="font-mono-code text-xs uppercase tracking-widest mb-4"
              style={{ color: era.palette.muted }}
            >
              01 · SIGNATURE TRAITS
            </p>
            <h2 className="text-lg sm:text-xl font-black mb-5">
              대표적인 디자인 특징 3가지
            </h2>
            <ol className="space-y-4">
              {era.features.map((feat, idx) => (
                <li
                  key={feat}
                  className="pt-3.5 first:pt-0 border-t first:border-t-0 flex items-baseline gap-3"
                  style={{
                    borderColor: isDarkEra ? 'rgba(255,255,255,0.12)' : 'rgba(17,17,17,0.1)',
                  }}
                >
                  <span
                    className="font-mono-code text-xs font-bold tabular-nums shrink-0"
                    style={{ color: era.palette.accent === era.palette.surface ? era.palette.text : era.palette.accent }}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-[15px] leading-relaxed font-medium">
                    {feat}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Working Habit Interpretation */}
          <div className="lg:col-span-7 border p-6 sm:p-7 flex flex-col justify-between" style={cardSurfaceStyle}>
            <div>
              <p
                className="font-mono-code text-xs uppercase tracking-widest mb-4"
                style={{ color: era.palette.muted }}
              >
                02 · WORKING HABITS
              </p>
              <h2 className="text-lg sm:text-xl font-black mb-2">
                {era.workHabitTitle}
              </h2>
              <p
                className="text-sm sm:text-[15px] leading-[1.75] mt-3"
                style={{ color: isDarkEra ? '#D8E0EB' : '#353532' }}
              >
                {era.workHabitAnalysis}
              </p>
            </div>

            <div
              className="mt-6 pt-4 border-t text-xs sm:text-sm font-semibold"
              style={{
                borderColor: isDarkEra ? 'rgba(255,255,255,0.12)' : 'rgba(17,17,17,0.1)',
                color: era.palette.muted,
              }}
            >
              한 줄 요약 · {era.designerTrait}
            </div>
          </div>
        </section>

        {/* 4. 9-Era Relative Taste Distribution Graph */}
        <section className="border p-6 sm:p-8" style={cardSurfaceStyle}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p
                className="font-mono-code text-xs uppercase tracking-widest mb-1.5"
                style={{ color: era.palette.muted }}
              >
                03 · TASTE SPECTRUM
              </p>
              <h2 className="text-lg sm:text-xl font-black">
                디자인 시대별 취향 분포
              </h2>
            </div>
            <p className="text-xs" style={{ color: era.palette.muted }}>
              12개 문항 선택 기반 상대 취향 지수 (실제 인구 통계나 백분위가 아닙니다)
            </p>
          </div>

          <div className="space-y-4 sm:space-y-3.5">
            {result.scores.map((item) => {
              const targetEra = ERAS[item.eraId];
              const isWinner = item.eraId === era.id;
              return (
                <div
                  key={item.eraId}
                  className="flex flex-col gap-1.5 sm:grid sm:grid-cols-12 sm:items-center sm:gap-3"
                >
                  <div className="flex items-baseline justify-between gap-2 sm:col-span-4 min-w-0">
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span
                        className={`font-mono-code text-xs sm:text-sm tabular-nums shrink-0 ${
                          isWinner ? 'font-bold' : 'font-medium opacity-75'
                        }`}
                      >
                        {targetEra.year}
                      </span>
                      <span
                        className={`text-xs sm:text-sm truncate ${
                          isWinner ? 'font-bold' : 'opacity-80'
                        }`}
                      >
                        {targetEra.title}
                      </span>
                    </div>
                    <span
                      className={`sm:hidden font-mono-code text-xs tabular-nums shrink-0 ${
                        isWinner ? 'font-bold' : 'opacity-70'
                      }`}
                    >
                      {item.normalizedScore}
                    </span>
                  </div>

                  <div className="sm:col-span-6">
                    <div
                      className="h-2.5 sm:h-3 w-full overflow-hidden"
                      style={{
                        backgroundColor: isDarkEra
                          ? 'rgba(255,255,255,0.1)'
                          : 'rgba(17,17,17,0.08)',
                      }}
                    >
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${Math.max(4, item.normalizedScore)}%`,
                          backgroundColor: isWinner
                            ? era.palette.accent
                            : isDarkEra
                              ? 'rgba(238,244,250,0.42)'
                              : 'rgba(17,17,17,0.34)',
                        }}
                      />
                    </div>
                  </div>

                  <div className="hidden sm:block sm:col-span-2 text-right font-mono-code text-xs tabular-nums">
                    <span className={isWinner ? 'font-bold' : 'opacity-70'}>
                      {item.normalizedScore}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Compatible Era + Opposite Era */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border p-6 sm:p-7 flex flex-col justify-between" style={cardSurfaceStyle}>
            <div>
              <p
                className="font-mono-code text-xs uppercase tracking-widest mb-2"
                style={{ color: era.palette.muted }}
              >
                04 · COMPATIBLE ERA
              </p>
              <h2 className="text-base sm:text-lg font-bold mb-3">
                나와 잘 어울리는 디자인 사조
              </h2>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mb-2">
                <span className="font-display text-2xl sm:text-3xl tabular-nums">
                  {compatibleEra.year}
                </span>
                <span className="text-base sm:text-lg font-black">
                  {compatibleEra.title}
                </span>
              </div>
              <p className="font-mono-code text-xs mb-3 break-words" style={{ color: era.palette.muted }}>
                {compatibleEra.styleName}
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: isDarkEra ? '#D8E0EB' : '#3A3A37' }}
              >
                {era.compatibleReason}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onInspectEra(compatibleEra.id)}
              className="mt-5 self-start text-xs font-bold underline underline-offset-4 min-h-[44px] flex items-center cursor-pointer"
            >
              {compatibleEra.year}년 포스터 스타일 구경하기 →
            </button>
          </div>

          <div className="border p-6 sm:p-7 flex flex-col justify-between" style={cardSurfaceStyle}>
            <div>
              <p
                className="font-mono-code text-xs uppercase tracking-widest mb-2"
                style={{ color: era.palette.muted }}
              >
                05 · OPPOSITE ERA
              </p>
              <h2 className="text-base sm:text-lg font-bold mb-3">
                나와 정반대인 디자인 유형
              </h2>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mb-2">
                <span className="font-display text-2xl sm:text-3xl tabular-nums">
                  {oppositeEra.year}
                </span>
                <span className="text-base sm:text-lg font-black">
                  {oppositeEra.title}
                </span>
              </div>
              <p className="font-mono-code text-xs mb-3 break-words" style={{ color: era.palette.muted }}>
                {oppositeEra.styleName}
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: isDarkEra ? '#D8E0EB' : '#3A3A37' }}
              >
                {era.oppositeReason}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onInspectEra(oppositeEra.id)}
              className="mt-5 self-start text-xs font-bold underline underline-offset-4 min-h-[44px] flex items-center cursor-pointer"
            >
              {oppositeEra.year}년 포스터 스타일 구경하기 →
            </button>
          </div>
        </section>

        {/* 6. Recommended Design Experiment */}
        <section className="border p-6 sm:p-8" style={cardSurfaceStyle}>
          <p
            className="font-mono-code text-xs uppercase tracking-widest mb-2"
            style={{ color: era.palette.muted }}
          >
            06 · RECOMMENDED EXPERIMENT
          </p>
          <h2 className="text-lg sm:text-xl font-black mb-1">
            나에게 추천하는 디자인 실험 — {era.experimentTitle}
          </h2>
          <p
            className="mt-3 text-sm sm:text-base leading-relaxed max-w-3xl"
            style={{ color: isDarkEra ? '#D8E0EB' : '#353532' }}
          >
            {era.experimentPrompt}
          </p>
        </section>

        {/* 7. Explore Other Eras Strip */}
        <section className="border p-6 sm:p-7" style={cardSurfaceStyle}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h2 className="text-sm sm:text-base font-bold">
              다른 시대의 결과 포스터 구경하기
            </h2>
            <span className="font-mono-code text-[11px]" style={{ color: era.palette.muted }}>
              9개 시대 모두 다른 디자인으로 구성됩니다
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
            {ERA_ORDER.map((id) => {
              const active = id === era.id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onInspectEra(id)}
                  className="py-2.5 px-2 min-h-[44px] border text-center font-mono-code text-xs font-semibold tabular-nums transition-opacity hover:opacity-80 cursor-pointer"
                  style={
                    active
                      ? {
                          backgroundColor: era.palette.accent,
                          color: era.palette.accentText,
                          borderColor: era.palette.accent,
                        }
                      : {
                          borderColor: isDarkEra
                            ? 'rgba(255,255,255,0.18)'
                            : 'rgba(17,17,17,0.18)',
                        }
                  }
                >
                  {id}
                </button>
              );
            })}
          </div>
        </section>

        {/* Disclaimer Footer */}
        <footer
          className="pt-5 border-t text-xs leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          style={{
            borderColor: isDarkEra ? 'rgba(255,255,255,0.14)' : 'rgba(17,17,17,0.14)',
            color: era.palette.muted,
          }}
        >
          <span>
            본 결과는 실제 디자인 실력이나 연령을 판정하는 것이 아닌, 시각적 취향 기반의 재미용 결과입니다.
          </span>
          <span className="font-mono-code shrink-0">DESIGN TIME MACHINE</span>
        </footer>
      </main>

      {/* 1080×1350 High-Resolution Poster Save Modal (Ensures Bulletproof Mobile + Desktop Saving) */}
      {posterPreviewUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="1080×1350 결과 포스터 저장"
          onClick={() => setPosterPreviewUrl(null)}
        >
          <div
            className="w-full max-w-[420px] bg-white text-[#111111] border border-[#111111] flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 h-12 border-b border-[#111111]/12 flex items-center justify-between shrink-0">
              <span className="font-mono-code text-xs font-semibold">
                POSTER · 1080×1350 PX
              </span>
              <button
                type="button"
                onClick={() => setPosterPreviewUrl(null)}
                aria-label="닫기"
                className="w-11 h-11 -mr-2 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 bg-[#EFEFEC] overflow-y-auto">
              <img
                src={posterPreviewUrl}
                alt={`DESIGN TIME MACHINE ${era.year} ${era.title} 결과 포스터`}
                className="w-full aspect-[4/5] object-contain border border-[#111111]/15 bg-white"
              />
              <p className="mt-2.5 text-center text-xs text-[#5A5A56]">
                모바일에서는 이미지를 길게 눌러 앨범에 직접 저장할 수도 있습니다.
              </p>
            </div>

            <div className="p-3.5 border-t border-[#111111]/12 flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setPosterPreviewUrl(null)}
                className="flex-1 py-3 min-h-[44px] border border-[#111111]/20 text-sm font-semibold cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadDataUrl(posterPreviewUrl, `design-time-machine-${era.year}.png`)
                }
                className="flex-[1.5] py-3 min-h-[44px] bg-[#111111] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>PNG 다시 저장</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
