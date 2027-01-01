import desk from '../assets/images/designer_desk_pixel_1795104922195.jpg';
import { useState } from 'react';
import { Play, RotateCcw, X } from 'lucide-react';
import { DesktopPixelIcon } from './PixelIcons';
import { PosterArtworkSvg } from './PosterWorkspace';
import { INITIAL_POSTER_STATE } from '../data/events';
import { EndingId, SavedRunState } from '../types/game';
import { soundEngine } from '../utils/sound';

type DesktopFileModal = 'psd' | 'chat' | 'mental' | 'trash' | 'resign' | null;

interface TitleDesktopProps {
  savedRun: SavedRunState | null;
  unlockedEndings: EndingId[];
  onStartNewGame: () => void;
  onResumeGame: () => void;
  onOpenArchive: () => void;
}

export function TitleDesktop({
  savedRun,
  unlockedEndings,
  onStartNewGame,
  onResumeGame,
  onOpenArchive,
}: TitleDesktopProps) {
  const [openFile, setOpenFile] = useState<DesktopFileModal>(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const desktopIcons: Array<{
    id: Exclude<DesktopFileModal, null>;
    label: string;
  }> = [
    { id: 'psd', label: 'PROJECT_FINAL.psd' },
    { id: 'chat', label: 'CLIENT_CHAT.exe' },
    { id: 'mental', label: 'MENTAL_STATUS.exe' },
    { id: 'trash', label: 'TRASH' },
    { id: 'resign', label: '퇴사신청서.txt' },
  ];

  const handleIconClick = (id: Exclude<DesktopFileModal, null>) => {
    soundEngine.playClick();
    if (id === 'mental') {
      onOpenArchive();
      return;
    }
    setOpenFile(id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Retro Desktop Icons Column */}
        <div className="lg:col-span-3 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-2 gap-3">
          {desktopIcons.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleIconClick(item.id)}
              className="group flex flex-col items-center gap-2 p-2.5 rounded-none border-2 border-transparent hover:border-[#141416] hover:bg-white/75 focus-visible:outline-2 focus-visible:outline-[#0038FF] transition-colors cursor-pointer text-center"
            >
              <DesktopPixelIcon kind={item.id} />
              <span className="font-mono-num text-xs font-semibold text-[#141416] group-hover:bg-[#0038FF] group-hover:text-white px-1 break-all leading-tight">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Center/Right Main Executable Launcher Window */}
        <div className="lg:col-span-9 retro-window overflow-hidden">
          {/* Title Bar */}
          <div className="bg-[#0038FF] text-white px-4 py-2.5 border-b-2 border-[#141416] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-3.5 h-3.5 bg-[#16EF62] border-2 border-[#141416] shrink-0" />
              <span className="font-pixel text-sm sm:text-base tracking-tight truncate">
                C:\DESKTOP\DESIGNER_SURVIVAL.exe
              </span>
            </div>
            <span className="font-mono-num text-xs text-white/90 whitespace-nowrap shrink-0">
              엔딩 수집 {unlockedEndings.length}/8
            </span>
          </div>

          {/* Launcher Body */}
          <div className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Left Copy & Primary Action */}
            <div className="md:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono-num text-xs font-semibold text-[#0038FF] mb-2">
                  직장인 블랙코미디 생존 시뮬레이션 · 총 5일 과정
                </p>
                <h1 className="font-pixel text-2xl sm:text-4xl font-bold text-[#141416] tracking-tight leading-tight mb-3">
                  DESIGNER SURVIVAL.exe
                </h1>
                <p className="text-lg sm:text-xl font-bold text-[#141416] mb-4">
                  “디자이너로 5일 버티면 인정해 드립니다.”
                </p>
                <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                  오늘부터 디자인 에이전시 신입 디자이너로 출근합니다. ‘로고는 크게, 여백은 넓게, 힙하고
                  MZ스럽게’를 외치는 클라이언트와 교수님, 팀장님 사이에서 멘탈과 포스터를 지키고 금요일
                  퇴근 시간까지 살아남으세요.
                </p>
              </div>

              {/* Core Mechanics Summary */}
              <div className="bg-white border-2 border-[#141416] p-4 text-xs sm:text-sm text-[#27272A] space-y-1.5">
                <div className="font-bold text-[#141416] mb-1">근무 수칙 안내</div>
                <p>01. 하루 3건씩 총 5일간 15개의 실화 기반 수정 요청이 도착합니다.</p>
                <p>02. 모든 선택에 따라 상단 프로젝트 작업 화면의 포스터가 실시간으로 기괴해집니다.</p>
                <p>03. 멘탈 HP가 0이 되면 즉시 사직서를 제출하고 조기 퇴사합니다.</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playDayClear();
                    onStartNewGame();
                  }}
                  className="retro-btn-primary px-6 py-3.5 text-base font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current shrink-0" />
                  <span>신입 디자이너로 입사하기</span>
                </button>

                {savedRun && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onResumeGame();
                    }}
                    className="retro-btn px-4 py-3.5 text-sm font-bold text-[#141416] flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" />
                    <span>이어하기 (DAY {savedRun.day})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Pixel Art Showcase */}
            <div className="md:col-span-5 flex flex-col">
              <div className="border-2 border-[#141416] bg-[#141416] p-2 flex-1 flex flex-col justify-between">
                {!heroImgError ? (
                  <img
                    src={desk}
                    alt="야근 중인 신입 디자이너의 레트로 컴퓨터 책상 픽셀 일러스트"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full min-h-[220px] object-cover border border-[#3F3F46]"
                  />
                ) : (
                  <div className="w-full min-h-[220px] bg-[#EAE6DC] p-4 flex items-center justify-center">
                    <div className="w-40">
                      <PosterArtworkSvg poster={INITIAL_POSTER_STATE} />
                    </div>
                  </div>
                )}
                <div className="pt-2 px-1 flex items-center justify-between text-[11px] font-mono-num text-[#EAE6DC]">
                  <span>바탕화면 아이콘을 눌러보세요</span>
                  <span>8 멀티엔딩</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Icon Inspector Popups */}
      {openFile && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          onClick={() => setOpenFile(null)}
        >
          <div
            className="retro-window w-full max-w-md animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#141416] text-white px-3.5 py-2 flex items-center justify-between border-b-2 border-[#141416]">
              <span className="font-pixel text-xs truncate">
                {openFile === 'psd' && 'PROJECT_FINAL.psd — 미리보기'}
                {openFile === 'chat' && 'CLIENT_CHAT.exe — 대기 중인 대화'}
                {openFile === 'trash' && '휴지통 (TRASH) — 4개 항목'}
                {openFile === 'resign' && '메모장 — 퇴사신청서.txt'}
              </span>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setOpenFile(null);
                }}
                className="w-6 h-6 bg-[#EF233C] text-white border border-white flex items-center justify-center cursor-pointer"
                aria-label="창 닫기"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-5 text-sm text-[#141416] space-y-4">
              {openFile === 'psd' && (
                <>
                  <p className="text-xs text-[#52525B]">
                    입사 첫날 배정받은 따끈따끈한 1차 포스터 원본 시안입니다. 과연 5일 뒤에도 이 멀쩡한
                    모습을 유지할 수 있을까요?
                  </p>
                  <div className="max-w-[210px] mx-auto">
                    <PosterArtworkSvg poster={INITIAL_POSTER_STATE} />
                  </div>
                </>
              )}

              {openFile === 'chat' && (
                <div className="space-y-2.5 bg-white border-2 border-[#141416] p-3.5">
                  <p className="font-bold text-[#0038FF]">김갑수 대표 (읽지 않은 메시지 12)</p>
                  <p className="bg-[#EAE6DC] p-2.5 border border-[#141416] text-xs">
                    “디자이너님~ 입사 축하드려요! 부담 갖지 마시고 그냥 감각적으로 힙하면서 클래식하게
                    부탁드려요ㅎㅎ”
                  </p>
                  <p className="text-xs text-[#EF233C] font-semibold">
                    경고: 입사 버튼을 누르는 순간 읽음 처리됩니다.
                  </p>
                </div>
              )}

              {openFile === 'trash' && (
                <div className="bg-white border-2 border-[#141416] divide-y divide-[#DEDAD0] text-xs font-mono-num">
                  <div className="p-2.5 flex justify-between">
                    <span>디자이너의_자존심.dll</span>
                    <span className="text-[#71717A]">삭제됨</span>
                  </div>
                  <div className="p-2.5 flex justify-between">
                    <span>금요일_저녁약속.ics</span>
                    <span className="text-[#71717A]">영구삭제</span>
                  </div>
                  <div className="p-2.5 flex justify-between">
                    <span>정상적인_거북목_경추.sys</span>
                    <span className="text-[#71717A]">복구불가</span>
                  </div>
                  <div className="p-2.5 flex justify-between">
                    <span>시안_최종_진짜최종_구버전.psd</span>
                    <span className="text-[#71717A]">1.84 GB</span>
                  </div>
                </div>
              )}

              {openFile === 'resign' && (
                <div className="bg-white border-2 border-[#141416] p-4 font-mono-num text-xs leading-relaxed space-y-2">
                  <p className="text-base font-bold text-center border-b border-[#141416] pb-2">
                    사 직 서
                  </p>
                  <p>성명: 김신입 (디자인팀)</p>
                  <p>
                    사유: 클라이언트의 ‘차가운 느낌의 따뜻한 블루’ 및 ‘여백 넓히면서 글씨 200% 확대’
                    요청으로 인한 일신상의 멘탈 붕괴.
                  </p>
                  <p className="text-[#0038FF] pt-1">
                    ※ 아직 입사 전입니다! 최소 하루는 출근해 보고 제출합시다.
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setOpenFile(null);
                  }}
                  className="retro-btn px-4 py-2 text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
