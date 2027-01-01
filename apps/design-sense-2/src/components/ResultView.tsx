import { useState } from 'react';
import { Check, Copy, Download, RotateCcw, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { GradeInfo, TestScoreRecord } from '../types/game';
import { downloadResultPosterPng } from '../utils/exportResultImage';

interface ResultViewProps {
  totalScore: number;
  grade: GradeInfo;
  results: TestScoreRecord[];
  bestScore: number;
  isNewBest: boolean;
  onRetry: () => void;
}

const RESULT_LABELS: Record<string, string> = {
  colorMemory: 'COLOR MEMORY',
  fontDetective: 'FONT DETECTIVE',
  gridDetective: 'GRID DETECTIVE',
  typographyRestoration: 'TYPOGRAPHY',
  visualMemory: 'VISUAL MEMORY',
};

export function ResultView({
  totalScore,
  grade,
  results,
  bestScore,
  isNewBest,
  onRetry,
}: ResultViewProps) {
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);

  const shareText = `디자인 감각 테스트 쉽다고 했던 사람들 어디 감ㅋㅋ\n\n하드모드 나왔는데 나 ${totalScore}점 받음 💀\n\n디자인과 친구들 90점 넘길 수 있는지 도전 ㄱㄱ 👀`;
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareText
  )}&url=${encodeURIComponent(currentUrl)}`;

  const handleDownload = async () => {
    setSaving(true);
    try {
      const dataUrl = await downloadResultPosterPng(totalScore, grade, results);
      setPreviewDataUrl(dataUrl);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 3000);
    } catch {
      // Fallback gracefully if canvas export fails
    } finally {
      setSaving(false);
    }
  };

  const handleCopyShareText = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText}\n${currentUrl}`);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12"
    >
      {/* Share-First Swiss Editorial Result Poster Card */}
      <div className="bg-white border-2 border-[#0A0A0B] overflow-hidden">
        {/* Top Black Header Strip */}
        <div className="bg-[#0A0A0B] px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm sm:text-base font-extrabold tracking-tight text-white">
            DESIGN SENSE TEST 2
          </span>
          <span className="bg-[#C8FF2E] text-[#0A0A0B] font-mono-tabular text-xs font-bold tracking-widest px-2.5 py-1">
            HARDCORE EDITION
          </span>
        </div>

        <div className="p-6 sm:p-10">
          {/* Score Hero */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E4E8]">
            <div>
              <p className="text-sm font-semibold text-[#525660] mb-2">
                당신의 디자인 감각은?
              </p>
              <div className="flex items-baseline gap-2.5 font-mono-tabular">
                <span className="text-sm font-semibold text-[#525660]">총점:</span>
                <span className="text-6xl sm:text-7xl font-extrabold tracking-tight text-[#0A0A0B] leading-none">
                  {totalScore}
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-[#1D4ED8]">
                  / 100
                </span>
              </div>
            </div>

            <div className="sm:text-right font-mono-tabular text-xs text-[#525660] space-y-1">
              <div>
                <span>BEST SCORE </span>
                <strong className="text-[#0A0A0B] text-sm">{bestScore} / 100</strong>
              </div>
              {isNewBest && (
                <div className="text-[#1D4ED8] font-bold">NEW PERSONAL RECORD</div>
              )}
            </div>
          </div>

          {/* Precision Bar */}
          <div className="py-5">
            <div className="w-full h-3 bg-[#E2E4E8] relative">
              <div
                className={`h-full transition-transform duration-500 origin-left ${
                  totalScore >= 90 ? 'bg-[#1D4ED8]' : 'bg-[#0A0A0B]'
                }`}
                style={{ transform: `scaleX(${totalScore / 100})` }}
              />
              {[40, 60, 70, 80, 90].map((mark) => (
                <div
                  key={mark}
                  className="absolute top-0 bottom-0 w-[1.5px] bg-white"
                  style={{ left: `${mark}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between font-mono-tabular text-[11px] text-[#717682] mt-1.5">
              <span>0</span>
              <span>40</span>
              <span>60</span>
              <span>70</span>
              <span>80</span>
              <span>90</span>
              <span>100</span>
            </div>
          </div>

          {/* Grade Display */}
          <div className="bg-[#F4F5F7] border border-[#0A0A0B] p-5 sm:p-6 mb-8">
            <div className="text-xs font-mono-tabular font-semibold text-[#1D4ED8] mb-1">
              등급
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0B] mb-1.5">
              {grade.title}
            </div>
            <p className="text-sm text-[#525660]">{grade.comment}</p>
          </div>

          {/* Module Breakdown */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-mono-tabular text-[#525660] pb-2 border-b border-[#0A0A0B]">
              <span>문제별 점수</span>
              <span>SCORE / 20</span>
            </div>
            <ul className="divide-y divide-[#E2E4E8]">
              {results.map((item) => (
                <li
                  key={item.key}
                  className="py-3.5 grid grid-cols-12 items-center gap-3"
                >
                  <div className="col-span-6 sm:col-span-5">
                    <div className="font-mono-tabular text-xs sm:text-sm font-bold text-[#0A0A0B]">
                      {RESULT_LABELS[item.key] || item.label}
                    </div>
                    <div className="text-xs text-[#717682] truncate">
                      {item.summary}
                    </div>
                  </div>
                  <div className="col-span-4 sm:col-span-5">
                    <div className="w-full h-2 bg-[#ECEEF2]">
                      <div
                        className={`h-full ${
                          item.score >= 16 ? 'bg-[#1D4ED8]' : 'bg-[#0A0A0B]'
                        }`}
                        style={{ width: `${(item.score / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-2 text-right font-mono-tabular text-sm sm:text-base font-bold text-[#0A0A0B] whitespace-nowrap">
                    {item.score}/20
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Provocation Block */}
          <div className="bg-[#0A0A0B] text-white p-5 sm:p-6 mb-6">
            <p className="text-base sm:text-lg font-bold text-[#C8FF2E]">
              “감각으로 디자인한다며?”
            </p>
            <p className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
              “이번엔 수치로 증명해 봐.”
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={handleDownload}
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-white font-bold text-sm px-5 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {savedNotice ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>PNG 저장 완료</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>{saving ? '이미지 생성 중...' : '결과 이미지 저장'}</span>
                </>
              )}
            </button>

            <a
              href={xShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#0A0A0B] hover:bg-[#23252B] text-white font-bold text-sm px-5 py-3.5 transition-colors whitespace-nowrap"
            >
              <Share2 className="w-4 h-4" />
              <span>X에 공유하기</span>
            </a>

            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F4F5F7] text-[#0A0A0B] border border-[#0A0A0B] font-bold text-sm px-5 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>다시 도전하기</span>
            </button>
          </div>

          {/* Secondary Copy Text Utility & Disclaimer */}
          <div className="mt-5 pt-4 border-t border-[#E2E4E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#717682]">
            <p>
              등급은 재미를 위한 게임 결과이며 실제 전문성이나 재능을 진단하는 지표가
              아닙니다.
            </p>
            <button
              type="button"
              onClick={handleCopyShareText}
              className="inline-flex items-center gap-1.5 text-[#0A0A0B] hover:text-[#1D4ED8] font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedNotice ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>공유 문구 복사됨</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>공유 문구 복사 (1080×1350 PNG 지원)</span>
                </>
              )}
            </button>
          </div>

          {/* Optional inline preview after generating PNG so mobile users can also long-press save */}
          {previewDataUrl && (
            <div className="mt-6 pt-6 border-t border-[#E2E4E8]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-tabular text-xs font-semibold text-[#525660]">
                  GENERATED POSTER PREVIEW (1080 × 1350 PX)
                </span>
                <a
                  href={previewDataUrl}
                  download={`design-sense-test-2-score-${totalScore}.png`}
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  다시 다운로드
                </a>
              </div>
              <div className="max-w-xs mx-auto border border-[#D8DCE2]">
                <img
                  src={previewDataUrl}
                  alt={`DESIGN SENSE TEST 2 결과 포스터 ${totalScore}점`}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.main>
  );
}
