import { LogoConfigState, LogoScenario } from '../data/test04Logos';

interface LogoSvgProps {
  scenario: LogoScenario;
  config: LogoConfigState;
  size: number;
}

export function LogoSvg({ scenario, config, size }: LogoSvgProps) {
  const {
    removeOuterOrnaments,
    removeMicroText,
    removeInnerHatching,
    strokeWidth,
    detailLevel,
    symbolForm,
    elementGap,
  } = config;

  const isBadge = symbolForm === 'badge';
  const isFramed = symbolForm === 'framed';

  // Color inversion when badge mode is active
  const fg = isBadge ? '#FFFFFF' : scenario.darkColor;
  const accent = isBadge ? '#CCFF00' : scenario.accentColor;

  // Inner scale slightly larger when outer frame is removed (better 16px occupancy!)
  const coreScale = isFramed ? 0.78 : isBadge ? 0.84 : 0.94;
  const g = elementGap;

  const renderBrandGeometry = () => {
    if (scenario.id === 'logo-01') {
      // AURELIA BOTANICA: Arch 'A' + central botanical leaf vein + ornate wreath
      return (
        <g transform={`translate(64, 64) scale(${coreScale}) translate(-64, -64)`}>
          {/* Outer botanical wreath ornaments */}
          {!removeOuterOrnaments && (
            <g stroke={fg} strokeWidth={Math.max(1.2, strokeWidth * 0.45)} fill="none" opacity="0.8">
              <circle cx="64" cy="64" r="56" strokeDasharray="3 3" />
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const x1 = 64 + Math.cos(angle) * 48;
                const y1 = 64 + Math.sin(angle) * 48;
                const x2 = 64 + Math.cos(angle) * 56;
                const y2 = 64 + Math.sin(angle) * 56;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
              })}
            </g>
          )}

          {detailLevel === 'extreme' ? (
            // Over-simplified generic triangle (loses signature botanical arch identity)
            <polygon
              points={`64,${28 - g * 0.3} ${96 + g * 0.3},96 ${32 - g * 0.3},96`}
              fill="none"
              stroke={fg}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
          ) : (
            <>
              {/* Signature Arch A Monogram */}
              <path
                d={`M ${34 - g * 0.35} 98 L 64 ${24 - g * 0.3} L ${94 + g * 0.35} 98`}
                fill="none"
                stroke={fg}
                strokeWidth={strokeWidth}
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              {/* Botanical Crossbar / Leaf Stem */}
              <line
                x1={46 - g * 0.2}
                y1={74 + g * 0.35}
                x2={82 + g * 0.2}
                y2={74 + g * 0.35}
                stroke={accent}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
              />
              {/* Signature Central Leaf Diamond */}
              <path
                d={`M 64 ${44 - g * 0.2} Q ${74 + g * 0.2} 57 64 ${68 - g * 0.15} Q ${54 - g * 0.2} 57 64 ${44 - g * 0.2} Z`}
                fill={accent}
              />

              {/* Detailed mode extra fine leaf veins */}
              {detailLevel === 'detailed' && (
                <g stroke={fg} strokeWidth={Math.max(1, strokeWidth * 0.38)} fill="none">
                  <path d="M 42 84 Q 30 62 48 42" />
                  <path d="M 86 84 Q 98 62 80 42" />
                  <circle cx="64" cy="18" r="2.5" fill={fg} />
                </g>
              )}

              {/* Inner fine hatching lines */}
              {!removeInnerHatching && (
                <g stroke={fg} strokeWidth="1.2" opacity="0.7">
                  <line x1="52" y1="84" x2="76" y2="84" />
                  <line x1="48" y1="90" x2="80" y2="90" />
                  <line x1="44" y1="96" x2="84" y2="96" />
                </g>
              )}
            </>
          )}

          {/* Micro serif tagline (unreadable at 16px!) */}
          {!removeMicroText && (
            <text
              x="64"
              y="112"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontSize="7.5"
              letterSpacing="2.4"
              fill={fg}
            >
              EST. 1998 ATELIER
            </text>
          )}
        </g>
      );
    }

    if (scenario.id === 'logo-02') {
      // KRONOS HOROLOGY: Precision Hourglass Triangles + Center Pivot + Dial Ticks
      return (
        <g transform={`translate(64, 64) scale(${coreScale}) translate(-64, -64)`}>
          {!removeOuterOrnaments && (
            <g stroke={fg} strokeWidth={Math.max(1.2, strokeWidth * 0.4)} fill="none">
              <circle cx="64" cy="64" r="56" />
              <circle cx="64" cy="64" r="51" strokeDasharray="2 4" />
              {Array.from({ length: 24 }).map((_, i) => {
                const a = (i * 15 * Math.PI) / 180;
                return (
                  <line
                    key={i}
                    x1={64 + Math.cos(a) * 45}
                    y1={64 + Math.sin(a) * 45}
                    x2={64 + Math.cos(a) * 51}
                    y2={64 + Math.sin(a) * 51}
                  />
                );
              })}
            </g>
          )}

          {detailLevel === 'extreme' ? (
            // Over-simplified plain circle
            <circle cx="64" cy="64" r="34" fill="none" stroke={fg} strokeWidth={strokeWidth} />
          ) : (
            <>
              {/* Upper hourglass wedge */}
              <polygon
                points={`${34 - g * 0.25},${28 - g * 0.35} ${94 + g * 0.25},${28 - g * 0.35} 64,${59 - g * 0.35}`}
                fill="none"
                stroke={fg}
                strokeWidth={strokeWidth}
                strokeLinejoin="miter"
              />
              {/* Lower hourglass wedge */}
              <polygon
                points={`${34 - g * 0.25},${100 + g * 0.35} ${94 + g * 0.25},${100 + g * 0.35} 64,${69 + g * 0.35}`}
                fill="none"
                stroke={fg}
                strokeWidth={strokeWidth}
                strokeLinejoin="miter"
              />
              {/* Center horology jewel pivot */}
              <circle cx="64" cy="64" r={Math.max(3.5, strokeWidth * 0.65)} fill={accent} />

              {detailLevel === 'detailed' && (
                <g stroke={fg} strokeWidth={Math.max(1.1, strokeWidth * 0.35)} fill="none">
                  <line x1="26" y1="64" x2="46" y2="64" />
                  <line x1="82" y1="64" x2="102" y2="64" />
                  <circle cx="64" cy="64" r="24" strokeDasharray="3 3" />
                </g>
              )}

              {!removeInnerHatching && (
                <g stroke={fg} strokeWidth="1.2" opacity="0.7">
                  <line x1="48" y1="36" x2="80" y2="36" />
                  <line x1="53" y1="42" x2="75" y2="42" />
                  <line x1="53" y1="86" x2="75" y2="86" />
                  <line x1="48" y1="92" x2="80" y2="92" />
                </g>
              )}
            </>
          )}

          {!removeMicroText && (
            <text
              x="64"
              y="115"
              textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="7"
              letterSpacing="1.8"
              fill={fg}
            >
              GENEVE · CHRONO
            </text>
          )}
        </g>
      );
    }

    // logo-03: MONOLITH AUDIO: 3 Acoustic Monolith Bars + Harmonic Cutout
    const barW = Math.max(4, strokeWidth * 1.45);
    const spread = 14 + g * 1.35;
    return (
      <g transform={`translate(64, 64) scale(${coreScale}) translate(-64, -64)`}>
        {!removeOuterOrnaments && (
          <g stroke={fg} strokeWidth={Math.max(1.2, strokeWidth * 0.4)} fill="none">
            {/* Corner technical brackets */}
            <path d="M 16 32 L 16 16 L 32 16" />
            <path d="M 96 16 L 112 16 L 112 32" />
            <path d="M 16 96 L 16 112 L 32 112" />
            <path d="M 96 112 L 112 112 L 112 96" />
            <circle cx="64" cy="64" r="54" strokeDasharray="2 5" opacity="0.5" />
          </g>
        )}

        {detailLevel === 'extreme' ? (
          // Over-simplified single square block
          <rect
            x="40"
            y="40"
            width="48"
            height="48"
            fill={fg}
          />
        ) : (
          <>
            {/* 3 Asymmetric Monolith Bars */}
            <rect
              x={64 - spread - barW / 2}
              y="40"
              width={barW}
              height="52"
              fill={fg}
              rx="1"
            />
            <rect
              x={64 - barW / 2}
              y="22"
              width={barW}
              height="80"
              fill={accent}
              rx="1"
            />
            <rect
              x={64 + spread - barW / 2}
              y="32"
              width={barW}
              height="60"
              fill={fg}
              rx="1"
            />

            {/* Signature top soundwave cutout */}
            <circle cx="64" cy="36" r={Math.max(2.5, barW * 0.25)} fill={isBadge ? '#0A0A0A' : '#FFFFFF'} />

            {detailLevel === 'detailed' && (
              <g stroke={fg} strokeWidth="1.4" fill="none" opacity="0.75">
                <path d="M 22 48 Q 14 64 22 80" />
                <path d="M 106 48 Q 114 64 106 80" />
                <path d="M 16 40 Q 6 64 16 88" />
                <path d="M 112 40 Q 122 64 112 88" />
              </g>
            )}

            {!removeInnerHatching && (
              <g stroke={isBadge ? '#0A0A0A' : '#FFFFFF'} strokeWidth="1.3">
                <line x1="20" y1="56" x2="108" y2="56" />
                <line x1="20" y1="64" x2="108" y2="64" />
                <line x1="20" y1="72" x2="108" y2="72" />
              </g>
            )}
          </>
        )}

        {!removeMicroText && (
          <text
            x="64"
            y="115"
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="7"
            letterSpacing="2"
            fill={fg}
          >
            ACOUSTIC LABS
          </text>
        )}
      </g>
    );
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      className="block shrink-0"
      role="img"
      aria-label={`${scenario.brandName} 로고 ${size}px 미리보기`}
    >
      {/* Container Silhouette based on SymbolForm */}
      {isBadge && <rect x="4" y="4" width="120" height="120" rx="22" fill="#0A0A0A" />}
      {isFramed && (
        <circle
          cx="64"
          cy="64"
          r="60"
          fill="#FFFFFF"
          stroke="#0A0A0A"
          strokeWidth={Math.max(2, strokeWidth * 0.55)}
        />
      )}
      {renderBrandGeometry()}
    </svg>
  );
}
