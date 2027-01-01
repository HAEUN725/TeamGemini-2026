import { Lock, X } from 'lucide-react';
import { ENDINGS } from '../data/endings';
import { EndingId } from '../types/game';
import { soundEngine } from '../utils/sound';
import { EndingPixelArt } from './PixelIcons';

interface EndingArchiveModalProps {
  unlockedEndings: EndingId[];
  onClose: () => void;
}

const ORDERED_ENDING_IDS: EndingId[] = [
  'LEGENDARY_DESIGNER',
  'CAFFEINE_LIFEFORM',
  'REVISION_COLLECTOR',
  'ARTIST_PRIDE',
  'RESIGNATION',
  'FREELANCER_INDEPENDENCE',
  'AI_HANDOVER',
  'LEGENDARY_FINAL_FILE',
];

export function EndingArchiveModal({ unlockedEndings, onClose }: EndingArchiveModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="retro-window w-full max-w-3xl max-h-[85vh] flex flex-col animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0038FF] text-white px-4 py-2.5 flex items-center justify-between border-b-2 border-[#141416]">
          <span className="font-pixel text-xs sm:text-sm truncate">
            MENTAL_STATUS.exe — 멀티 엔딩 도감 ({unlockedEndings.length}/8 달성)
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="w-6 h-6 bg-[#EF233C] text-white border border-white flex items-center justify-center cursor-pointer shrink-0"
            aria-label="엔딩 도감 닫기"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ORDERED_ENDING_IDS.map((id) => {
            const def = ENDINGS[id];
            const isUnlocked = unlockedEndings.includes(id);

            return (
              <div
                key={id}
                className={`border-2 border-[#141416] p-4 flex gap-3.5 items-start ${
                  isUnlocked ? 'bg-white' : 'bg-[#EAE6DC]/75'
                }`}
              >
                <div className="w-16 h-16 shrink-0 border-2 border-[#141416] bg-[#F5F2EB] flex items-center justify-center">
                  {isUnlocked ? (
                    <EndingPixelArt endingId={id} className="w-12 h-12" />
                  ) : (
                    <Lock className="w-6 h-6 text-[#71717A]" />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="font-mono-num text-[11px] font-bold text-[#52525B]">
                    ENDING #0{def.number}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#141416] truncate">
                    {isUnlocked ? def.name : '??? (미발견 엔딩)'}
                  </h3>
                  {isUnlocked ? (
                    <>
                      <p className="text-xs font-semibold text-[#0038FF]">칭호: {def.honorific}</p>
                      <p className="text-xs text-[#3F3F46] leading-relaxed">{def.description}</p>
                    </>
                  ) : (
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      달성 조건 힌트: {def.unlockHint}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-4 py-3 bg-[#EAE6DC] border-t-2 border-[#141416] flex items-center justify-between gap-2">
          <span className="text-xs text-[#3F3F46]">
            다양한 선택지로 8가지 디자이너의 운명을 모두 수집해 보세요.
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="retro-btn px-4 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
