import { PosterScenario } from '../data/test01Posters';

interface PosterSvgProps {
  poster: PosterScenario;
  showOverlay?: boolean;
  pickedFirst?: string | null;
  pickedSecond?: string | null;
}

export function PosterSvg({
  poster,
  showOverlay = false,
  pickedFirst = null,
  pickedSecond = null,
}: PosterSvgProps) {
  const renderArt = () => {
    switch (poster.id) {
      case 'poster-01':
        return (
          <>
            <rect width="360" height="480" fill="#F4F4F0" />
            {/* A: Giant very low contrast bg typography */}
            <text
              x="180"
              y="165"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="112"
              letterSpacing="-5"
              fill="#E5E4DE"
            >
              FORM
            </text>
            {/* D: Top-right date */}
            <text
              x="330"
              y="46"
              textAnchor="end"
              fontFamily="'JetBrains Mono', monospace"
              fontWeight="500"
              fontSize="12"
              fill="#525252"
            >
              11.20 — 12.14
            </text>
            <line x1="30" y1="62" x2="330" y2="62" stroke="#D4D4CE" strokeWidth="1" />
            {/* B: Isolated vivid cobalt circle in generous negative space */}
            <circle cx="180" cy="256" r="52" fill="#1D4ED8" />
            <circle cx="180" cy="256" r="14" fill="#F4F4F0" />
            {/* C: Bold black title at bottom */}
            <text
              x="30"
              y="404"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="34"
              letterSpacing="-1.2"
              fill="#0A0A0A"
            >
              SEOUL ARCHIVE
            </text>
            {/* E: Tiny muted footer venue */}
            <text
              x="30"
              y="446"
              fontFamily="'Noto Sans KR', sans-serif"
              fontWeight="400"
              fontSize="10.5"
              fill="#9A9A94"
            >
              성수동 아카이브홀 제2전시실 · 무료 관람
            </text>
          </>
        );

      case 'poster-02':
        return (
          <>
            <rect width="360" height="480" fill="#111113" />
            {/* A: Giant faint outline numeral 03 */}
            <text
              x="210"
              y="305"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="230"
              fill="none"
              stroke="#26262A"
              strokeWidth="2"
            >
              03
            </text>
            {/* E: Low contrast top-right session meta */}
            <text
              x="332"
              y="46"
              textAnchor="end"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="11"
              fill="#3F3F46"
            >
              SESSION VOL.03
            </text>
            {/* B: High-luminance neon lime solid block top-left */}
            <rect x="30" y="72" width="156" height="68" fill="#CCFF00" />
            <text
              x="108"
              y="114"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="24"
              fill="#0A0A0A"
            >
              LIVE NOW
            </text>
            {/* C: Pure white bold title */}
            <text
              x="30"
              y="336"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="44"
              letterSpacing="-1.5"
              fill="#FFFFFF"
            >
              SOUND LAB
            </text>
            <text
              x="30"
              y="366"
              fontFamily="'Noto Sans KR', sans-serif"
              fontSize="13"
              fill="#A1A1AA"
            >
              전자음악과 공간 음향의 실험 무대
            </text>
            {/* D: Subtle geometric QR block bottom right */}
            <g transform="translate(268, 392)" stroke="#52525B" strokeWidth="1.5" fill="none">
              <rect width="54" height="54" />
              <rect x="8" y="8" width="14" height="14" />
              <rect x="32" y="8" width="14" height="14" />
              <rect x="8" y="32" width="14" height="14" />
              <line x1="32" y1="34" x2="46" y2="34" />
              <line x1="32" y1="44" x2="46" y2="44" />
            </g>
          </>
        );

      case 'poster-03':
        return (
          <>
            <rect width="360" height="480" fill="#FFFFFF" />
            {/* C: Converging diagonal leading lines toward (256, 144) */}
            <g stroke="#E5E5E5" strokeWidth="1.4">
              <line x1="0" y1="0" x2="256" y2="144" />
              <line x1="0" y1="120" x2="256" y2="144" />
              <line x1="0" y1="260" x2="256" y2="144" />
              <line x1="40" y1="480" x2="256" y2="144" />
              <line x1="190" y1="480" x2="256" y2="144" />
              <line x1="360" y1="30" x2="256" y2="144" />
              <line x1="360" y1="290" x2="256" y2="144" />
            </g>
            {/* E: Tiny top-left label */}
            <text
              x="28"
              y="40"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="10"
              fill="#A3A3A3"
            >
              SPATIAL TYPOGRAPHY 2026
            </text>
            {/* A: High-saturation vermilion red convergence target */}
            <circle cx="256" cy="144" r="34" fill="#EF4444" />
            <circle cx="256" cy="144" r="9" fill="#FFFFFF" />
            {/* B: Bold black headline mid-left */}
            <text
              x="28"
              y="290"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="64"
              letterSpacing="-2.5"
              fill="#0A0A0A"
            >
              AXIS
            </text>
            {/* D: Two-column exhibition body text */}
            <line x1="28" y1="344" x2="332" y2="344" stroke="#0A0A0A" strokeWidth="1" />
            <text x="28" y="372" fontFamily="'Noto Sans KR', sans-serif" fontSize="11.5" fontWeight="600" fill="#262626">
              시선과 축의 조형 연구
            </text>
            <text x="28" y="392" fontFamily="'Noto Sans KR', sans-serif" fontSize="10.5" fill="#737373">
              2026.11.10 – 12.02
            </text>
            <text x="28" y="408" fontFamily="'Noto Sans KR', sans-serif" fontSize="10.5" fill="#737373">
              서울시립 북서울미술관
            </text>
            <text x="195" y="372" fontFamily="'Noto Sans KR', sans-serif" fontSize="10.5" fill="#525252">
              참여 작가 14인의
            </text>
            <text x="195" y="390" fontFamily="'Noto Sans KR', sans-serif" fontSize="10.5" fill="#525252">
              그리드·동선 설치전
            </text>
          </>
        );

      case 'poster-04':
        return (
          <>
            <rect width="360" height="480" fill="#ECEAE4" />
            {/* E: Ultra-thin frame border */}
            <rect x="18" y="18" width="324" height="444" fill="none" stroke="#D1CEC6" strokeWidth="1" />
            {/* A: Large thin muted top word */}
            <text
              x="180"
              y="126"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="300"
              fontSize="54"
              letterSpacing="4"
              fill="#9E9B92"
            >
              MODULAR
            </text>
            {/* B: Stark inverted solid black horizontal strip */}
            <rect x="18" y="206" width="324" height="72" fill="#0A0A0A" />
            <text
              x="180"
              y="253"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="32"
              letterSpacing="3"
              fill="#FFFFFF"
            >
              OPEN CALL
            </text>
            {/* C: Vivid cobalt blue large numeral bottom-left */}
            <text
              x="36"
              y="406"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="94"
              letterSpacing="-4"
              fill="#1D4ED8"
            >
              26
            </text>
            {/* D: Right schedule list */}
            <text x="182" y="352" fontFamily="'Noto Sans KR', sans-serif" fontWeight="700" fontSize="13" fill="#262626">
              신진 디자이너 공모
            </text>
            <text x="182" y="376" fontFamily="'JetBrains Mono', monospace" fontSize="11" fill="#525252">
              DEADLINE 12.18
            </text>
            <text x="182" y="396" fontFamily="'Noto Sans KR', sans-serif" fontSize="11" fill="#525252">
              시각 · 공간 · 인터랙션
            </text>
          </>
        );

      case 'poster-05':
        return (
          <>
            <rect width="360" height="480" fill="#FAF9F6" />
            {/* A: Giant soft beige arch */}
            <path d="M54 420 L54 220 A126 126 0 0 1 306 220 L306 420 Z" fill="#EAE6DC" />
            {/* C: Bold black top title */}
            <text
              x="180"
              y="84"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="36"
              letterSpacing="-1"
              fill="#0A0A0A"
            >
              TYPE FEST
            </text>
            {/* B: Ultra-high contrast centered FREE + neon lime bar */}
            <rect x="92" y="256" width="176" height="14" fill="#CCFF00" />
            <text
              x="180"
              y="252"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="62"
              letterSpacing="-2"
              fill="#0A0A0A"
            >
              FREE
            </text>
            {/* D: Dark gray bottom button box */}
            <rect x="108" y="370" width="144" height="38" fill="#262626" />
            <text
              x="180"
              y="394"
              textAnchor="middle"
              fontFamily="'Noto Sans KR', sans-serif"
              fontWeight="600"
              fontSize="13"
              fill="#FFFFFF"
            >
              사전 입장권 신청
            </text>
            {/* E: Side rotated micro date */}
            <text
              x="28"
              y="245"
              transform="rotate(-90 28 245)"
              textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="10"
              fill="#A8A29E"
            >
              SEOUL · 2026.11.28 — 11.30
            </text>
          </>
        );

      case 'poster-06':
        return (
          <>
            <rect width="360" height="480" fill="#F7F7F5" />
            {/* D: Muted year top-right */}
            <text
              x="328"
              y="46"
              textAnchor="end"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="12"
              fill="#A3A3A3"
            >
              2026
            </text>
            {/* A: Isolated vivid orange square floating in 60% empty white space */}
            <rect x="142" y="110" width="76" height="76" fill="#FF4D00" />
            {/* B: Dense bottom bold black title */}
            <line x1="28" y1="306" x2="332" y2="306" stroke="#0A0A0A" strokeWidth="1.5" />
            <text
              x="28"
              y="352"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="42"
              letterSpacing="-1.5"
              fill="#0A0A0A"
            >
              VOID SPACE
            </text>
            {/* C: 3-column body text */}
            <g fontFamily="'Noto Sans KR', sans-serif" fontSize="10" fill="#525252">
              <text x="28" y="388">여백이 만드는</text>
              <text x="28" y="404">긴장과 호흡의</text>
              <text x="28" y="420">시각 문법</text>

              <text x="134" y="388">12월 4일 금요일</text>
              <text x="134" y="404">오후 2시 – 7시</text>
              <text x="134" y="420">한남동 스튜디오</text>

              <text x="242" y="388">그래픽 워크숍</text>
              <text x="242" y="404">현장 크리틱</text>
              <text x="242" y="420">선착순 40명</text>
            </g>
            {/* E: Footer organizer */}
            <line x1="28" y1="440" x2="332" y2="440" stroke="#D4D4D4" strokeWidth="1" />
            <text x="28" y="458" fontFamily="'JetBrains Mono', monospace" fontSize="9.5" fill="#A3A3A3">
              HOSTED BY MONO LAB SEOUL
            </text>
          </>
        );

      case 'poster-07':
        return (
          <>
            <rect width="360" height="480" fill="#16181D" />
            {/* E: Faint 6-column Swiss grid */}
            <g stroke="#252830" strokeWidth="1">
              <line x1="60" y1="0" x2="60" y2="480" />
              <line x1="120" y1="0" x2="120" y2="480" />
              <line x1="180" y1="0" x2="180" y2="480" />
              <line x1="240" y1="0" x2="240" y2="480" />
              <line x1="300" y1="0" x2="300" y2="480" />
              <line x1="0" y1="160" x2="360" y2="160" />
              <line x1="0" y1="320" x2="360" y2="320" />
            </g>
            {/* C: Muted gray top-left title */}
            <text
              x="28"
              y="88"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="700"
              fontSize="24"
              fill="#71717A"
            >
              SWISS
            </text>
            <text
              x="28"
              y="116"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="700"
              fontSize="24"
              fill="#71717A"
            >
              GRID
            </text>
            {/* B: Bright cobalt tag top-right */}
            <rect x="200" y="64" width="132" height="58" fill="#2563EB" />
            <text
              x="266"
              y="101"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="22"
              fill="#FFFFFF"
            >
              UX LAB
            </text>
            {/* A: Massive pure white numeral bottom-left */}
            <text
              x="20"
              y="442"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="168"
              letterSpacing="-8"
              fill="#FFFFFF"
            >
              09
            </text>
            {/* D: Thin white speaker list bottom-right */}
            <g fontFamily="'Noto Sans KR', sans-serif" fontSize="11" fill="#A1A1AA">
              <text x="228" y="366" fill="#E4E4E7" fontWeight="600">SPEAKERS</text>
              <text x="228" y="388">김도윤 · 시스템 설계</text>
              <text x="228" y="408">이서진 · 타이포그래피</text>
              <text x="228" y="428">박현우 · 인터랙션</text>
            </g>
          </>
        );

      case 'poster-08':
        return (
          <>
            <rect width="360" height="480" fill="#FFFFFF" />
            {/* A: Uniform light gray vertical stripes */}
            <g fill="#F1F1EF">
              {Array.from({ length: 12 }).map((_, i) => (
                <rect key={i} x={i * 30 + 6} y="0" width="14" height="480" />
              ))}
            </g>
            {/* C: Top bold black headline */}
            <text
              x="180"
              y="92"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="44"
              letterSpacing="-1.5"
              fill="#0A0A0A"
            >
              BREAK GRID
            </text>
            {/* B: Tilted -11deg Neon Lime Strip breaking orientation */}
            <g transform="rotate(-11 180 248)">
              <rect x="-24" y="214" width="408" height="68" fill="#CCFF00" stroke="#0A0A0A" strokeWidth="2" />
              <text
                x="180"
                y="260"
                textAnchor="middle"
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontWeight="800"
                fontSize="36"
                letterSpacing="3"
                fill="#0A0A0A"
              >
                D-DAY · LIVE
              </text>
            </g>
            {/* D: Outlined schedule box */}
            <rect x="34" y="352" width="292" height="74" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
            <text x="52" y="380" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fontSize="12" fill="#0A0A0A">
              14:00 KEYNOTE  /  16:30 WORKSHOP
            </text>
            <text x="52" y="406" fontFamily="'Noto Sans KR', sans-serif" fontSize="11.5" fill="#525252">
              홍대 상상마당 라이브홀 B2
            </text>
            {/* E: Micro credits */}
            <text x="326" y="460" textAnchor="end" fontFamily="'JetBrains Mono', monospace" fontSize="9" fill="#A3A3A3">
              EDITION 08 · SEOUL
            </text>
          </>
        );

      case 'poster-09':
        return (
          <>
            <rect width="360" height="480" fill="#F2F2F0" />
            {/* A: Large hollow outlined typography top */}
            <text
              x="180"
              y="102"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="74"
              letterSpacing="2"
              fill="none"
              stroke="#B8B8B2"
              strokeWidth="1.8"
            >
              OPTIC
            </text>
            {/* D: Registration crosses left/right */}
            <g stroke="#525252" strokeWidth="1.5">
              <line x1="36" y1="236" x2="54" y2="236" />
              <line x1="45" y1="227" x2="45" y2="245" />
              <line x1="306" y1="236" x2="324" y2="236" />
              <line x1="315" y1="227" x2="315" y2="245" />
            </g>
            {/* B: Heavy solid black circle with crisp white focal core */}
            <circle cx="180" cy="236" r="84" fill="#0A0A0A" />
            <polygon points="180,192 218,258 142,258" fill="#FFFFFF" />
            <circle cx="180" cy="238" r="13" fill="#0A0A0A" />
            {/* C: Vivid cobalt bold title below */}
            <text
              x="180"
              y="394"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="40"
              letterSpacing="-1"
              fill="#1D4ED8"
            >
              VISION 09
            </text>
            {/* E: Muted bottom ticket link */}
            <text
              x="180"
              y="448"
              textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="10.5"
              fill="#9A9A94"
            >
              OPTIC-EXHIBITION.KR
            </text>
          </>
        );

      case 'poster-10':
      default:
        return (
          <>
            <rect width="360" height="480" fill="#0D0E12" />
            {/* A: Large dark muted deep-blue geometric wave lower half */}
            <path d="M0 300 Q90 250 180 300 T360 300 L360 480 L0 480 Z" fill="#16213E" />
            <path d="M0 350 Q90 310 180 350 T360 350 L360 480 L0 480 Z" fill="#1B2A52" />
            {/* E: Faint edition number top-right */}
            <text
              x="330"
              y="50"
              textAnchor="end"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="11"
              fill="#334155"
            >
              NO. 10 / 26
            </text>
            {/* B: Pure white ultra-bold top-left title */}
            <text
              x="28"
              y="138"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="70"
              letterSpacing="-3"
              fill="#FFFFFF"
            >
              SHIFT
            </text>
            <line x1="28" y1="158" x2="180" y2="158" stroke="#FFFFFF" strokeWidth="2.5" />
            {/* C: High-saturation crimson red circle mid-right */}
            <circle cx="274" cy="222" r="42" fill="#EF4444" />
            <text
              x="274"
              y="227"
              textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace"
              fontWeight="700"
              fontSize="13"
              fill="#FFFFFF"
            >
              2026
            </text>
            {/* D: Crisp white bottom-left metadata */}
            <text x="28" y="416" fontFamily="'Noto Sans KR', sans-serif" fontWeight="700" fontSize="14" fill="#FFFFFF">
              인터랙션 디자인 컨퍼런스
            </text>
            <text x="28" y="440" fontFamily="'JetBrains Mono', monospace" fontSize="11.5" fill="#94A3B8">
              12.19 SAT · BLUE SQUARE SEOUL
            </text>
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 360 480"
      className="w-full h-full block select-none"
      role="img"
      aria-label={`시각 주목도 테스트 포스터 ${poster.code}`}
    >
      {renderArt()}

      {showOverlay && (
        <g>
          {/* Dim poster slightly for overlay clarity */}
          <rect width="360" height="480" fill="rgba(10, 10, 10, 0.24)" />
          {poster.elements.map((el) => {
            const isTop2 = el.saliencyRank <= 2;
            const isUserPick = el.id === pickedFirst || el.id === pickedSecond;
            return (
              <g key={el.id} transform={`translate(${el.anchorX}, ${el.anchorY})`}>
                <circle
                  r={isTop2 ? 22 : 16}
                  fill={el.saliencyRank === 1 ? '#CCFF00' : el.saliencyRank === 2 ? '#2563EB' : '#0A0A0A'}
                  stroke={isUserPick ? '#FFFFFF' : 'rgba(255,255,255,0.65)'}
                  strokeWidth={isUserPick ? 3 : 1.5}
                />
                <text
                  textAnchor="middle"
                  dy="5"
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight="800"
                  fontSize={isTop2 ? '15' : '12'}
                  fill={el.saliencyRank === 1 ? '#0A0A0A' : '#FFFFFF'}
                >
                  #{el.saliencyRank}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}
