import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, RotateCcw } from 'lucide-react';
import { ALL_PUZZLE_IDS, PUZZLE_METAS } from '../data/puzzles';
import type { SavedGameState } from '../types/game';
import { evaluateRank, formatDuration } from '../utils/rank';
import { downloadResultCardPng } from '../utils/resultCard';

interface ResultScreenProps {
  state: SavedGameState;
  onRestart: () => void;
  onReviewFiles: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  state,
  onRestart,
  onReviewFiles,
}) => {
  const [copiedShare, setCopiedShare] = useState(false);
  const [downloadedCard, setDownloadedCard] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);

  const totalHints = ALL_PUZZLE_IDS.reduce((acc, id) => acc + (state.unlockedHints[id] ?? 0), 0);
  const totalWrong = ALL_PUZZLE_IDS.reduce((acc, id) => acc + (state.wrongAttempts[id] ?? 0), 0);
  const hintlessCount = ALL_PUZZLE_IDS.filter(
    (id) => Boolean(state.solvedFiles[id]) && (state.unlockedHints[id] ?? 0) === 0
  ).length;

  const rank = evaluateRank(totalHints, totalWrong);
  const completedDate = (state.completedAtIso ?? new Date().toISOString()).slice(0, 10);

  const shareText = [
    `[CIPHER — 0.1%만 탈출하는 암호실]`,
    `최종 등급: ${rank.title} (${rank.percentile})`,
    `총 해독 시간: ${formatDuration(state.elapsedMs)}`,
    `힌트 없이 해독: ${hintlessCount}/7 · 힌트 사용: ${totalHints}회 · 오답: ${totalWrong}회`,
    `7개의 암호실 봉인을 모두 해제했습니다.`,
  ].join('\n');

  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  const handleDownloadCard = () => {
    const ok = downloadResultCardPng({
      elapsedMs: state.elapsedMs,
      totalHints,
      totalWrong,
      hintlessCount,
      rank,
      completedDate,
    });
    if (ok) {
      setDownloadedCard(true);
      window.setTimeout(() => setDownloadedCard(false), 2400);
    }
  };

  const handleCopyShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'CIPHER — 0.1%만 탈출하는 암호실',
          text: shareText,
        });
        return;
      } catch {
        // Fallback to clipboard copy if user cancels or share unsupported in iframe
      }
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareText).catch(() => {});
    }
    setCopiedShare(true);
    window.setTimeout(() => setCopiedShare(false), 2200);
  };

  return (
    <div className="min-h-screen bg-archive-grid px-4 sm:px-8 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between font-mono text-xs text-[#8E96A4]">
          <span className="tracking-[0.2em] text-[#EAECEF] font-bold">CIPHER</span>
          <span>DECRYPTION DOSSIER · {completedDate}</span>
        </header>

        {/* Primary Rank & Metrics Dossier */}
        <section className="bg-[#171A20] border border-[#EAECEF]/12 rounded-lg p-6 sm:p-10 space-y-8">
          <div className="space-y-3 pb-6 border-b border-[#EAECEF]/10">
            <div className="font-mono text-xs text-[#B8FF65] tracking-[0.16em] flex flex-wrap items-center gap-2.5">
              <span>{rank.code}</span>
              <span aria-hidden="true">·</span>
              <span>{rank.percentile}</span>
              <span aria-hidden="true">·</span>
              <span>7 / 7 DECRYPTED</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#EAECEF] tracking-tight">
              {rank.title}
            </h1>
            <p className="text-sm sm:text-base text-[#8E96A4] max-w-2xl leading-relaxed">
              {rank.summary}
            </p>
          </div>

          {/* 4 Core KPI Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-md bg-[#12151B] border border-[#EAECEF]/8">
              <div className="text-xs text-[#8E96A4]">총 해독 시간</div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-[#EAECEF] tabular-nums mt-1.5">
                {formatDuration(state.elapsedMs)}
              </div>
            </div>
            <div className="p-4 rounded-md bg-[#12151B] border border-[#EAECEF]/8">
              <div className="text-xs text-[#8E96A4]">힌트 없이 해독</div>
              <div
                className={`font-mono text-xl sm:text-2xl font-bold tabular-nums mt-1.5 ${
                  hintlessCount === 7 ? 'text-[#B8FF65]' : 'text-[#EAECEF]'
                }`}
              >
                {hintlessCount} / 7
              </div>
            </div>
            <div className="p-4 rounded-md bg-[#12151B] border border-[#EAECEF]/8">
              <div className="text-xs text-[#8E96A4]">사용한 힌트</div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-[#EAECEF] tabular-nums mt-1.5">
                {totalHints}회
              </div>
            </div>
            <div className="p-4 rounded-md bg-[#12151B] border border-[#EAECEF]/8">
              <div className="text-xs text-[#8E96A4]">오답 횟수</div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-[#EAECEF] tabular-nums mt-1.5">
                {totalWrong}회
              </div>
            </div>
          </div>

          {/* Closing Quote */}
          <p className="font-mono text-xs sm:text-sm text-[#EAECEF]/80 pt-2">
            &ldquo;당신이 찾고 있던 답은 처음부터 여기에 있었습니다.&rdquo;
          </p>

          {/* Save & Share Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#EAECEF]/10">
            <button
              type="button"
              onClick={handleDownloadCard}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-md bg-[#B8FF65] text-[#0C0E12] font-semibold text-sm hover:bg-[#c8ff85] transition-colors whitespace-nowrap shrink-0"
            >
              {downloadedCard ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{downloadedCard ? '이미지 저장 완료' : '결과 카드 이미지 저장'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShare}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-md border border-[#EAECEF]/20 bg-[#12151B] text-[#EAECEF] font-medium text-sm hover:border-[#EAECEF]/40 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedShare ? (
                <Check className="w-4 h-4 text-[#B8FF65]" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{copiedShare ? '공유 문구 복사됨' : '결과 공유 / 복사'}</span>
            </button>

            <a
              href={twitterShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-md border border-[#EAECEF]/14 bg-[#12151B] text-[#EAECEF] font-medium text-sm hover:border-[#EAECEF]/35 transition-colors whitespace-nowrap shrink-0"
            >
              <span>X 공유</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#8E96A4]" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Per-File Breakdown Table */}
        <section className="bg-[#171A20] border border-[#EAECEF]/10 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-xs font-semibold text-[#EAECEF] tracking-wider">
              FILE-BY-FILE DECRYPTION LOG
            </h2>
            <span className="font-mono text-xs text-[#8E96A4]">6-TIER EVALUATION</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#EAECEF]/10 font-mono text-[11px] text-[#8E96A4]">
                  <th className="py-2.5 pr-3 font-medium">FILE</th>
                  <th className="py-2.5 pr-3 font-medium">제목</th>
                  <th className="py-2.5 pr-3 font-medium text-right">힌트</th>
                  <th className="py-2.5 pr-3 font-medium text-right">오답</th>
                  <th className="py-2.5 font-medium text-right">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAECEF]/6">
                {ALL_PUZZLE_IDS.map((id) => {
                  const meta = PUZZLE_METAS[id];
                  const hints = state.unlockedHints[id] ?? 0;
                  const wrong = state.wrongAttempts[id] ?? 0;
                  return (
                    <tr key={id}>
                      <td className="py-3 pr-3 font-mono text-[#EAECEF] whitespace-nowrap">
                        {meta.fileCode}
                      </td>
                      <td className="py-3 pr-3 text-[#EAECEF]/90 whitespace-nowrap">
                        {meta.title}
                      </td>
                      <td className="py-3 pr-3 font-mono text-right tabular-nums text-[#8E96A4]">
                        {hints} / 3
                      </td>
                      <td className="py-3 pr-3 font-mono text-right tabular-nums text-[#8E96A4]">
                        {wrong}회
                      </td>
                      <td className="py-3 font-mono text-right text-[#B8FF65] whitespace-nowrap">
                        {hints === 0 ? 'NO-HINT CLEAR' : 'DECRYPTED'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onReviewFiles}
            className="px-4 py-2.5 min-h-[44px] rounded-md border border-[#EAECEF]/15 text-xs font-mono text-[#EAECEF] hover:border-[#EAECEF]/35 transition-colors"
          >
            암호 문서 다시 둘러보기
          </button>

          {!confirmRestart ? (
            <button
              type="button"
              onClick={() => setConfirmRestart(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md text-xs font-mono text-[#8E96A4] hover:text-[#EAECEF] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>처음부터 다시 도전</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-[#FF5555]">기록을 초기화하고 새로 시작할까요?</span>
              <button
                type="button"
                onClick={() => {
                  setConfirmRestart(false);
                  onRestart();
                }}
                className="px-3 py-1.5 rounded bg-[#FF5555] text-[#0C0E12] font-semibold"
              >
                초기화
              </button>
              <button
                type="button"
                onClick={() => setConfirmRestart(false)}
                className="px-3 py-1.5 rounded border border-[#EAECEF]/15 text-[#EAECEF]"
              >
                취소
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
