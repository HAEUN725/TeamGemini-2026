import { GradeInfo, TestId, TestMeta, TestResultRecord } from '../types/game';
import { calculateDeltaEOk, oklchToRgb, OklchColor } from './colorMath';

export const TEST_CATALOG: TestMeta[] = [
  {
    index: 1,
    id: 'kerning',
    code: 'TEST 01',
    titleEn: 'KERNING',
    titleKo: '자간 조형 감각',
    question: '이 글자 사이, 뭔가 이상하지 않아?',
    summary: '사선과 수직 획이 만나는 개별 글자 쌍의 시각적 면적을 균등하게 조율합니다.',
  },
  {
    index: 2,
    id: 'alignment',
    code: 'TEST 02',
    titleEn: 'OPTICAL ALIGNMENT',
    titleKo: '시각적 중심 정렬',
    question: '정중앙인데 왜 중앙처럼 안 보이지?',
    summary: '바운딩 박스의 수학적 중심이 아닌 도형의 무게중심 기반 시각적 정중앙을 찾습니다.',
  },
  {
    index: 3,
    id: 'balance',
    code: 'TEST 03',
    titleEn: 'VISUAL BALANCE',
    titleKo: '시각적 무게와 균형',
    question: '이 포스터, 어딘가 불안정하지 않아?',
    summary: '면적, 명도 대비, 중심축 거리가 만드는 시각적 토크(Visual Torque)의 평형을 맞춥니다.',
  },
  {
    index: 4,
    id: 'color',
    code: 'TEST 04',
    titleEn: 'COLOR PERCEPTION',
    titleKo: '미세 색채 변별',
    question: '이 중에서 색이 다른 하나는?',
    summary: 'OKLCH 지각 색공간 기반으로 단계별 색차(ΔE)가 줄어드는 25개 타일 중 변이 타일을 찾습니다.',
  },
  {
    index: 5,
    id: 'hierarchy',
    code: 'TEST 05',
    titleEn: 'VISUAL HIERARCHY',
    titleKo: '시각적 위계 설계',
    question: '가장 먼저 눈에 들어오는 건 뭐야?',
    summary: '크기, 굵기, 명도 대비, 여백을 조절해 정보 우선순위가 명확히 읽히는 포스터를 구성합니다.',
  },
];

// ============================================================================
// TEST 01 — KERNING REFERENCE & SCORING
// ============================================================================

export interface KerningSpecimen {
  word: string;
  letters: string[];
  /**
   * Calibrated optical pair kerning offsets in em*100 units (i.e. px at 100px font size)
   * relative to zero CSS tracking in Plus Jakarta Sans 700 uppercase.
   * For example, W-A and A-T require negative optical kerning due to open diagonal space.
   */
  targetPairOffsets: number[];
  initialOffsetsTemplate: number[];
  typographicNote: string;
}

export const KERNING_SPECIMENS: KerningSpecimen[] = [
  {
    word: 'WATER',
    letters: ['W', 'A', 'T', 'E', 'R'],
    // Pairs: W-A, A-T, T-E, E-R (at 100px reference font size)
    targetPairOffsets: [-7.5, -7.0, -1.5, 1.0],
    initialOffsetsTemplate: [16, -21, 14, -9],
    typographicNote:
      'W–A와 A–T처럼 사선과 상단 가로획이 만나는 구간은 열린 여백이 커 보이므로 음수 커닝(-7px 내외)이 필요하며, 직선 기둥이 마주하는 E–R은 숨통을 틔워야 전체 리듬이 균일해집니다.',
  },
  {
    word: 'AVANT',
    letters: ['A', 'V', 'A', 'N', 'T'],
    // Pairs: A-V, V-A, A-N, N-T
    targetPairOffsets: [-8.5, -8.5, 0.5, -2.5],
    initialOffsetsTemplate: [15, -20, 14, 13],
    typographicNote:
      '역방향 사선이 맞물리는 A–V와 V–A는 동일한 시각적 밀도를 가져야 하며, 수직 기둥이 만나는 A–N 대비 상단이 열린 N–T를 미세하게 당겨야 균질한 회색조가 형성됩니다.',
  },
  {
    word: 'TYPO',
    letters: ['T', 'Y', 'P', 'O'],
    // Pairs: T-Y, Y-P, P-O
    targetPairOffsets: [-6.5, -4.5, -1.5],
    initialOffsetsTemplate: [18, -17, 13],
    typographicNote:
      '가로획 아래 공간이 비어 있는 T–Y와 Y–P는 기본 글리프 박스 간격대로 두면 구멍이 뚫린 듯 보입니다. 둥근 곡선 O 앞의 P–O 간격과 시각적 면적을 맞추는 것이 핵심입니다.',
  },
];

/**
 * Evaluates pair kerning offsets (in normalized 100px font units).
 * Tolerance: <= 1.8px mean absolute error awards full 20 points.
 * Max error cutoff: >= 17.5px awards 0 points.
 */
export function scoreKerningTest(
  userPairOffsets: number[],
  targetPairOffsets: number[]
): {
  score: number;
  meanErrorPx: number;
  pairErrorsPx: number[];
} {
  const pairErrorsPx = targetPairOffsets.map((target, idx) =>
    Math.abs((userPairOffsets[idx] ?? 0) - target)
  );
  const meanErrorPx =
    pairErrorsPx.reduce((acc, v) => acc + v, 0) / Math.max(1, pairErrorsPx.length);

  const PERFECT_TOLERANCE = 1.8;
  const MAX_ERROR = 17.5;

  let rawRatio = 1;
  if (meanErrorPx > PERFECT_TOLERANCE) {
    rawRatio = Math.max(
      0,
      1 - (meanErrorPx - PERFECT_TOLERANCE) / (MAX_ERROR - PERFECT_TOLERANCE)
    );
  }
  const score = Math.round(20 * rawRatio);
  return { score, meanErrorPx, pairErrorsPx };
}

// ============================================================================
// TEST 02 — OPTICAL ALIGNMENT REFERENCE & SCORING
// ============================================================================

/**
 * Reference container: 320 x 320 normalized coordinate space (-160..+160).
 * Shape: Right-pointing equilateral play polygon (bounding box 96 x 110).
 * Mathematical bounding-box center is (0, 0).
 * Pure geometric centroid of the triangle is (+16.0, 0) (+1/6 of width),
 * which slightly over-shifts optically because the sharp right vertex pulls the eye.
 * Calibrated Optical Center: (+9.5, -1.5) — +9.5px right compensation & -1.5px optical vertical lift.
 */
export const OPTICAL_ALIGNMENT_TARGET = {
  mathCenter: { x: 0, y: 0 },
  opticalCenter: { x: 9.5, y: -1.5 },
  frameSize: 320,
  perfectRadiusPx: 2.8,
  zeroScoreRadiusPx: 36,
};

export function scoreOpticalAlignment(userPos: { x: number; y: number }): {
  score: number;
  distanceFromOptical: number;
  distanceFromMath: number;
  dx: number;
  dy: number;
} {
  const { opticalCenter, mathCenter, perfectRadiusPx, zeroScoreRadiusPx } =
    OPTICAL_ALIGNMENT_TARGET;
  const dx = userPos.x - opticalCenter.x;
  const dy = userPos.y - opticalCenter.y;
  const distanceFromOptical = Math.hypot(dx, dy);
  const distanceFromMath = Math.hypot(userPos.x - mathCenter.x, userPos.y - mathCenter.y);

  let ratio = 1;
  if (distanceFromOptical > perfectRadiusPx) {
    ratio = Math.max(
      0,
      1 - (distanceFromOptical - perfectRadiusPx) / (zeroScoreRadiusPx - perfectRadiusPx)
    );
  }
  const score = Math.round(20 * ratio);
  return { score, distanceFromOptical, distanceFromMath, dx, dy };
}

// ============================================================================
// TEST 03 — VISUAL BALANCE (ARNHEIM APPROXIMATION MODEL)
// ============================================================================

export interface BalanceShape {
  id: string;
  label: string;
  kind: 'circle' | 'square' | 'bar' | 'typeblock';
  draggable: boolean;
  /** Normalized coordinates in [-1, 1] across poster width & height */
  x: number;
  y: number;
  /** Normalized collision/display radius in poster units */
  radius: number;
  widthNorm: number;
  heightNorm: number;
  color: string;
  /** Precomputed visual weight from area * luminance contrast * chromatic salience */
  visualWeight: number;
}

/**
 * Optical fulcrum sits slightly above geometric center at (0, -0.03)
 * because lower regions carry heavier gravitational pull in poster composition.
 */
export const BALANCE_OPTICAL_FULCRUM = { x: 0, y: -0.03 };

export function createInitialBalanceShapes(seed: number): BalanceShape[] {
  const jitter = ((seed % 7) - 3) * 0.015;
  return [
    {
      id: 'fixed-anchor-circle',
      label: '고정 원형 매스 A',
      kind: 'circle',
      draggable: false,
      x: -0.42,
      y: -0.35,
      radius: 0.21,
      widthNorm: 0.34,
      heightNorm: 0.34,
      color: '#171717',
      visualWeight: 1.05, // Large area + max dark contrast
    },
    {
      id: 'fixed-stone-bar',
      label: '고정 수평 바 B',
      kind: 'bar',
      draggable: false,
      x: -0.40,
      y: 0.42,
      radius: 0.16,
      widthNorm: 0.36,
      heightNorm: 0.11,
      color: '#9E9B90',
      visualWeight: 0.42, // Medium area + muted contrast
    },
    {
      id: 'fixed-type-index',
      label: '고정 타이포 블록 C',
      kind: 'typeblock',
      draggable: false,
      x: 0.45,
      y: -0.52,
      radius: 0.14,
      widthNorm: 0.32,
      heightNorm: 0.12,
      color: '#171717',
      visualWeight: 0.34,
    },
    {
      id: 'drag-cobalt-square',
      label: '이동 도형 01 (코발트 사각)',
      kind: 'square',
      draggable: true,
      x: -0.16 + jitter,
      y: -0.06 - jitter,
      radius: 0.17,
      widthNorm: 0.26,
      heightNorm: 0.26,
      color: '#345BFF',
      visualWeight: 0.86, // High chromatic salience + medium-large area
    },
    {
      id: 'drag-ink-disc',
      label: '이동 도형 02 (블랙 원)',
      kind: 'circle',
      draggable: true,
      x: -0.18 - jitter,
      y: 0.56,
      radius: 0.13,
      widthNorm: 0.20,
      heightNorm: 0.20,
      color: '#171717',
      visualWeight: 0.62,
    },
  ];
}

export function evaluateVisualBalance(shapes: BalanceShape[]): {
  score: number;
  centerOfGravity: { x: number; y: number };
  imbalanceDistance: number;
  overlapPenalty: number;
  edgePenalty: number;
} {
  let totalWeight = 0;
  let weightedX = 0;
  let weightedY = 0;

  for (const s of shapes) {
    totalWeight += s.visualWeight;
    weightedX += s.visualWeight * s.x;
    weightedY += s.visualWeight * s.y;
  }

  const cogX = weightedX / totalWeight;
  const cogY = weightedY / totalWeight;

  // Distance of Center of Visual Gravity from the Optical Fulcrum
  const imbalanceDistance = Math.hypot(
    cogX - BALANCE_OPTICAL_FULCRUM.x,
    cogY - BALANCE_OPTICAL_FULCRUM.y
  );

  // Check collisions/crowding between shapes so overlapping everything on top of one spot isn't rewarded
  let overlapPenalty = 0;
  for (let i = 0; i < shapes.length; i++) {
    for (let j = i + 1; j < shapes.length; j++) {
      const a = shapes[i];
      const b = shapes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const minSafeDist = (a.radius + b.radius) * 1.08;
      if (dist < minSafeDist) {
        overlapPenalty += (minSafeDist - dist) * 0.65;
      }
    }
  }

  // Subtle margin discipline penalty if draggable shapes slam flush against poster borders (> 0.84)
  let edgePenalty = 0;
  for (const s of shapes) {
    if (!s.draggable) continue;
    const maxCoord = Math.max(Math.abs(s.x), Math.abs(s.y));
    if (maxCoord > 0.84) {
      edgePenalty += (maxCoord - 0.84) * 0.8;
    }
  }

  const totalError = imbalanceDistance + overlapPenalty + edgePenalty;

  // Multiple valid spatial arrangements satisfy totalError <= 0.042 for 20/20!
  const PERFECT_THRESHOLD = 0.042;
  const ZERO_THRESHOLD = 0.34;

  let ratio = 1;
  if (totalError > PERFECT_THRESHOLD) {
    ratio = Math.max(
      0,
      1 - (totalError - PERFECT_THRESHOLD) / (ZERO_THRESHOLD - PERFECT_THRESHOLD)
    );
  }

  return {
    score: Math.round(20 * ratio),
    centerOfGravity: { x: cogX, y: cogY },
    imbalanceDistance,
    overlapPenalty,
    edgePenalty,
  };
}

// ============================================================================
// TEST 04 — COLOR PERCEPTION (OKLCH ΔE ESCALATION)
// ============================================================================

export interface ColorRoundSpec {
  round: number; // 1, 2, 3
  points: number; // 5, 7, 8 -> sum = 20
  difficultyLabel: string;
  paletteName: string;
  baseOklch: OklchColor;
  variantOklch: OklchColor;
  baseHex: string;
  variantHex: string;
  deltaEOk: number;
  targetIndex: number; // 0..24 randomized each session
}

export function generateColorRounds(seed: number): ColorRoundSpec[] {
  const rawSpecs: Array<{
    round: number;
    points: number;
    difficultyLabel: string;
    paletteName: string;
    baseOklch: OklchColor;
    variantOklch: OklchColor;
  }> = [
    {
      round: 1,
      points: 5,
      difficultyLabel: 'ROUND 01 · 기초 명도·색상 변별',
      paletteName: 'Terracotta Ochre',
      baseOklch: { l: 0.63, c: 0.135, h: 40 },
      variantOklch: { l: 0.662, c: 0.138, h: 46.5 },
    },
    {
      round: 2,
      points: 7,
      difficultyLabel: 'ROUND 02 · 중급 미세 채도·색상 변별',
      paletteName: 'Architectural Cobalt',
      baseOklch: { l: 0.53, c: 0.155, h: 262 },
      variantOklch: { l: 0.548, c: 0.148, h: 256.8 },
    },
    {
      round: 3,
      points: 8,
      difficultyLabel: 'ROUND 03 · 고난도 저채도 뉴트럴 변별',
      paletteName: 'Celadon Mineral Gray',
      baseOklch: { l: 0.725, c: 0.058, h: 154 },
      variantOklch: { l: 0.736, c: 0.063, h: 161.5 },
    },
  ];

  return rawSpecs.map((spec, idx) => {
    const baseRgb = oklchToRgb(spec.baseOklch);
    const variantRgb = oklchToRgb(spec.variantOklch);
    const deltaEOk = calculateDeltaEOk(spec.baseOklch, spec.variantOklch);

    // Deterministic-yet-fresh random tile index [0..24] derived from sessionSeed + Math.random fallback
    const mixed = Math.abs(Math.sin(seed * 97.13 + (idx + 1) * 31.7) * 10000);
    const targetIndex = Math.floor((mixed - Math.floor(mixed)) * 25);

    return {
      ...spec,
      baseHex: baseRgb.hex,
      variantHex: variantRgb.hex,
      deltaEOk,
      targetIndex,
    };
  });
}

// ============================================================================
// TEST 05 — VISUAL HIERARCHY MULTI-SOLUTION RUBRIC
// ============================================================================

export type PosterElementKey = 'title' | 'date' | 'venue' | 'description' | 'cta';

export interface PosterElementStyle {
  fontSize: number; // px: 11..48
  fontWeight: number; // 300 | 400 | 500 | 600 | 700 | 800
  contrast: number; // 30..100 (% ink darkness, or 100 with accent)
  marginTop: number; // px: 4..44
  useAccent?: boolean;
}

export type PosterHierarchyState = Record<PosterElementKey, PosterElementStyle>;

/**
 * Intentionally flat, monotonous starting state where hierarchy is ambiguous:
 * Title, date, venue, body, and button all share nearly identical size, weight, and muted tone.
 */
export const INITIAL_HIERARCHY_STATE: PosterHierarchyState = {
  title: {
    fontSize: 18,
    fontWeight: 500,
    contrast: 55,
    marginTop: 8,
    useAccent: false,
  },
  date: {
    fontSize: 17,
    fontWeight: 500,
    contrast: 55,
    marginTop: 10,
    useAccent: false,
  },
  venue: {
    fontSize: 17,
    fontWeight: 500,
    contrast: 55,
    marginTop: 10,
    useAccent: false,
  },
  description: {
    fontSize: 18,
    fontWeight: 600,
    contrast: 65,
    marginTop: 10,
    useAccent: false,
  },
  cta: {
    fontSize: 17,
    fontWeight: 500,
    contrast: 50,
    marginTop: 10,
    useAccent: false,
  },
};

/**
 * Computes perceptual salience index for a typographic element on the poster.
 * Recognizes multiple design strategies (size dominance, weight/contrast dominance, cobalt accent).
 */
export function computeElementSalience(
  key: PosterElementKey,
  style: PosterElementStyle
): number {
  const sizeFactor = Math.pow(style.fontSize / 14, 1.35) * 28;
  const weightFactor = ((style.fontWeight - 300) / 500) * 18;
  const contrastFactor = ((style.contrast - 25) / 75) * 20;
  const accentBonus = style.useAccent ? 9 : 0;
  const buttonBoxBonus = key === 'cta' ? 8 : 0;
  return sizeFactor + weightFactor + contrastFactor + accentBonus + buttonBoxBonus;
}

/**
 * Evaluates visual hierarchy against the brief:
 * Priority: 1. 전시 제목 (title) -> 2. 핵심 날짜 (date) -> 3. 장소 (venue) -> 4. 세부 설명 (description)
 * + 명확하되 제목을 압도하지 않는 하단 액션 버튼 (cta).
 * Multiple distinct Swiss editorial layouts can achieve 19~20/20.
 */
export function evaluateVisualHierarchy(state: PosterHierarchyState): {
  score: number;
  criteriaScores: {
    ordering: number; // max 7
    scaleContrast: number; // max 5
    tonalClarity: number; // max 4
    spatialRhythm: number; // max 4
  };
  notes: string[];
} {
  const sTitle = computeElementSalience('title', state.title);
  const sDate = computeElementSalience('date', state.date);
  const sVenue = computeElementSalience('venue', state.venue);
  const sDesc = computeElementSalience('description', state.description);
  const sCta = computeElementSalience('cta', state.cta);

  const notes: string[] = [];

  // 1. Priority Salience Ordering (max 7 pts)
  let ordering = 0;
  if (sTitle > sDate + 6) {
    ordering += 2.5;
  } else if (sTitle > sDate) {
    ordering += 1.5;
  } else {
    notes.push('전시 제목이 핵심 날짜보다 먼저 시선을 끌도록 크기나 굵기 격차를 넓혀보세요.');
  }

  if (sDate > sVenue + 2) {
    ordering += 2;
  } else if (sDate >= sVenue - 1.5) {
    ordering += 1;
  } else {
    notes.push('핵심 날짜(2순위)가 장소 정보(3순위)보다 돋보여야 합니다.');
  }

  if (sVenue > sDesc + 2) {
    ordering += 1.5;
  } else if (sVenue >= sDesc) {
    ordering += 0.8;
  } else {
    notes.push('세부 설명 본문이 상위 정보(장소·날짜)보다 무겁게 읽히고 있습니다.');
  }

  if (sTitle > sCta + 8 && state.cta.fontSize <= 18) {
    ordering += 1;
  } else {
    notes.push('하단 버튼은 명확한 클릭 유도를 주되 전시 제목의 주목도를 넘지 않는 크기가 이상적입니다.');
  }

  // 2. Typographic Scale Ratio & Readability Bounds (max 5 pts)
  let scaleContrast = 0;
  const titleToBodyRatio = state.title.fontSize / Math.max(10, state.description.fontSize);
  if (titleToBodyRatio >= 2.1 && titleToBodyRatio <= 4.2) {
    scaleContrast += 3.5;
  } else if (titleToBodyRatio >= 1.65) {
    scaleContrast += 2.2;
  } else {
    notes.push('제목과 세부 설명 사이의 글자 크기 대비(Scale Ratio)가 좁아 화면이 평면적으로 보입니다.');
  }

  if (state.description.fontSize >= 12 && state.description.fontSize <= 16) {
    scaleContrast += 1.5;
  } else if (state.description.fontSize <= 18) {
    scaleContrast += 0.7;
  } else {
    notes.push('세부 설명 본문 크기는 12~16px 범위에서 가장 단정한 에디토리얼 가독성을 갖습니다.');
  }

  // 3. Tonal & Weight Differentiation (max 4 pts)
  let tonalClarity = 0;
  const weightSpread =
    Math.max(
      state.title.fontWeight,
      state.date.fontWeight,
      state.venue.fontWeight,
      state.description.fontWeight
    ) -
    Math.min(
      state.title.fontWeight,
      state.date.fontWeight,
      state.venue.fontWeight,
      state.description.fontWeight
    );

  const contrastSpread =
    Math.max(
      state.title.contrast,
      state.date.contrast,
      state.venue.contrast,
      state.description.contrast
    ) -
    Math.min(
      state.title.contrast,
      state.date.contrast,
      state.venue.contrast,
      state.description.contrast
    );

  if (weightSpread >= 200 || contrastSpread >= 25 || state.date.useAccent || state.cta.useAccent) {
    tonalClarity += 2.5;
  } else if (weightSpread >= 100 || contrastSpread >= 15) {
    tonalClarity += 1.5;
  }

  if (state.title.contrast >= 85 && state.description.contrast >= 50) {
    tonalClarity += 1.5;
  } else if (state.title.contrast >= 70) {
    tonalClarity += 0.8;
  } else {
    notes.push('주 제목의 명도 대비를 높여 포스터의 첫인상을 또렷하게 고정해 보세요.');
  }

  // 4. Spatial Grouping / Gestalt Proximity (max 4 pts)
  let spatialRhythm = 0;
  const totalMargin =
    state.date.marginTop + state.venue.marginTop + state.description.marginTop + state.cta.marginTop;

  // Good grouping: tighter link between date & venue OR distinct breathing space before description & CTA
  if (state.description.marginTop >= 14 && state.cta.marginTop >= 18) {
    spatialRhythm += 2.5;
  } else if (state.description.marginTop >= 10 || state.cta.marginTop >= 14) {
    spatialRhythm += 1.5;
  } else {
    notes.push('정보 덩어리(헤더 그룹 / 본문 / 액션 버튼) 사이에 여백 차이를 주면 그루핑이 훨씬 선명해집니다.');
  }

  if (totalMargin >= 48 && totalMargin <= 135) {
    spatialRhythm += 1.5;
  } else if (totalMargin >= 36 && totalMargin <= 155) {
    spatialRhythm += 0.8;
  }

  const rawTotal = ordering + scaleContrast + tonalClarity + spatialRhythm;
  const score = Math.max(0, Math.min(20, Math.round(rawTotal)));

  if (notes.length === 0) {
    notes.push('제목 → 핵심 날짜 → 장소 → 본문으로 이어지는 시선 흐름과 여백 그루핑이 매우 명쾌합니다.');
  }

  return {
    score,
    criteriaScores: {
      ordering: Math.round(ordering * 10) / 10,
      scaleContrast: Math.round(scaleContrast * 10) / 10,
      tonalClarity: Math.round(tonalClarity * 10) / 10,
      spatialRhythm: Math.round(spatialRhythm * 10) / 10,
    },
    notes,
  };
}

// ============================================================================
// FINAL GRADE & DIAGNOSTICS
// ============================================================================

export function getGradeForScore(totalScore: number): GradeInfo {
  if (totalScore >= 95) {
    return {
      tier: 'S',
      title: '픽셀 장인',
      quote: '1px 차이도 그냥 못 넘어가는 사람.',
      detail:
        '자간의 미세한 공기층부터 비대칭 무게중심, 미세 색차까지 놀라울 정도로 정교한 시각적 기준점을 갖고 있습니다.',
    };
  }
  if (totalScore >= 85) {
    return {
      tier: 'A',
      title: '디테일 감별사',
      quote: '남들은 모르는 어색함을 혼자 발견함.',
      detail:
        '화면 속 미묘한 불균형과 위계 오류를 즉각 포착하는 훈련된 눈을 지녔습니다. 실무 디자이너 수준의 조형 감각입니다.',
    };
  }
  if (totalScore >= 70) {
    return {
      tier: 'B',
      title: '감각 있는 디자이너',
      quote: '감각은 충분해. 이제 디테일을 잡을 차례.',
      detail:
        '전반적인 비례와 색채, 위계 흐름을 안정적으로 파악합니다. 1~2px 단위의 광학적 보정만 더하면 한 단계 도약합니다.',
    };
  }
  if (totalScore >= 50) {
    return {
      tier: 'C',
      title: '성장형 디자이너',
      quote: '좋은 눈은 연습으로 더 좋아질 수 있어.',
      detail:
        '기본적인 구성 원리를 이해하고 있으며, 의식적으로 여백과 정렬을 관찰할수록 빠르게 정확도가 올라갈 단계입니다.',
    };
  }
  return {
    tier: 'D',
    title: '감각 탐험가',
    quote: '디자인은 지금부터 시작이다.',
    detail:
      '수학적 수치와 인간의 시각적 착시 사이의 재미있는 차이를 이제 막 발견했습니다. 다시 도전하며 눈의 영점을 맞춰보세요.',
  };
}

export function analyzeStrengthsAndGrowth(
  results: Partial<Record<TestId, TestResultRecord>>
): {
  strongest: { meta: TestMeta; score: number; comment: string };
  weakest: { meta: TestMeta; score: number; tip: string };
} {
  const entries = TEST_CATALOG.map((meta) => ({
    meta,
    score: results[meta.id]?.score ?? 0,
  }));

  const sortedDesc = [...entries].sort((a, b) => b.score - a.score);
  const strongestEntry = sortedDesc[0];
  const weakestEntry = sortedDesc[sortedDesc.length - 1];

  const strengthComments: Record<TestId, string> = {
    kerning: '글자 획 사이의 열린 여백을 균일한 밀도로 조율하는 타이포그래피 감각이 탁월합니다.',
    alignment: '기하학적 수치에 속지 않고 도형의 실제 시각적 무게중심을 짚어내는 눈이 정확합니다.',
    balance: '화면 전체의 면적과 명도 대비가 만드는 긴장감을 안정적인 구도로 제어하는 능력이 뛰어납니다.',
    color: '미세한 명도·채도·색상각(OKLCH)의 변이를 놓치지 않는 예리한 색채 지각력을 보유하고 있습니다.',
    hierarchy: '정보의 경중에 따라 크기·굵기·여백의 리듬을 설계하는 편집 디자인 감각이 돋보입니다.',
  };

  const growthTips: Record<TestId, string> = {
    kerning:
      '글자를 낱개로 보지 않고 눈을 살짝 가늘게 떠서 단어 전체의 흑백 밀도(Gray Value)가 고른지 관찰해 보세요.',
    alignment:
      '삼각형이나 비대칭 아이콘은 바운딩 박스 정중앙보다 면적이 넓은 쪽 반대편으로 8~10% 보정하면 훨씬 안정적으로 보입니다.',
    balance:
      '크고 어두운 요소가 한쪽에 쏠려 있다면 반대편 먼 거리에 채도가 높거나 단정한 대비 요소를 두어 지렛대 균형을 맞춰보세요.',
    color:
      '인접한 타일 하나만 응시하기보다 시야를 넓혀 5×5 그리드 전체의 면에서 튀어나오는 온도 차이를 포착해 보세요.',
    hierarchy:
      '모든 요소를 강조하면 아무것도 강조되지 않습니다. 1순위 제목의 스케일을 과감히 키우고 본문과의 여백 단절을 분명히 해보세요.',
  };

  return {
    strongest: {
      meta: strongestEntry.meta,
      score: strongestEntry.score,
      comment: strengthComments[strongestEntry.meta.id],
    },
    weakest: {
      meta: weakestEntry.meta,
      score: weakestEntry.score,
      tip: growthTips[weakestEntry.meta.id],
    },
  };
}
