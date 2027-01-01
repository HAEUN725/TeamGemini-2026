import { useState } from 'react';
import { Eye, Layers, RotateCcw } from 'lucide-react';
import { INITIAL_POSTER_STATE } from '../data/events';
import { PosterState } from '../types/game';
import { soundEngine } from '../utils/sound';

interface PosterSvgProps {
  poster: PosterState;
}

export function PosterArtworkSvg({ poster }: PosterSvgProps) {
  // Palette resolution
  let bgFill = '#F7F5EE';
  let primaryFill = '#0038FF';
  let secondaryFill = '#16EF62';
  let textFill = '#141416';
  let subTextFill = '#4B5563';

  if (poster.colorScheme === 'gold') {
    bgFill = '#FEF08A';
    primaryFill = '#DC2626';
    secondaryFill = '#F59E0B';
    textFill = '#7F1D1D';
    subTextFill = '#92400E';
  } else if (poster.colorScheme === 'neon') {
    bgFill = '#18181B';
    primaryFill = '#16EF62';
    secondaryFill = '#FF007F';
    textFill = '#FFFFFF';
    subTextFill = '#A1A1AA';
  } else if (poster.colorScheme === 'inverted') {
    bgFill = '#0B132B';
    primaryFill = '#FDE047';
    secondaryFill = '#38BDF8';
    textFill = '#F8FAFC';
    subTextFill = '#94A3B8';
  } else if (poster.colorScheme === 'monochrome') {
    bgFill = '#FFFFFF';
    primaryFill = '#141416';
    secondaryFill = '#71717A';
    textFill = '#141416';
    subTextFill = '#52525B';
  } else if (poster.colorScheme === 'pastel_chaos') {
    bgFill = '#FCE7F3';
    primaryFill = '#EC4899';
    secondaryFill = '#A855F7';
    textFill = '#4C1D95';
    subTextFill = '#831843';
  }

  const fontFamilyAttr =
    poster.fontMood === 'emotional'
      ? 'Georgia, serif'
      : poster.fontMood === 'comic'
        ? 'cursive, sans-serif'
        : 'IBM Plex Sans KR, sans-serif';

  const skewTransform = poster.textSlant ? 'skewX(-13)' : 'skewX(0)';
  const titleFontSize = Math.round(28 * poster.textScale);
  const subFontSize = Math.round(12 * poster.textScale);
  const frameInset =
    poster.marginMode === 'cramped' ? 8 : poster.marginMode === 'wide_paradox' ? 30 : 20;

  const hasClutter = (key: PosterState['clutter'][number]) => poster.clutter.includes(key);

  const logoScaleVal = poster.logoFullScreen ? 4.4 : poster.logoScale;
  const logoCenterX = poster.logoFullScreen ? 160 : 58 + (logoScaleVal - 1) * 32;
  const logoCenterY = poster.logoFullScreen ? 210 : 48 + (logoScaleVal - 1) * 26;

  return (
    <svg
      viewBox="0 0 320 420"
      className="w-full h-auto max-h-[430px] border-2 border-[#141416] shadow-[4px_4px_0px_#141416] bg-white select-none"
      role="img"
      aria-label={`현재 작업 중인 포스터 미리보기: ${poster.fileName}`}
    >
      <defs>
        <linearGradient id="mzGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0038FF" />
          <stop offset="50%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#16EF62" />
        </linearGradient>
        <linearGradient id="mzGrad7" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF0055" />
          <stop offset="18%" stopColor="#FF8800" />
          <stop offset="35%" stopColor="#FFEE00" />
          <stop offset="52%" stopColor="#16EF62" />
          <stop offset="70%" stopColor="#00E5FF" />
          <stop offset="85%" stopColor="#0038FF" />
          <stop offset="100%" stopColor="#B5179E" />
        </linearGradient>
      </defs>

      {/* Base Poster Background */}
      <rect
        x="0"
        y="0"
        width="320"
        height="420"
        fill={
          poster.gradientLevel >= 2
            ? 'url(#mzGrad7)'
            : poster.gradientLevel === 1
              ? 'url(#mzGrad1)'
              : bgFill
        }
      />

      {/* Inner Editorial Grid Frame */}
      <rect
        x={frameInset}
        y={frameInset}
        width={320 - frameInset * 2}
        height={420 - frameInset * 2}
        fill={poster.gradientLevel >= 2 ? 'rgba(255,255,255,0.14)' : 'none'}
        stroke={textFill}
        strokeWidth="1.5"
        strokeDasharray={poster.fontMood === 'ppt' ? '5 3' : undefined}
      />

      {/* Copycat Reference Diagonal Grid */}
      {hasClutter('copycat_grid') && (
        <g opacity="0.28">
          <line x1="0" y1="0" x2="320" y2="420" stroke="#EF233C" strokeWidth="2" />
          <line x1="320" y1="0" x2="0" y2="420" stroke="#EF233C" strokeWidth="2" />
          <text
            x="160"
            y="210"
            textAnchor="middle"
            fill="#EF233C"
            fontSize="16"
            fontWeight="700"
            transform="rotate(-32 160 210)"
          >
            REFERENCE COPY 99%
          </text>
        </g>
      )}

      {/* Center Modernist Geometric Artwork */}
      <g transform="translate(160, 195)">
        <circle cx="0" cy="0" r="66" fill={primaryFill} />
        <rect x="-46" y="-22" width="92" height="44" fill={secondaryFill} stroke="#141416" strokeWidth="2" />
        <circle cx="28" cy="-34" r="18" fill={bgFill} stroke="#141416" strokeWidth="2" />
        {hasClutter('low_res_cutout') && (
          <g transform="translate(-28, -28)" shapeRendering="crispEdges">
            <rect x="0" y="0" width="56" height="56" fill="#94A3B8" stroke="#141416" strokeWidth="2" />
            <rect x="8" y="8" width="12" height="12" fill="#E2E8F0" />
            <rect x="28" y="8" width="16" height="12" fill="#CBD5E1" />
            <rect x="14" y="24" width="28" height="22" fill="#475569" />
            <text x="28" y="51" textAnchor="middle" fontSize="7" fill="#FFFFFF">
              38KB_화질깨짐
            </text>
          </g>
        )}
      </g>

      {/* Flood of Icons when Empty Space Phobia triggers */}
      {hasClutter('icon_flood') && (
        <g fontSize="16" fill={primaryFill}>
          <text x="28" y="125">★</text>
          <text x="275" y="118">✦</text>
          <text x="34" y="285">♥</text>
          <text x="268" y="275">★</text>
          <text x="85" y="135">♪</text>
          <text x="225" y="145">♨</text>
          <text x="90" y="278">✦</text>
          <text x="222" y="288">★</text>
        </g>
      )}

      {/* Client Company Logo (Scales or Takes Over Screen!) */}
      <g
        transform={`translate(${logoCenterX}, ${logoCenterY}) scale(${logoScaleVal})`}
        opacity={poster.logoFullScreen ? 0.92 : 1}
      >
        <rect
          x="-32"
          y="-13"
          width="64"
          height="26"
          fill="#FFFFFF"
          stroke="#141416"
          strokeWidth="2"
        />
        <rect x="-27" y="-8" width="14" height="16" fill={primaryFill} />
        <polygon points="-24,5 -20,-5 -16,5" fill="#16EF62" />
        <text
          x="-8"
          y="4"
          fontSize="9.5"
          fontWeight="700"
          fill="#141416"
          fontFamily="IBM Plex Sans KR, sans-serif"
        >
          네오비전
        </text>
      </g>

      {/* Top Date Metadata */}
      <g transform={`translate(292, 46) ${skewTransform}`}>
        <text
          x="0"
          y="0"
          textAnchor="end"
          fontSize="10"
          fontWeight="700"
          fill={poster.gradientLevel >= 2 ? '#FFFFFF' : textFill}
          fontFamily="IBM Plex Mono, monospace"
        >
          2026.11.30 SEOUL
        </text>
      </g>

      {/* Main Poster Headline & Subcopy */}
      <g transform={`translate(160, 96) ${skewTransform}`}>
        {poster.fontMood === 'ppt' && (
          <rect
            x="-126"
            y="-28"
            width="252"
            height="66"
            fill="rgba(255,255,255,0.75)"
            stroke="#0038FF"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />
        )}
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize={titleFontSize}
          fontWeight="700"
          fill={poster.gradientLevel >= 2 ? '#FFFFFF' : textFill}
          fontFamily={fontFamilyAttr}
        >
          NEO DESIGN
        </text>
        <text
          x="0"
          y={Math.round(titleFontSize * 0.95)}
          textAnchor="middle"
          fontSize={Math.round(titleFontSize * 0.82)}
          fontWeight="700"
          fill={poster.gradientLevel >= 2 ? '#FFEE00' : primaryFill}
          fontFamily={fontFamilyAttr}
        >
          FESTIVAL 2026
        </text>
      </g>

      {/* Bottom Editorial Info */}
      <g transform={`translate(160, 326) ${skewTransform}`}>
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize={subFontSize}
          fontWeight="600"
          fill={poster.gradientLevel >= 2 ? '#FFFFFF' : textFill}
          fontFamily={fontFamilyAttr}
        >
          서울 크리에이티브 컨퍼런스 & 전시
        </text>
        <text
          x="0"
          y="18"
          textAnchor="middle"
          fontSize="10"
          fill={poster.gradientLevel >= 2 ? '#F3F4F6' : subTextFill}
          fontFamily="IBM Plex Sans KR, sans-serif"
        >
          성수 아트홀 전관 · 오전 10:00 - 오후 08:00
        </text>
      </g>

      {/* Sparkles Clutter */}
      {hasClutter('sparkles') && (
        <g>
          <polygon
            points="52,155 57,168 70,173 57,178 52,191 47,178 34,173 47,168"
            fill="#FACC15"
            stroke="#141416"
            strokeWidth="1.5"
          />
          <polygon
            points="266,220 270,230 280,234 270,238 266,248 262,238 252,234 262,230"
            fill="#16EF62"
            stroke="#141416"
            strokeWidth="1.5"
          />
        </g>
      )}

      {/* Urgent Stamp Clutter */}
      {hasClutter('urgent_stamp') && (
        <g transform="translate(245, 138) rotate(14)">
          <circle cx="0" cy="0" r="34" fill="#EF233C" stroke="#141416" strokeWidth="2" />
          <circle cx="0" cy="0" r="29" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="0" y="-3" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
            초특급
          </text>
          <text x="0" y="11" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FEF08A">
            주목!!
          </text>
        </g>
      )}

      {/* AI Glitch 6-Finger / Prompt Error Artifact */}
      {hasClutter('ai_glitch') && (
        <g transform="translate(22, 238)">
          <rect x="0" y="0" width="84" height="36" fill="#141416" stroke="#16EF62" strokeWidth="1.5" />
          <text x="6" y="14" fontSize="8" fill="#16EF62" fontFamily="IBM Plex Mono, monospace">
            AI_GEN_HAND:6F
          </text>
          <text x="6" y="27" fontSize="7.5" fill="#F472B6" fontFamily="IBM Plex Mono, monospace">
            SEED#9948_ERR
          </text>
        </g>
      )}

      {/* Professor / Client Red Pen Markup */}
      {hasClutter('red_pen') && (
        <g>
          <ellipse
            cx="160"
            cy="195"
            rx="82"
            ry="52"
            fill="none"
            stroke="#EF233C"
            strokeWidth="2.5"
            strokeDasharray="8 4"
            transform="rotate(-8 160 195)"
          />
          <text x="210" y="152" fontSize="11" fontWeight="700" fill="#EF233C" transform="rotate(-6 210 152)">
            좀 더 힙하게?!
          </text>
        </g>
      )}

      {/* Marketing 3 QR Codes + Legal Fine Print Flood */}
      {hasClutter('qr_codes') && (
        <g transform="translate(24, 354)">
          <rect x="0" y="0" width="272" height="48" fill="#FFFFFF" stroke="#141416" strokeWidth="1.5" />
          {[0, 42, 84].map((offset, i) => (
            <g key={i} transform={`translate(${8 + offset}, 6)`}>
              <rect x="0" y="0" width="34" height="34" fill="#FFFFFF" stroke="#141416" strokeWidth="1.5" />
              <rect x="4" y="4" width="9" height="9" fill="#141416" />
              <rect x="21" y="4" width="9" height="9" fill="#141416" />
              <rect x="4" y="21" width="9" height="9" fill="#141416" />
              <rect x="15" y="15" width="7" height="7" fill="#0038FF" />
            </g>
          ))}
          <text x="132" y="16" fontSize="7.5" fontWeight="700" fill="#141416">
            사전등록 / 인스타 / 카톡필수!
          </text>
          <text x="132" y="27" fontSize="6" fill="#52525B">
            ※본 행사는 내부 사정에 의해 예고 없이 변경될 수
          </text>
          <text x="132" y="36" fontSize="6" fill="#52525B">
            있으며 환불 규정 제14조 2항에 의거하여...
          </text>
        </g>
      )}
    </svg>
  );
}

interface PosterWorkspaceProps {
  poster: PosterState;
  finalFileCount: number;
}

export function PosterWorkspace({ poster, finalFileCount }: PosterWorkspaceProps) {
  const [compareInitial, setCompareInitial] = useState(false);

  const displayedPoster = compareInitial ? INITIAL_POSTER_STATE : poster;
  const layerCount =
    12 +
    poster.clutter.length * 6 +
    poster.gradientLevel * 4 +
    (poster.logoFullScreen ? 5 : 0);

  const activeTags: string[] = [];
  if (poster.logoFullScreen) activeTags.push('로고 전체도배');
  else if (poster.logoScale > 1.3) activeTags.push(`로고 ${Math.round(poster.logoScale * 100)}%`);
  if (poster.gradientLevel >= 2) activeTags.push('7단 무지개');
  else if (poster.gradientLevel === 1) activeTags.push('그라디언트');
  if (poster.textSlant) activeTags.push('전체 기울임');
  if (poster.fontMood !== 'modern') activeTags.push(`서체:${poster.fontMood}`);
  if (poster.colorScheme !== 'cobalt') activeTags.push(`배색:${poster.colorScheme}`);
  if (poster.clutter.length > 0) activeTags.push(`추가요소 +${poster.clutter.length}`);

  return (
    <section className="retro-window flex flex-col h-full">
      {/* Window Title Bar */}
      <div className="bg-[#141416] text-white px-3 py-2 flex items-center justify-between gap-2 border-b-2 border-[#141416]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-3 h-3 bg-[#16EF62] border border-white shrink-0" aria-hidden="true" />
          <span className="font-pixel text-xs tracking-tight truncate">
            프로젝트 작업 화면 — {displayedPoster.fileName}
          </span>
        </div>
        <span className="font-mono-num text-[11px] text-[#EAE6DC] whitespace-nowrap shrink-0">
          파일 {finalFileCount}개째
        </span>
      </div>

      {/* Fictional Software Toolbar */}
      <div className="px-3 py-2 bg-[#EAE6DC] border-b-2 border-[#141416] flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 text-xs text-[#141416]">
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span className="font-mono-num whitespace-nowrap">레이어 {layerCount}개</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num whitespace-nowrap">배율 100%</span>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setCompareInitial((prev) => !prev);
          }}
          className={`px-2.5 py-1 text-xs font-semibold border-2 border-[#141416] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            compareInitial
              ? 'bg-[#0038FF] text-white'
              : 'bg-white text-[#141416] hover:bg-[#F5F2EB]'
          }`}
        >
          {compareInitial ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>현재 작업본 보기</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>1일 차 초기시안 비교</span>
            </>
          )}
        </button>
      </div>

      {/* Workspace Area with Left Mini Tool Strip + Checkerboard Artboard */}
      <div className="flex-1 flex min-h-0">
        {/* Fictional Left Tool Palette */}
        <div
          className="hidden sm:flex flex-col items-center gap-1.5 p-2 bg-[#DEDAD0] border-r-2 border-[#141416] select-none"
          aria-hidden="true"
        >
          {['↖', '⬚', '✎', 'T', '◈', '🔍'].map((sym, idx) => (
            <div
              key={sym}
              className={`w-7 h-7 border-2 border-[#141416] flex items-center justify-center text-xs font-bold ${
                idx === 0 ? 'bg-[#0038FF] text-white' : 'bg-[#F5F2EB] text-[#141416]'
              }`}
            >
              {sym}
            </div>
          ))}
          <div className="mt-2 pt-2 border-t border-[#8C877E] flex flex-col items-center">
            <div className="w-5 h-5 bg-[#0038FF] border-2 border-[#141416]" />
            <div className="w-5 h-5 bg-[#16EF62] border-2 border-[#141416] -mt-2 ml-2" />
          </div>
        </div>

        {/* Checkerboard Canvas Viewport */}
        <div className="flex-1 checkerboard-canvas p-3.5 sm:p-4 flex flex-col items-center justify-center relative">
          {compareInitial && (
            <div className="mb-2 px-2.5 py-1 bg-[#141416] text-[#16EF62] text-xs font-medium">
              비교 모드: 1일 차 원본 시안 (PROJECT_v1.0.pxd)
            </div>
          )}
          <div className="w-full max-w-[230px] sm:max-w-[255px]">
            <PosterArtworkSvg poster={displayedPoster} />
          </div>
        </div>
      </div>

      {/* Bottom File & Mutation Summary Strip (Clean Unboxed Text Metadata) */}
      <div className="px-3 py-2 bg-[#EAE6DC] border-t-2 border-[#141416] text-xs text-[#3F3F46] flex items-center justify-between gap-2 flex-wrap">
        <span className="font-mono-num truncate max-w-[230px]" title={poster.fileName}>
          {poster.fileName}
        </span>
        <span className="text-[11px] text-[#52525B] truncate">
          {activeTags.length === 0 ? '원본 그리드 유지 중' : activeTags.join(' · ')}
        </span>
      </div>
    </section>
  );
}
