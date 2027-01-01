import { useState } from 'react';
import { Check, Copy, Download, RotateCcw, Share2, Trophy } from 'lucide-react';
import { ENDINGS } from '../data/endings';
import { EndingId, SavedRunState } from '../types/game';
import { downloadResultCardPng } from '../utils/resultCardCanvas';
import { soundEngine } from '../utils/sound';
import { EndingPixelArt, RetroStatBar } from './PixelIcons';
import { PosterArtworkSvg } from './PosterWorkspace';

interface EndingResultViewProps {
  state: SavedRunState;
  endingId: EndingId;
  unlockedCount: number;
  onPlayAgain: () => void;
  onOpenArchive: () => void;
}

export function EndingResultView({
  state,
  endingId,
  unlockedCount,
  onPlayAgain,
  onOpenArchive,
}: EndingResultViewProps) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const ending = ENDINGS[endingId];
  const survivalDay = state.quitDay ?? state.day;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareQuote = `디자이너 멘탈 시뮬레이터 해봤는데 나는 ${survivalDay}일 차에 ${ending.name} 엔딩 봄ㅋㅋ 너는 며칠 버팀?`;
  const xShareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareQuote
  )}&url=${encodeURIComponent(currentUrl)}`;

  const fullCopyText = [
    'DESIGNER SURVIVAL.exe',
    `“${ending.headlineTemplate(survivalDay)}”`,
    `엔딩: ${ending.name} (칭호: ${ending.honorific})`,
    `멘탈: ${Math.max(0, state.mental)}/100 · 클라이언트 만족도: ${Math.max(
      0,
      state.satisfaction
    )}/100 · 최종 파일: ${state.finalFileCount}개`,
    '“너는 며칠 버틸 수 있어?”',
    currentUrl,
  ].join('\n');

  const handleCopyText = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(fullCopyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback textarea copy for restricted iframe clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = fullCopyText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownloadPng = () => {
    soundEngine.playPositive();
    downloadResultCardPng(state, endingId);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Official SNS Shareable Result Card */}
        <div className="lg:col-span-7 retro-window flex flex-col justify-between overflow-hidden">
          <div>
            {/* Window Title Bar */}
            <div className="bg-[#0038FF] text-white px-4 py-2.5 border-b-2 border-[#141416] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-3.5 h-3.5 bg-[#16EF62] border-2 border-[#141416] shrink-0" />
                <span className="font-pixel text-sm tracking-tight truncate">
                  DESIGNER SURVIVAL.exe
                </span>
              </div>
              <span className="font-mono-num text-xs text-white whitespace-nowrap shrink-0">
                ENDING #0{ending.number}
              </span>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              {/* Pixel Art + Ending Name + Honorific */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <div className="w-28 h-28 shrink-0 bg-white border-2 border-[#141416] flex items-center justify-center p-3">
                  <EndingPixelArt endingId={endingId} className="w-20 h-20" />
                </div>
                <div className="text-center sm:text-left space-y-1.5">
                  <div className="font-mono-num text-xs font-bold text-[#0038FF]">
                    생존 기록: {survivalDay}일 차 종료 · 수집 엔딩 {unlockedCount}/8
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#141416] tracking-tight">
                    {ending.name}
                  </h1>
                  <p className="text-sm font-bold text-[#3F3F46]">칭호: {ending.honorific}</p>
                </div>
              </div>

              {/* Survival Quote Banner */}
              <div className="bg-[#141416] text-[#16EF62] px-4 py-3.5 text-center font-bold text-base sm:text-lg">
                “{ending.headlineTemplate(survivalDay)}”
              </div>

              {/* Narrative Description */}
              <p className="text-sm sm:text-base text-[#27272A] leading-relaxed bg-white border-2 border-[#141416] p-4">
                {ending.description}
              </p>

              {/* Final Metrics Breakdown */}
              <div className="space-y-3 bg-white border-2 border-[#141416] p-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs sm:text-sm font-bold">
                    <span>멘탈</span>
                    <span className="font-mono-num">{Math.max(0, state.mental)}/100</span>
                  </div>
                  <RetroStatBar value={state.mental} tone="mental" />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs sm:text-sm font-bold">
                    <span>클라이언트 만족도</span>
                    <span className="font-mono-num">{Math.max(0, state.satisfaction)}/100</span>
                  </div>
                  <RetroStatBar value={state.satisfaction} tone="cobalt" />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs sm:text-sm font-bold">
                    <span>프로젝트 완성도</span>
                    <span className="font-mono-num">{Math.max(0, state.completion)}/100</span>
                  </div>
                  <RetroStatBar value={state.completion} tone="green" />
                </div>

                <div className="pt-2 border-t border-[#DEDAD0] flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span>최종 파일 개수</span>
                  <span className="font-mono-num text-[#0038FF]">{state.finalFileCount}개</span>
                </div>
              </div>

              {/* Bottom Challenge Prompt */}
              <p className="text-center font-bold text-lg text-[#0038FF] pt-1">
                “너는 며칠 버틸 수 있어?”
              </p>
            </div>
          </div>

          {/* Share & Replay Controls */}
          <div className="p-4 sm:p-5 bg-[#EAE6DC] border-t-2 border-[#141416] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="retro-btn px-3 py-2.5 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {downloaded ? (
                  <>
                    <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>PNG 저장 완료!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 shrink-0" />
                    <span>결과 이미지 PNG 저장</span>
                  </>
                )}
              </button>

              <a
                href={xShareHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClick()}
                className="retro-btn px-3 py-2.5 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap text-[#141416]"
              >
                <Share2 className="w-4 h-4 shrink-0" />
                <span>X 공유하기</span>
              </a>

              <button
                type="button"
                onClick={handleCopyText}
                className="retro-btn px-3 py-2.5 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>복사 완료!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>결과 텍스트 복사</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playDayClear();
                  onPlayAgain();
                }}
                className="flex-1 retro-btn-primary px-5 py-3 text-sm sm:text-base font-bold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>다시 플레이하기 (다른 엔딩 도전)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onOpenArchive();
                }}
                className="retro-btn px-4 py-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Trophy className="w-4 h-4 shrink-0 text-[#0038FF]" />
                <span>엔딩 도감 ({unlockedCount}/8)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Final Resulting Poster Exhibit & Choice Log */}
        <div className="lg:col-span-5 retro-window flex flex-col justify-between overflow-hidden">
          <div className="bg-[#141416] text-white px-4 py-2.5 border-b-2 border-[#141416] flex items-center justify-between">
            <span className="font-pixel text-xs truncate">최종 납품된 포스터 실물</span>
            <span className="font-mono-num text-[11px] text-[#16EF62] whitespace-nowrap">
              출고 완료
            </span>
          </div>

          <div className="checkerboard-canvas p-5 flex-1 flex flex-col items-center justify-center">
            <div className="w-full max-w-[260px]">
              <PosterArtworkSvg poster={state.poster} />
            </div>
            <p className="mt-3 font-mono-num text-xs text-[#141416] bg-white border border-[#141416] px-2.5 py-1 max-w-full truncate">
              {state.poster.fileName}
            </p>
          </div>

          {/* Highlights of Choices Made */}
          <div className="p-4 bg-[#F5F2EB] border-t-2 border-[#141416] space-y-2">
            <div className="text-xs font-bold text-[#141416]">주요 근무 일지 요약</div>
            <div className="max-h-32 overflow-y-auto space-y-1 text-xs text-[#3F3F46] bg-white border border-[#141416] p-2.5">
              {state.choiceLog.length === 0 ? (
                <p>기록된 작업 내역이 없습니다.</p>
              ) : (
                state.choiceLog.slice(-5).map((entry, idx) => (
                  <p key={idx} className="truncate">
                    <span className="font-mono-num font-semibold text-[#0038FF]">
                      DAY {entry.day}
                    </span>{' '}
                    · {entry.choiceLabel}
                  </p>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
