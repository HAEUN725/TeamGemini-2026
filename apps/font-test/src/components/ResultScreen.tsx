import { useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ARCHETYPE_ORDER,
  FONT_ARCHETYPES,
  FontArchetypeId,
} from '../data/fontArchetypes';
import { SpecimenPosterCard } from './SpecimenPosterCard';
import { SpecimenShareCard } from './SpecimenShareCard';

declare global {
  interface Window {
    html2canvas?: (
      element: HTMLElement,
      options?: {
        scale?: number;
        backgroundColor?: string | null;
        useCORS?: boolean;
        logging?: boolean;
        scrollX?: number;
        scrollY?: number;
        width?: number;
        height?: number;
        windowWidth?: number;
        windowHeight?: number;
        onclone?: (clonedDocument: Document) => void;
      }
    ) => Promise<HTMLCanvasElement>;
  }
}

interface ResultScreenProps {
  resultId: FontArchetypeId;
  onRetake: () => void;
}

export function ResultScreen({ resultId, onRetake }: ResultScreenProps) {
  const exportCardRef = useRef<HTMLDivElement>(null);
  const [viewingId, setViewingId] = useState<FontArchetypeId>(resultId);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const [copied, setCopied] = useState(false);
  const [showArchive, setShowArchive] = useState(false);

  const activeArchetype = FONT_ARCHETYPES[viewingId];
  const isViewingOwnResult = viewingId === resultId;

  const handleDownloadPng = async () => {
    if (!exportCardRef.current || isExporting) return;

    setIsExporting(true);
    setExportStatus('idle');

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      await new Promise<void>((resolve) =>
        window.requestAnimationFrame(() => resolve())
      );

      const html2canvasFn = window.html2canvas;
      if (!html2canvasFn) {
        throw new Error('html2canvas script not loaded');
      }

      const targetEl = exportCardRef.current;
      const exportWidth = targetEl.offsetWidth;
      const exportHeight = targetEl.offsetHeight;

      const canvas = await html2canvasFn(targetEl, {
        scale: 2,
        backgroundColor: '#FAF9F6',
        useCORS: true,
        logging: false,
        scrollX: 0,
        scrollY: 0,
        width: exportWidth,
        height: exportHeight,
        windowWidth: exportWidth + 80,
        windowHeight: exportHeight + 120,
        onclone: (clonedDoc) => {
          const clonedWrapper = clonedDoc.getElementById('specimen-share-wrapper');
          if (clonedWrapper) {
            clonedWrapper.style.position = 'absolute';
            clonedWrapper.style.left = '0px';
            clonedWrapper.style.top = '0px';
            clonedWrapper.style.margin = '0px';
          }
        },
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `type-specimen-${activeArchetype.specimenNo}-${activeArchetype.id}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setExportStatus('done');
      window.setTimeout(() => setExportStatus('idle'), 2800);
    } catch {
      setExportStatus('error');
      window.setTimeout(() => setExportStatus('idle'), 3200);
    } finally {
      setIsExporting(false);
    }
  };

  const shareText = `내가 만약 폰트(서체)로 태어난다면? [SPECIMEN NO.${activeArchetype.specimenNo} ${activeArchetype.koreanName}]\n“${activeArchetype.catchphrase}”\n\n찰떡 서체: ${FONT_ARCHETYPES[activeArchetype.bestPairing.id].koreanName} · 파괴 조합: ${FONT_ARCHETYPES[activeArchetype.worstPairing.id].koreanName}\n#${activeArchetype.shareHashtags.join(' #')}`;

  const twitterIntentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareText
  )}&url=${encodeURIComponent(window.location.href)}`;

  const handleCopyResult = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy via textarea
      const textarea = document.createElement('textarea');
      textarea.value = `${shareText}\n${window.location.href}`;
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

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col"
    >
      {/* Off-screen compact core specimen card used solely for clean PNG export */}
      <div
        id="specimen-share-wrapper"
        className="absolute left-[-9999px] top-0 pointer-events-none"
      >
        <SpecimenShareCard ref={exportCardRef} archetype={activeArchetype} />
      </div>

      {/* Top Result Indicator Bar */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#111111]">
          {isViewingOwnResult ? '감정 결과 견본집 발급 완료' : '도감 미리보기 중'}
        </span>

        {!isViewingOwnResult && (
          <button
            type="button"
            onClick={() => setViewingId(resultId)}
            className="text-[12px] font-semibold text-[#0055FF] underline underline-offset-4 hover:text-[#111111] cursor-pointer whitespace-nowrap"
          >
            내 결과({FONT_ARCHETYPES[resultId].koreanName})로 복귀
          </button>
        )}
      </div>

      {/* Full On-Screen Type Specimen Poster Card */}
      <SpecimenPosterCard archetype={activeArchetype} />

      {/* Action Buttons Stack */}
      <div className="mt-5 flex flex-col gap-2.5">
        {/* 1. Download Compact Core PNG Specimen Card */}
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={isExporting}
          className="w-full min-h-[50px] px-4 py-3 bg-[#111111] text-[#FAF9F6] hover:bg-[#FF3B30] disabled:opacity-60 active:scale-[0.99] transition-all duration-150 flex items-center justify-center gap-2 font-bold text-[14.5px] border border-[#111111] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055FF]"
        >
          {exportStatus === 'done' ? (
            <>
              <Check className="w-4 h-4 text-[#D4FF00]" />
              <span>핵심 견본집 이미지 저장 완료!</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>
                {isExporting
                  ? '핵심 견본집 PNG 조판 중...'
                  : '핵심 견본집 이미지 저장 (PNG)'}
              </span>
            </>
          )}
        </button>

        {exportStatus === 'error' && (
          <p className="text-[12px] text-[#FF3B30] text-center font-medium">
            이미지 저장 모듈을 불러오지 못했습니다. 화면 캡처로 저장해 주세요.
          </p>
        )}

        {/* 2. Share to X (Twitter) via standard external link */}
        <a
          href={twitterIntentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[48px] px-4 py-3 bg-[#FAF9F6] text-[#111111] hover:bg-[#D4FF00] active:scale-[0.99] transition-colors duration-150 flex items-center justify-center gap-2 font-bold text-[14px] border border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055FF]"
        >
          <Share2 className="w-4 h-4" />
          <span>X(트위터)에 관상 공유하기</span>
        </a>

        {/* 3. Secondary Row: Copy Text & Retake Quiz */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopyResult}
            className="min-h-[46px] px-3 py-2.5 bg-[#FAF9F6] text-[#111111] hover:bg-[#EFECE4] transition-colors flex items-center justify-center gap-1.5 text-[13px] font-semibold border border-[#C7C4BA] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0055FF]"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#0055FF]" />
                <span>복사 완료</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>결과 문구 복사</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRetake}
            className="min-h-[46px] px-3 py-2.5 bg-[#FAF9F6] text-[#111111] hover:bg-[#EFECE4] transition-colors flex items-center justify-center gap-1.5 text-[13px] font-semibold border border-[#C7C4BA] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0055FF]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>다시 감정받기</span>
          </button>
        </div>
      </div>

      {/* Expandable Full 8-Font Specimen Index */}
      <div className="mt-7 pt-5 border-t border-[#E2E0D8]">
        <button
          type="button"
          onClick={() => setShowArchive((prev) => !prev)}
          aria-expanded={showArchive}
          className="w-full min-h-[44px] flex items-center justify-between text-left cursor-pointer group"
        >
          <div className="flex flex-col">
            <span className="font-mono text-[10px] text-[#6B6860] tracking-[0.06em]">
              COMPLETE INDEX · 01–08
            </span>
            <span className="text-[14px] font-bold text-[#111111] group-hover:text-[#0055FF] transition-colors">
              전체 8종 서체 견본 도감 보기
            </span>
          </div>
          {showArchive ? (
            <ChevronUp className="w-4 h-4 text-[#111111]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#111111]" />
          )}
        </button>

        {showArchive && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {ARCHETYPE_ORDER.map((id) => {
              const item = FONT_ARCHETYPES[id];
              const isSelected = id === viewingId;
              const isMine = id === resultId;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setViewingId(id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`p-3 text-left border transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#111111] bg-[#111111] text-[#FAF9F6]'
                      : 'border-[#D4D1C7] bg-[#FAF9F6] text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[9.5px] mb-1 tabular-nums">
                    <span className={isSelected ? 'text-[#D4FF00]' : 'text-[#6B6860]'}>
                      NO.{item.specimenNo}
                    </span>
                    {isMine && (
                      <span className={isSelected ? 'text-[#FAF9F6]' : 'text-[#FF3B30] font-bold'}>
                        MY TYPE
                      </span>
                    )}
                  </div>
                  <div className={`${item.fontClass} text-[19px] leading-tight mb-0.5`}>
                    Aa 가
                  </div>
                  <div className="text-[12px] font-bold truncate">
                    {item.koreanName}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </motion.section>
  );
}
