import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  RotateCcw,
} from 'lucide-react';
import { ARCHETYPE_LIST, ARCHETYPES } from '../data/archetypes';
import { ToolId } from '../types/quiz';
import { BoundingBox } from './BoundingBox';
import { CompactSpecExportCard } from './CompactSpecExportCard';
import { SpecSheetCard } from './SpecSheetCard';
import { ToolIcon } from './ToolIcons';

interface Html2CanvasOptions {
  scale?: number;
  backgroundColor?: string | null;
  useCORS?: boolean;
  logging?: boolean;
}

declare global {
  interface Window {
    html2canvas?: (
      element: HTMLElement,
      options?: Html2CanvasOptions
    ) => Promise<HTMLCanvasElement>;
  }
}

interface ResultScreenProps {
  matchedToolId: ToolId;
  onRestart: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  matchedToolId,
  onRestart,
}) => {
  const [viewingToolId, setViewingToolId] = useState<ToolId>(matchedToolId);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const [copied, setCopied] = useState(false);
  const [showAllTools, setShowAllTools] = useState(false);

  const exportCardRef = useRef<HTMLDivElement | null>(null);

  const archetype = ARCHETYPES[viewingToolId];
  const isViewingOwnResult = viewingToolId === matchedToolId;

  const tweetShareUrl = useMemo(() => {
    const shareText = [
      `내가 만약 디자인 툴·단축키로 태어난다면?`,
      `나의 스펙은 [${archetype.name}] — "${archetype.catchphrase}"`,
      `집착력 ${archetype.stats[0].value}% · 눈치/센스 ${archetype.stats[1].value}% · 멘탈 내구도 ${archetype.stats[2].value}%`,
      `#디자인툴테스트 #내가단축키로태어난다면`,
    ].join('\n');

    const currentUrl =
      typeof window !== 'undefined' && window.location.href.startsWith('http')
        ? window.location.href
        : '';

    const params = new URLSearchParams({ text: shareText });
    if (currentUrl) {
      params.set('url', currentUrl);
    }
    return `https://twitter.com/intent/tweet?${params.toString()}`;
  }, [archetype]);

  const handleSavePng = async () => {
    if (!exportCardRef.current || isDownloading) return;
    if (typeof window.html2canvas !== 'function') {
      setDownloadStatus('error');
      window.setTimeout(() => setDownloadStatus('idle'), 2600);
      return;
    }

    setIsDownloading(true);
    setDownloadStatus('idle');

    try {
      const canvas = await window.html2canvas(exportCardRef.current, {
        scale: 2,
        backgroundColor: '#F3F4F6',
        useCORS: true,
        logging: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `tool-spec-${archetype.id}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadStatus('done');
      window.setTimeout(() => setDownloadStatus('idle'), 2600);
    } catch {
      setDownloadStatus('error');
      window.setTimeout(() => setDownloadStatus('idle'), 2600);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopySummary = async () => {
    const text = `[TOOL_IDENTITY_TEST v2.6]\n나의 디자인 툴 스펙: ${archetype.name} (${archetype.koreanSubtitle})\n“${archetype.catchphrase}”\n${archetype.summary}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleInspectTool = (toolId: ToolId) => {
    setViewingToolId(toolId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
      className="w-full space-y-4"
    >
      {/* Preview Banner when inspecting another tool from Synergy / Directory */}
      {!isViewingOwnResult && (
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#EBF6FF] border border-[#0D99FF]/40 text-[12.5px]">
          <span className="font-medium text-[#111827] truncate">
            다른 툴 스펙 미리보기 중 ({archetype.name})
          </span>
          <button
            type="button"
            onClick={() => setViewingToolId(matchedToolId)}
            className="font-semibold text-[#0D99FF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            내 결과로 돌아가기
          </button>
        </div>
      )}

      {/* Full Interactive Tool Spec Sheet Card on Screen */}
      <SpecSheetCard
        archetype={archetype}
        onInspectTool={handleInspectTool}
      />

      {/* Compact Core-Only Card for PNG Image Export */}
      <CompactSpecExportCard
        archetype={archetype}
        exportRef={exportCardRef}
      />

      {/* Action Buttons Block */}
      <div className="space-y-2.5 pt-1">
        {/* Primary: Save Core PNG via html2canvas */}
        <BoundingBox showOnHover dimensionLabel="EXPORT_CORE_PNG" className="rounded-xl">
          <button
            type="button"
            onClick={handleSavePng}
            disabled={isDownloading}
            className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[#0D99FF] hover:bg-[#0B85DE] active:scale-[0.99] disabled:opacity-70 text-[#FFFFFF] font-semibold text-[14.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {downloadStatus === 'done' ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>핵심 스펙 카드 PNG 저장 완료!</span>
              </>
            ) : downloadStatus === 'error' ? (
              <span>이미지 저장에 실패했습니다. 다시 시도해 주세요</span>
            ) : (
              <>
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isDownloading
                    ? '핵심 스펙 카드 렌더링 중...'
                    : '핵심 스펙 카드 이미지 저장 (PNG)'}
                </span>
              </>
            )}
          </button>
        </BoundingBox>

        {/* Secondary Row: X (Twitter) Share + Copy Result */}
        <div className="flex items-center gap-2.5">
          <BoundingBox showOnHover className="flex-1 rounded-xl">
            <a
              href={tweetShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#111827] hover:bg-[#1F2937] text-[#FFFFFF] font-semibold text-[14px] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>X(트위터)에 스펙 공유하기</span>
            </a>
          </BoundingBox>

          <button
            type="button"
            onClick={handleCopySummary}
            aria-label="결과 텍스트 복사"
            className="min-h-[48px] px-3.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F9FAFB] border border-[#E5E7EB] text-[#374151] font-medium text-[13px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#0ACF83]" aria-hidden="true" />
                <span className="text-[#059669]">복사됨</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>복사</span>
              </>
            )}
          </button>
        </div>

        {/* Tertiary: Retake Quiz */}
        <BoundingBox showOnHover className="rounded-xl">
          <button
            type="button"
            onClick={onRestart}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F9FAFB] border border-[#E5E7EB] text-[#374151] font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>다시 스캔하기</span>
          </button>
        </BoundingBox>
      </div>

      {/* Expandable 8-Archetype Tool Inspector Directory */}
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowAllTools((prev) => !prev)}
          className="w-full min-h-[48px] px-4 py-3 flex items-center justify-between text-left hover:bg-[#F9FAFB] transition-colors cursor-pointer"
        >
          <div>
            <span className="text-[13px] font-bold text-[#111827]">
              전체 8종 디자인 툴 도감 보기
            </span>
            <span className="ml-2 font-mono text-[11px] text-[#9CA3AF] tabular-nums">
              8 / 8
            </span>
          </div>
          {showAllTools ? (
            <ChevronUp className="w-4 h-4 text-[#6B7280]" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#6B7280]" aria-hidden="true" />
          )}
        </button>

        {showAllTools && (
          <div className="px-4 pb-4 pt-1 border-t border-[#E5E7EB] grid grid-cols-2 gap-2">
            {ARCHETYPE_LIST.map((item) => {
              const isSelected = item.id === viewingToolId;
              const isMine = item.id === matchedToolId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleInspectTool(item.id)}
                  className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#EBF6FF] border-[#0D99FF]'
                      : 'bg-[#FFFFFF] border-[#E5E7EB] hover:bg-[#F9FAFB]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                    <ToolIcon toolId={item.id} size={22} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-bold text-[#111827] truncate leading-tight">
                      {item.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#6B7280] truncate mt-0.5">
                      {isMine ? 'MY_SPEC' : `[${item.shortcutLabel}]`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
};
