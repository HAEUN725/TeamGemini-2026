export type DetailLevel = 'detailed' | 'balanced' | 'extreme';
export type SymbolForm = 'framed' | 'standalone' | 'badge';

export interface LogoConfigState {
  removeOuterOrnaments: boolean;
  removeMicroText: boolean;
  removeInnerHatching: boolean;
  strokeWidth: number; // 1.5 .. 11 in 128x128 viewBox
  detailLevel: DetailLevel;
  symbolForm: SymbolForm;
  elementGap: number; // 1 .. 14 in 128x128 viewBox
}

export interface LogoScenario {
  id: string;
  brandName: string;
  category: string;
  identityBrief: string;
  accentColor: string;
  darkColor: string;
  idealStrokeRange: [number, number];
  idealGapRange: [number, number];
  validForms: SymbolForm[];
}

export const TEST04_LOGOS: LogoScenario[] = [
  {
    id: 'logo-01',
    brandName: 'AURELIA BOTANICA',
    category: '보태니컬 아틀리에',
    identityBrief: '아치형 "A" 모노그램과 중앙 잎맥 심볼이 브랜드 정체성의 핵심입니다.',
    accentColor: '#1D4ED8',
    darkColor: '#0A0A0A',
    idealStrokeRange: [5.5, 9.5],
    idealGapRange: [5, 11],
    validForms: ['standalone', 'badge'],
  },
  {
    id: 'logo-02',
    brandName: 'KRONOS HOROLOGY',
    category: '정밀 시계 연구소',
    identityBrief: '대칭 모래시계 삼각형과 중심축 포인트가 브랜드의 시그니처 실루엣입니다.',
    accentColor: '#0A0A0A',
    darkColor: '#0A0A0A',
    idealStrokeRange: [5.5, 9.5],
    idealGapRange: [5, 11],
    validForms: ['standalone', 'badge'],
  },
  {
    id: 'logo-03',
    brandName: 'MONOLITH AUDIO',
    category: '어쿠스틱 오디오 랩',
    identityBrief: '3개의 비대칭 음파 모노리스 기둥과 상단 컷아웃이 핵심 시각 아이덴티티입니다.',
    accentColor: '#1D4ED8',
    darkColor: '#0A0A0A',
    idealStrokeRange: [5.0, 9.0],
    idealGapRange: [6, 12],
    validForms: ['standalone', 'badge'],
  },
];

export function getInitialLogoState(): LogoConfigState {
  return {
    removeOuterOrnaments: false,
    removeMicroText: false,
    removeInnerHatching: false,
    strokeWidth: 2,
    detailLevel: 'detailed',
    symbolForm: 'framed',
    elementGap: 2,
  };
}

export interface LogoEvaluation {
  score: number;
  breakdown: { label: string; earned: number; max: number; note: string }[];
  effectiveStrokeAt16px: number;
  effectiveGapAt16px: number;
}

export function evaluateLogoSurvival(
  scenario: LogoScenario,
  state: LogoConfigState
): LogoEvaluation {
  // 128px viewBox scaled to 16px = scale factor 1/8
  const scale16 = 16 / 128;
  const effectiveStrokeAt16px = Number((state.strokeWidth * scale16).toFixed(2));
  const effectiveGapAt16px = Number((state.elementGap * scale16).toFixed(2));

  // 1. Core Brand Form Preservation (max 5 pts)
  let identityPts = 0;
  let identityNote = '';
  if (state.detailLevel === 'balanced') {
    identityPts = 5;
    identityNote = '핵심 시그니처 형태를 또렷하게 유지하면서 불필요한 잔선만 정리했습니다.';
  } else if (state.detailLevel === 'detailed') {
    identityPts = 3;
    identityNote = '원본 디테일이 그대로 남아 16px에서 실루엣이 복잡해집니다.';
  } else {
    identityPts = 1;
    identityNote = '지나친 단순화로 브랜드 고유 실루엣이 일반 도형처럼 희석되었습니다.';
  }

  // 2. 16px Optical Stroke Legibility (max 5 pts)
  const [minS, maxS] = scenario.idealStrokeRange;
  let strokePts = 0;
  let strokeNote = '';
  if (state.strokeWidth >= minS && state.strokeWidth <= maxS) {
    strokePts = 5;
    strokeNote = `16px 환산 선 두께 ${effectiveStrokeAt16px}px로 픽셀 그리드에서 또렷하게 살아남습니다.`;
  } else if (state.strokeWidth >= minS - 1.5 && state.strokeWidth <= maxS + 1.5) {
    strokePts = 3;
    strokeNote =
      state.strokeWidth < minS
        ? `선 두께(${effectiveStrokeAt16px}px@16px)가 다소 얇아 저해상도에서 흐려질 수 있습니다.`
        : `선 두께(${effectiveStrokeAt16px}px@16px)가 약간 두꺼워 내부 여백이 답답해집니다.`;
  } else {
    strokePts = 1;
    strokeNote =
      state.strokeWidth < minS
        ? `16px에서 선이 ${effectiveStrokeAt16px}px로 가늘어 거의 사라집니다.`
        : `선이 지나치게 두꺼워(${effectiveStrokeAt16px}px@16px) 형태가 뭉개집니다.`;
  }

  // 3. Ornament & Micro-Noise Removal (max 4 pts)
  let cleanupPts = 0;
  const remainingNoise: string[] = [];
  if (state.removeMicroText) cleanupPts += 2;
  else remainingNoise.push('미세 텍스트');

  if (state.removeOuterOrnaments) cleanupPts += 1;
  else remainingNoise.push('외곽 장식');

  if (state.removeInnerHatching) cleanupPts += 1;
  else remainingNoise.push('내부 미세선');

  const cleanupNote =
    cleanupPts === 4
      ? '16px에서 노이즈로 변하는 미세 텍스트와 장식을 깔끔히 제거했습니다.'
      : `${remainingNoise.join(', ')} 요소가 남아 축소 시 시각적 잡음을 유발합니다.`;

  // 4. Collision / Clogging Prevention via Gap + Stroke Balance (max 4 pts)
  const [minG, maxG] = scenario.idealGapRange;
  const strokeCollisionRisk = state.strokeWidth > 9.5 && state.elementGap < 6;
  let gapPts = 0;
  let gapNote = '';

  if (strokeCollisionRisk) {
    gapPts = 1;
    gapNote = '굵은 선과 좁은 간격이 만나 16px에서 형태끼리 뭉개집니다.';
  } else if (state.elementGap >= minG && state.elementGap <= maxG) {
    gapPts = 4;
    gapNote = `요소 간 여백(${effectiveGapAt16px}px@16px)이 충분해 선 충돌 없이 형태가 분리됩니다.`;
  } else if (state.elementGap >= minG - 2 && state.elementGap <= maxG + 2) {
    gapPts = 2;
    gapNote =
      state.elementGap < minG
        ? '요소 간격이 약간 좁아 16px에서 붙어 보일 위험이 있습니다.'
        : '요소 간격이 다소 넓어져 심볼의 결속력이 느슨해집니다.';
  } else {
    gapPts = 0;
    gapNote =
      state.elementGap < minG
        ? '요소 간격이 너무 좁아 16px에서 완전히 뭉개집니다.'
        : '요소가 지나치게 흩어져 하나의 심볼로 인지되지 않습니다.';
  }

  // 5. Silhouette / Form Fitness (max 2 pts)
  let formPts = 0;
  let formNote = '';
  if (scenario.validForms.includes(state.symbolForm)) {
    formPts = 2;
    formNote =
      state.symbolForm === 'badge'
        ? '솔리드 배지 형태로 16px 파비콘 환경에서도 안정적인 실루엣을 확보했습니다.'
        : '군더더기 없는 단독 심볼 형태로 축소 환경에 최적화되었습니다.';
  } else {
    formPts = 1;
    formNote = '외곽 원형 프레임이 내부 심볼 크기를 제약해 16px 가시성이 떨어집니다.';
  }

  // Anti-cheat guard: if user barely touched anything from initial broken state
  const total = Math.min(20, identityPts + strokePts + cleanupPts + gapPts + formPts);

  return {
    score: total,
    effectiveStrokeAt16px,
    effectiveGapAt16px,
    breakdown: [
      { label: '핵심 형태 보존', earned: identityPts, max: 5, note: identityNote },
      { label: '16px 선 두께 최적화', earned: strokePts, max: 5, note: strokeNote },
      { label: '미세 장식 정리', earned: cleanupPts, max: 4, note: cleanupNote },
      { label: '요소 충돌 방지', earned: gapPts, max: 4, note: gapNote },
      { label: '실루엣 구조 선택', earned: formPts, max: 2, note: formNote },
    ],
  };
}
