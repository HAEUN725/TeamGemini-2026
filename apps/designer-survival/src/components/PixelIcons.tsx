import avatarProf from '../assets/images/avatar_prof_pixel_1795104922400.jpg';
import avatarLead from '../assets/images/avatar_lead_pixel_1795104922400.jpg';
import avatarClient from '../assets/images/avatar_client_pixel_1795104923159.jpg';
import { useState } from 'react';
import { ENDING_PIXEL_GRIDS, PIXEL_PALETTE } from '../data/endings';
import { EndingId, SenderRole } from '../types/game';

export function DesktopPixelIcon({
  kind,
}: {
  kind: 'psd' | 'chat' | 'mental' | 'trash' | 'resign';
}) {
  if (kind === 'psd') {
    return (
      <svg viewBox="0 0 32 32" className="w-10 h-10 shrink-0" shapeRendering="crispEdges">
        <rect x="4" y="2" width="20" height="28" fill="#FFFFFF" stroke="#141416" strokeWidth="2" />
        <rect x="20" y="2" width="6" height="6" fill="#CFCAC0" stroke="#141416" strokeWidth="2" />
        <rect x="2" y="16" width="24" height="10" fill="#0038FF" stroke="#141416" strokeWidth="2" />
        <rect x="5" y="19" width="2" height="5" fill="#FFFFFF" />
        <rect x="7" y="19" width="2" height="2" fill="#FFFFFF" />
        <rect x="11" y="19" width="3" height="5" fill="#16EF62" />
        <rect x="16" y="19" width="3" height="5" fill="#FFFFFF" />
        <rect x="8" y="7" width="8" height="6" fill="#0038FF" />
      </svg>
    );
  }

  if (kind === 'chat') {
    return (
      <svg viewBox="0 0 32 32" className="w-10 h-10 shrink-0" shapeRendering="crispEdges">
        <rect x="3" y="4" width="24" height="18" fill="#FFFFFF" stroke="#141416" strokeWidth="2" />
        <rect x="3" y="4" width="24" height="5" fill="#0038FF" />
        <polygon points="8,22 8,28 15,22" fill="#FFFFFF" stroke="#141416" strokeWidth="2" />
        <rect x="7" y="12" width="14" height="2" fill="#141416" />
        <rect x="7" y="16" width="10" height="2" fill="#141416" />
        <rect x="20" y="2" width="10" height="9" fill="#EF233C" stroke="#141416" strokeWidth="2" />
        <rect x="24" y="4" width="2" height="3" fill="#FFFFFF" />
        <rect x="24" y="8" width="2" height="1" fill="#FFFFFF" />
      </svg>
    );
  }

  if (kind === 'mental') {
    return (
      <svg viewBox="0 0 32 32" className="w-10 h-10 shrink-0" shapeRendering="crispEdges">
        <rect x="3" y="4" width="26" height="22" fill="#141416" />
        <rect x="5" y="6" width="22" height="18" fill="#0D1F14" />
        <polyline
          points="6,16 11,16 13,9 16,21 19,12 21,16 26,16"
          fill="none"
          stroke="#16EF62"
          strokeWidth="2"
        />
        <rect x="10" y="26" width="12" height="3" fill="#8C877E" stroke="#141416" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === 'trash') {
    return (
      <svg viewBox="0 0 32 32" className="w-10 h-10 shrink-0" shapeRendering="crispEdges">
        <rect x="7" y="6" width="18" height="3" fill="#CFCAC0" stroke="#141416" strokeWidth="2" />
        <rect x="12" y="3" width="8" height="3" fill="#CFCAC0" stroke="#141416" strokeWidth="2" />
        <rect x="8" y="9" width="16" height="20" fill="#EAE6DC" stroke="#141416" strokeWidth="2" />
        <rect x="12" y="13" width="2" height="12" fill="#141416" />
        <rect x="16" y="13" width="2" height="12" fill="#141416" />
        <rect x="20" y="13" width="2" height="12" fill="#141416" />
      </svg>
    );
  }

  // resign.txt
  return (
    <svg viewBox="0 0 32 32" className="w-10 h-10 shrink-0" shapeRendering="crispEdges">
      <rect x="5" y="2" width="22" height="28" fill="#FFFFFF" stroke="#141416" strokeWidth="2" />
      <rect x="9" y="7" width="14" height="3" fill="#EF233C" />
      <rect x="9" y="13" width="14" height="2" fill="#141416" />
      <rect x="9" y="17" width="12" height="2" fill="#141416" />
      <rect x="9" y="21" width="9" height="2" fill="#141416" />
      <rect x="19" y="21" width="5" height="5" fill="#EF233C" />
    </svg>
  );
}

export function EndingPixelArt({
  endingId,
  className = 'w-24 h-24',
}: {
  endingId: EndingId;
  className?: string;
}) {
  const grid = ENDING_PIXEL_GRIDS[endingId];
  return (
    <svg viewBox="0 0 12 12" className={className} shapeRendering="crispEdges" aria-hidden="true">
      {grid.map((row, y) =>
        row.split('').map((cell, x) => {
          const fill = PIXEL_PALETTE[cell];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />;
        })
      )}
    </svg>
  );
}

const SENDER_IMAGE_MAP: Record<SenderRole, string | null> = {
  [SenderRole.CLIENT]: avatarClient,
  [SenderRole.MARKETER]: avatarClient,
  [SenderRole.TEAM_LEAD]: avatarLead,
  [SenderRole.PROFESSOR]: avatarProf,
  [SenderRole.SYSTEM]: null,
};

export function SenderAvatar({ role, name }: { role: SenderRole; name: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = SENDER_IMAGE_MAP[role];

  if (src && !imgFailed) {
    return (
      <div className="relative w-12 h-12 shrink-0 border-2 border-[#141416] bg-[#F5F2EB] overflow-hidden">
        <img
          src={src}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="w-12 h-12 shrink-0 border-2 border-[#141416] bg-[#0038FF] text-white flex items-center justify-center font-pixel text-sm">
      {role === SenderRole.SYSTEM ? 'ERR' : name.slice(0, 1)}
    </div>
  );
}

export function RetroStatBar({
  value,
  max = 100,
  tone,
}: {
  value: number;
  max?: number;
  tone: 'mental' | 'cobalt' | 'green' | 'amber';
}) {
  const clamped = Math.max(0, Math.min(max, value));
  const pct = Math.round((clamped / max) * 100);
  const segments = 20;
  const filledSegments = Math.round((pct / 100) * segments);

  let fillHex = '#0038FF';
  if (tone === 'mental') {
    if (pct <= 25) fillHex = '#EF233C';
    else if (pct <= 50) fillHex = '#F59E0B';
    else fillHex = '#16A34A';
  } else if (tone === 'green') {
    fillHex = '#16A34A';
  } else if (tone === 'amber') {
    fillHex = pct <= 25 ? '#EF233C' : '#0038FF';
  }

  return (
    <svg
      viewBox="0 0 200 14"
      className="w-full h-3.5 border-2 border-[#141416] bg-white block"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: segments }).map((_, idx) => {
        const isFilled = idx < filledSegments;
        return (
          <rect
            key={idx}
            x={idx * 10 + 1}
            y={1.5}
            width={8}
            height={11}
            fill={isFilled ? fillHex : '#EAE6DC'}
          />
        );
      })}
    </svg>
  );
}
