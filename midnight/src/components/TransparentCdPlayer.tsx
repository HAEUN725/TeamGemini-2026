import { useState } from 'react';
import { Disc3 } from 'lucide-react';

interface TransparentCdPlayerProps {
  coverImage: string;
  trackNumber: string;
  frequency: string;
  isPlaying: boolean;
  onTogglePlay?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export function TransparentCdPlayer({
  coverImage,
  trackNumber,
  frequency,
  isPlaying,
  onTogglePlay,
  size = 'md',
}: TransparentCdPlayerProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const trayDimension =
    size === 'sm'
      ? 'w-44 h-44'
      : size === 'lg'
        ? 'w-60 h-60 sm:w-64 sm:h-64'
        : 'w-52 h-52 sm:w-56 sm:h-56';

  const discDimension =
    size === 'sm'
      ? 'w-[152px] h-[152px]'
      : size === 'lg'
        ? 'w-[208px] h-[208px] sm:w-[224px] sm:h-[224px]'
        : 'w-[180px] h-[180px] sm:w-[196px] sm:h-[196px]';

  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Subtle ambient glow behind acrylic player */}
      <div
        className={`pointer-events-none absolute -inset-4 rounded-full blur-3xl transition-opacity duration-700 ${
          isPlaying ? 'opacity-60' : 'opacity-25'
        }`}
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(167, 139, 250, 0.36), rgba(56, 189, 248, 0.22) 55%, transparent 75%)',
        }}
      />

      {/* Minimal transparent acrylic CD player tray */}
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? '트랙 일시정지' : '트랙 재생'}
        className={`group relative ${trayDimension} flex items-center justify-center rounded-[26px] border border-white/[0.11] bg-white/[0.03] backdrop-blur-xl transition-transform duration-200 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/70 ${
          onTogglePlay ? 'cursor-pointer' : 'cursor-default'
        }`}
        style={{
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.14), 0 18px 48px -18px rgba(0, 0, 0, 0.78)',
        }}
      >
        {/* Minimalist corner optical markers (inspired by transparent MUJI / indie CD players) */}
        <span className="pointer-events-none absolute left-3 top-2.5 font-mono text-[9px] tracking-[0.14em] text-[#F2F4F8]/40 tabular-nums">
          CD-{trackNumber}
        </span>
        <span className="pointer-events-none absolute right-3 top-2.5 font-mono text-[9px] tracking-[0.12em] text-[#38BDF8]/65 tabular-nums">
          {frequency}
        </span>

        {/* Subtle circular recessed tray track */}
        <div
          className={`pointer-events-none absolute ${discDimension} scale-[1.045] rounded-full border border-white/[0.06]`}
        />

        {/* Rotating Polycarbonate CD Disc */}
        <div
          className={`relative ${discDimension} overflow-hidden rounded-full border border-white/25 cd-disc-spin ${
            isPlaying ? '' : 'cd-disc-paused'
          }`}
          style={{
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.55)',
          }}
        >
          {!imgFailed ? (
            <img
              src={coverImage}
              alt={`Track ${trackNumber} 앨범 커버`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover opacity-90 transition-opacity duration-500"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1C1F33] via-[#121626] to-[#0B192C]">
              <Disc3 className="h-12 w-12 text-[#A78BFA]/45" />
            </div>
          )}

          {/* Iridescent polycarbonate optical refraction sheen */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full mix-blend-screen"
            style={{
              background:
                'conic-gradient(from 35deg, rgba(255,255,255,0.22) 0deg, rgba(167,139,250,0.20) 55deg, rgba(56,189,248,0.24) 110deg, rgba(255,255,255,0.03) 175deg, rgba(167,139,250,0.16) 245deg, rgba(56,189,248,0.18) 305deg, rgba(255,255,255,0.22) 360deg)',
            }}
          />

          {/* Fine concentric optical tracks */}
          <div
            className="pointer-events-none absolute inset-[10%] rounded-full border border-white/[0.10]"
          />
          <div
            className="pointer-events-none absolute inset-[22%] rounded-full border border-white/[0.07]"
          />

          {/* Frosted polycarbonate inner clamping hub */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#0D1019]/75 backdrop-blur-md">
            {/* Inner metallic edge */}
            <div className="flex h-[54%] w-[54%] items-center justify-center rounded-full border border-white/25 bg-[#090B10] shadow-inner">
              <div className="h-1.5 w-1.5 rounded-full bg-white/30" />
            </div>
          </div>
        </div>

        {/* Fixed diagonal acrylic glass reflection across the tray lid */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[26px]"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.02) 38%, transparent 52%, rgba(56,189,248,0.05) 100%)',
          }}
        />
      </button>
    </div>
  );
}
