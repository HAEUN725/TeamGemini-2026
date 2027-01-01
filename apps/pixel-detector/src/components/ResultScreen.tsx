import { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { TestResult } from '../types/game';
import { analyzeStrengths, buildXShareText, getGradeForScore } from '../utils/challenges';
import { downloadResultCard } from '../utils/shareImage';
import { GradeCharacter } from './GradeCharacter';

interface ResultScreenProps {
  results: TestResult[];
  onRetry: () => void;
}

export function ResultScreen({ results, onRetry }: ResultScreenProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const totalScore = results.reduce((sum, r) => sum + r.score, 0);
  const grade = getGradeForScore(totalScore);
  const { strongest, weakest } = analyzeStrengths(results);

  const siteUrl =
    typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '';
  const shareText = buildXShareText(totalScore, grade, siteUrl);
  const xIntentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  const handleDownloadImage = async () => {
    if (downloading) return;
    setDownloading(true);
    setDownloadStatus('idle');
    try {
      await downloadResultCard(totalScore, grade, results, siteUrl);
      setDownloadStatus('done');
    } catch {
      setDownloadStatus('error');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy via textarea if clipboard permission blocked
      const el = document.createElement('textarea');
      el.value = shareText;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-6"
    >
      {/* Main Score & Grade Card */}
      <div className="bg-white border border-[#E5E5EB] rounded-2xl p-6 sm:p-9 shadow-sm relative">
        {/* Corner Registration Marks */}
        <span className="absolute top-3.5 left-3.5 w-3 h-3 border-t-2 border-l-2 border-[#6048FF]" aria-hidden="true" />
        <span className="absolute top-3.5 right-3.5 w-3 h-3 border-t-2 border-r-2 border-[#6048FF]" aria-hidden="true" />
        <span className="absolute bottom-3.5 left-3.5 w-3 h-3 border-b-2 border-l-2 border-[#6048FF]" aria-hidden="true" />
        <span className="absolute bottom-3.5 right-3.5 w-3 h-3 border-b-2 border-r-2 border-[#6048FF]" aria-hidden="true" />

        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-xs font-bold text-[#6048FF] tracking-wider mb-5">
            PIXEL DETECTION REPORT
          </p>

          {/* Bespoke Grade Pixel Character */}
          <div className="w-28 h-28 rounded-2xl bg-[#F8F9FC] border border-[#E5E5EB] flex items-center justify-center mb-5">
            <GradeCharacter gradeId={grade.id} size={84} />
          </div>

          {/* Giant Score */}
          <div className="flex items-baseline justify-center gap-2 mb-2">
            <span className="font-mono font-bold text-6xl sm:text-7xl tracking-tight text-[#17171B] tabular-nums">
              {totalScore}
            </span>
            <span className="font-mono font-bold text-2xl sm:text-3xl text-[#8B8E9E] tabular-nums">
              / 100
            </span>
          </div>

          <p className="text-base sm:text-lg font-bold text-[#17171B] mb-4">
            &ldquo;{grade.headline}&rdquo;
          </p>

          {/* Grade Title Block */}
          <div
            style={{ backgroundColor: grade.accentBg, color: grade.accentText }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-lg sm:text-xl mb-3"
          >
            <span>{grade.title}</span>
            <span aria-hidden="true">{grade.emoji}</span>
          </div>

          <p className="text-sm sm:text-base text-[#5F6170] max-w-md leading-relaxed">
            {grade.description}
          </p>
        </div>

        {/* Strongest & Weakest Summary */}
        <div className="mt-7 pt-6 border-t border-[#E5E5EB] grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#F8F9FC] rounded-xl p-4">
            <p className="text-xs font-bold text-[#6048FF] mb-1">가장 잘한 영역</p>
            <p className="text-base font-bold text-[#17171B]">{strongest}</p>
          </div>
          <div className="bg-[#F8F9FC] rounded-xl p-4">
            <p className="text-xs font-bold text-[#FF5263] mb-1">가장 약한 영역</p>
            <p className="text-base font-bold text-[#17171B]">{weakest}</p>
          </div>
        </div>
      </div>

      {/* Per-Test Score Breakdown */}
      <div className="bg-white border border-[#E5E5EB] rounded-2xl p-6 sm:p-7 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-black text-[#17171B]">영역별 측정 결과</h3>
          <span className="font-mono text-xs text-[#5F6170] tabular-nums">각 20점 만점</span>
        </div>

        <div className="flex flex-col divide-y divide-[#EEF0F6]">
          {results.map((item, idx) => {
            const pct = Math.round((item.score / item.maxScore) * 100);
            return (
              <div key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#6048FF] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#17171B] truncate">
                      {item.label}
                    </span>
                    <span className="text-xs text-[#5F6170] font-mono tabular-nums truncate">
                      {item.summaryMetric}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-sm font-bold tabular-nums whitespace-nowrap shrink-0 ${
                      item.score === 20
                        ? 'text-[#6048FF]'
                        : item.score === 0
                          ? 'text-[#FF5263]'
                          : 'text-[#17171B]'
                    }`}
                  >
                    {item.score} / 20
                  </span>
                </div>

                <div className="h-2 w-full bg-[#EEF0F6] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.score >= 16
                        ? 'bg-[#6048FF]'
                        : item.score >= 7
                          ? 'bg-[#17171B]'
                          : 'bg-[#FF5263]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Share & Retry Action Controls */}
      <div className="bg-white border border-[#E5E5EB] rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col gap-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleDownloadImage}
            disabled={downloading}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#6048FF] hover:bg-[#4F36F5] disabled:opacity-60 text-white font-bold text-sm sm:text-base px-5 py-3.5 rounded-xl transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{downloading ? '이미지 생성 중...' : '결과 이미지 저장'}</span>
          </button>

          <a
            href={xIntentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#17171B] hover:bg-[#2C2C34] text-white font-bold text-sm sm:text-base px-5 py-3.5 rounded-xl transition-colors whitespace-nowrap"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>X에 공유하기</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCopyText}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#F8F9FC] hover:bg-[#EEF0F6] border border-[#E5E5EB] text-[#17171B] font-bold text-sm px-5 py-3 rounded-xl transition-colors whitespace-nowrap"
          >
            {copied ? <Check className="w-4 h-4 text-[#6048FF]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '공유 문구 복사됨' : '결과 문구 복사'}</span>
          </button>

          <button
            type="button"
            onClick={onRetry}
            className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F8F9FC] border border-[#17171B] text-[#17171B] font-bold text-sm px-5 py-3 rounded-xl transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>다시 도전하기</span>
          </button>
        </div>

        {/* Download feedback & X image attachment tip */}
        <p className="text-xs text-[#5F6170] text-center mt-1 leading-relaxed">
          {downloadStatus === 'done' ? (
            <span className="font-bold text-[#6048FF]">
              1080×1350px 결과 이미지가 저장됐어! X 공유 창에서 이미지를 직접 첨부해 올려 봐.
            </span>
          ) : downloadStatus === 'error' ? (
            <span className="font-bold text-[#FF5263]">
              이미지 저장에 실패했어. 다시 한 번 눌러 줘.
            </span>
          ) : (
            '결과 이미지(1080×1350px)를 먼저 저장한 뒤, X 게시글 작성 화면에 직접 첨부해 공유할 수 있어.'
          )}
        </p>
      </div>

      {/* Accuracy & Display Disclaimers */}
      <div className="px-2 text-xs text-[#5F6170] leading-relaxed space-y-1 text-center">
        <p>
          디스플레이 밝기, 색역(sRGB/P3), 화면 배율 등 기기 환경에 따라 실제 색상 및 픽셀 감별 난이도가 달라질 수 있습니다.
        </p>
        <p>
          본 점수는 게임 내부 기준에 따른 재미용 측정 결과이며, 전문적인 시지각 능력 검사 결과가 아닙니다.
        </p>
      </div>
    </motion.section>
  );
}
