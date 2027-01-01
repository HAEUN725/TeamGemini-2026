import React from 'react';
import type { GlyphCoord } from '../data/puzzles';

interface GlyphSVGProps {
  glyph: GlyphCoord;
  size?: number;
  highlight?: boolean;
  indexLabel?: string;
}

/**
 * 5-node reticle positions inside a 64x64 viewBox:
 * 1 = Top (12 o'clock), 2 = Right (3 o'clock), 3 = Bottom (6 o'clock),
 * 4 = Left (9 o'clock), 5 = Center (origin)
 */
const RETICLE_NODES: Record<GlyphCoord['pos'], { x: number; y: number }> = {
  1: { x: 32, y: 20 },
  2: { x: 44, y: 32 },
  3: { x: 32, y: 44 },
  4: { x: 20, y: 32 },
  5: { x: 32, y: 32 },
};

function renderOuterFrame(edges: GlyphCoord['edges'], strokeColor: string) {
  switch (edges) {
    case 1:
      // Single horizontal base edge
      return (
        <line
          x1="12"
          y1="55"
          x2="52"
          y2="55"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="square"
        />
      );
    case 2:
      // Two-edge L-bracket (left + bottom)
      return (
        <polyline
          points="10,12 10,54 54,54"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      );
    case 3:
      // 3-edge equilateral-style triangle framing the reticle cleanly
      return (
        <polygon
          points="32,6 58,54 6,54"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="miter"
        />
      );
    case 4:
      // 4-edge square
      return (
        <rect
          x="9"
          y="9"
          width="46"
          height="46"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.2"
        />
      );
    case 5:
      // 5-edge regular pentagon (center 32,33, radius 26)
      return (
        <polygon
          points="32,7 56.7,25 47.3,54 16.7,54 7.3,25"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="miter"
        />
      );
    case 6:
      // 6-edge regular hexagon (center 32,32, radius 26)
      return (
        <polygon
          points="32,6 54.5,19 54.5,45 32,58 9.5,45 9.5,19"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="miter"
        />
      );
  }
}

export const GlyphSVG: React.FC<GlyphSVGProps> = ({
  glyph,
  size = 58,
  highlight = false,
  indexLabel,
}) => {
  const frameStroke = highlight ? '#B8FF65' : '#EAECEF';
  const dotFill = highlight ? '#B8FF65' : '#EAECEF';
  const activeNode = RETICLE_NODES[glyph.pos];

  return (
    <div className="inline-flex flex-col items-center gap-1.5">
      <div
        className={`flex items-center justify-center rounded-md border bg-[#0C0E12] p-1.5 ${
          highlight ? 'border-[#B8FF65]/35' : 'border-[#EAECEF]/12'
        }`}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          role="img"
          aria-label={`암호 기호 ${indexLabel ?? ''}`}
        >
          {/* Faint 5-node crosshair reticle for unambiguous coordinate reading */}
          <line x1="32" y1="20" x2="32" y2="44" stroke="rgba(234,236,239,0.12)" strokeWidth="1" />
          <line x1="20" y1="32" x2="44" y2="32" stroke="rgba(234,236,239,0.12)" strokeWidth="1" />
          {([1, 2, 3, 4, 5] as const).map((nodeKey) => {
            const pt = RETICLE_NODES[nodeKey];
            return (
              <circle
                key={nodeKey}
                cx={pt.x}
                cy={pt.y}
                r="1.5"
                fill="rgba(234,236,239,0.18)"
              />
            );
          })}

          {/* Outer geometric frame (1 to 6 edges) */}
          {renderOuterFrame(glyph.edges, frameStroke)}

          {/* Active inner node */}
          <circle cx={activeNode.x} cy={activeNode.y} r="4.2" fill={dotFill} />
        </svg>
      </div>
      {indexLabel && (
        <span className="font-mono text-[11px] text-[#8E96A4] tabular-nums">{indexLabel}</span>
      )}
    </div>
  );
};
