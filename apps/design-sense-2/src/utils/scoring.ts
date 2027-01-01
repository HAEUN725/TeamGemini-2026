import {
  GradeInfo,
  GridParams,
  TypoPosterState,
  VisualElementSpec,
} from '../types/game';
import { ciede2000, clamp, oklabDistance } from './colorMath';

// ============================================================================
// TEST 01 — COLOR MEMORY SCORING (0..20)
// Primary perceptual metric: CIEDE2000 (ΔE00) with OKLab readout
// ΔE00 <= 1.5 -> 20 pts (near JND threshold)
// Smooth exponential decay calibrated for hardcore fairness
// ============================================================================
export interface ColorScoreResult {
  score: number;
  deltaE00: number;
  deltaOklab: number;
  verdict: string;
}

export function scoreColorMemory(
  targetHex: string,
  userHex: string
): ColorScoreResult {
  const deltaE00 = ciede2000(targetHex, userHex);
  const deltaOklab = oklabDistance(targetHex, userHex);

  let rawScore = 20;
  if (deltaE00 > 1.5) {
    rawScore = 20 * Math.exp(-Math.pow((deltaE00 - 1.5) / 14.5, 1.35));
  }
  const score = clamp(Math.round(rawScore), 0, 20);

  let verdict = '재현 편차가 큽니다';
  if (deltaE00 <= 2.2) verdict = '거의 구별 불가능한 정밀 재현';
  else if (deltaE00 <= 5.5) verdict = '미세한 명도·채도 차이만 존재';
  else if (deltaE00 <= 11) verdict = '계열은 근접하나 톤 보정 필요';
  else if (deltaE00 <= 18) verdict = '색상 또는 채도 오차 발생';

  return {
    score,
    deltaE00: Number(deltaE00.toFixed(2)),
    deltaOklab: Number(deltaOklab.toFixed(4)),
    verdict,
  };
}

// ============================================================================
// TEST 02 — FONT DETECTIVE SCORING (0..20)
// Untimed solving: accurate identification earns full 20 pts
// ============================================================================
export interface FontScoreResult {
  score: number;
  isCorrect: boolean;
  accuracyPoints: number;
  speedBonus: number;
}

export function scoreFontDetective(isCorrect: boolean): FontScoreResult {
  if (!isCorrect) {
    return { score: 0, isCorrect: false, accuracyPoints: 0, speedBonus: 0 };
  }
  return {
    score: 20,
    isCorrect: true,
    accuracyPoints: 20,
    speedBonus: 0,
  };
}

// ============================================================================
// TEST 03 — GRID DETECTIVE SCORING (0..20)
// Independent scoring: Columns (7) + Margin (4.5) + Gutter (4) + Baseline (4.5)
// ============================================================================
export interface GridScoreResult {
  score: number;
  columnScore: number;
  marginScore: number;
  gutterScore: number;
  baselineScore: number;
}

export function scoreGridDetective(
  target: GridParams,
  user: GridParams
): GridScoreResult {
  const colDiff = Math.abs(target.columns - user.columns);
  const columnScore =
    colDiff === 0 ? 7 : colDiff === 1 ? 3.5 : colDiff === 2 ? 1 : 0;

  const marginDiff = Math.abs(target.marginPct - user.marginPct);
  const marginScore = 4.5 * clamp(1 - marginDiff / 6.5, 0, 1);

  const gutterDiff = Math.abs(target.gutterPct - user.gutterPct);
  const gutterScore = 4 * clamp(1 - gutterDiff / 3.5, 0, 1);

  const baselineDiff = Math.abs(target.baselinePct - user.baselinePct);
  const baselineScore = 4.5 * clamp(1 - baselineDiff / 18, 0, 1);

  const total = columnScore + marginScore + gutterScore + baselineScore;
  return {
    score: clamp(Math.round(total), 0, 20),
    columnScore: Number(columnScore.toFixed(1)),
    marginScore: Number(marginScore.toFixed(1)),
    gutterScore: Number(gutterScore.toFixed(1)),
    baselineScore: Number(baselineScore.toFixed(1)),
  };
}

// ============================================================================
// TEST 04 — TYPOGRAPHY RESTORATION SCORING (0..20)
// Separates Visual Hierarchy (6 pts) from Original Parameter Accuracy (14 pts)
// ============================================================================
export interface TypographyScoreResult {
  score: number;
  hierarchyScore: number; // 0..6
  accuracyScore: number;  // 0..14
  sizeAccuracyPct: number;
  weightAccuracyPct: number;
  lineHeightAccuracyPct: number;
  hierarchyValid: boolean;
}

export function scoreTypographyRestoration(
  target: TypoPosterState,
  user: TypoPosterState
): TypographyScoreResult {
  // 1. Visual Hierarchy Evaluation (max 6 pts)
  const sizeOrderStrict =
    user.headline.fontSize > user.subhead.fontSize &&
    user.subhead.fontSize > user.body.fontSize;
  const sizeRatioHealthy =
    user.headline.fontSize >= user.body.fontSize * 1.45 &&
    user.subhead.fontSize >= user.body.fontSize * 1.1;

  let hierarchySizePts = 0;
  if (sizeOrderStrict && sizeRatioHealthy) hierarchySizePts = 3.5;
  else if (sizeOrderStrict) hierarchySizePts = 2.5;
  else if (user.headline.fontSize > user.body.fontSize) hierarchySizePts = 1.2;

  const weightOrderValid =
    user.headline.fontWeight >= user.subhead.fontWeight &&
    user.subhead.fontWeight >= user.body.fontWeight;
  const weightContrast = user.headline.fontWeight > user.body.fontWeight;

  let hierarchyWeightPts = 0;
  if (weightOrderValid && weightContrast) hierarchyWeightPts = 2.5;
  else if (weightContrast) hierarchyWeightPts = 1.0;

  const hierarchyScore = clamp(hierarchySizePts + hierarchyWeightPts, 0, 6);

  // 2. Original Parameter Restoration Accuracy (max 14 pts)
  // Weighted across Headline (0.45), Subhead (0.30), Body (0.25)
  const blocks: Array<{ key: keyof TypoPosterState; weight: number; sizeTol: number }> = [
    { key: 'headline', weight: 0.45, sizeTol: 15 },
    { key: 'subhead', weight: 0.30, sizeTol: 8 },
    { key: 'body', weight: 0.25, sizeTol: 5 },
  ];

  let sizeAcc = 0;
  let weightAcc = 0;
  let lhAcc = 0;

  for (const b of blocks) {
    const t = target[b.key];
    const u = user[b.key];

    const sErr = Math.abs(t.fontSize - u.fontSize);
    sizeAcc += b.weight * Math.pow(clamp(1 - sErr / b.sizeTol, 0, 1), 1.3);

    const wErr = Math.abs(t.fontWeight - u.fontWeight);
    weightAcc += b.weight * Math.pow(clamp(1 - wErr / 250, 0, 1), 1.3);

    const lErr = Math.abs(t.lineHeight - u.lineHeight);
    lhAcc += b.weight * Math.pow(clamp(1 - lErr / 0.35, 0, 1), 1.3);
  }

  // Weights: Size (6.5) + Weight (3.5) + LineHeight (4.0) = 14.0
  const accuracyScore = sizeAcc * 6.5 + weightAcc * 3.5 + lhAcc * 4.0;
  const total = hierarchyScore + accuracyScore;

  return {
    score: clamp(Math.round(total), 0, 20),
    hierarchyScore: Number(hierarchyScore.toFixed(1)),
    accuracyScore: Number(accuracyScore.toFixed(1)),
    sizeAccuracyPct: Math.round(sizeAcc * 100),
    weightAccuracyPct: Math.round(weightAcc * 100),
    lineHeightAccuracyPct: Math.round(lhAcc * 100),
    hierarchyValid: sizeOrderStrict && weightOrderValid && weightContrast,
  };
}

// ============================================================================
// TEST 05 — VISUAL MEMORY SCORING (0..20)
// Normalized coordinate space [0..1], completely viewport-invariant
// Position accuracy (12 pts) + Size accuracy (8 pts)
// ============================================================================
export interface VisualMemoryScoreResult {
  score: number;
  positionScore: number; // 0..12
  sizeScore: number;     // 0..8
  avgPositionErrorPct: number;
  avgSizeErrorPct: number;
}

export function scoreVisualMemory(
  targetElements: VisualElementSpec[],
  userElements: VisualElementSpec[]
): VisualMemoryScoreResult {
  const userMap = new Map(userElements.map((el) => [el.id, el]));
  let totalPosErr = 0;
  let totalSizeErr = 0;
  const count = Math.max(1, targetElements.length);

  for (const t of targetElements) {
    const u = userMap.get(t.id);
    if (!u) {
      totalPosErr += 0.5;
      totalSizeErr += 0.3;
      continue;
    }
    const posErr = Math.hypot(u.x - t.x, u.y - t.y);
    const sizeErr = (Math.abs(u.w - t.w) + Math.abs(u.h - t.h)) / 2;
    totalPosErr += posErr;
    totalSizeErr += sizeErr;
  }

  const avgPosErr = totalPosErr / count;
  const avgSizeErr = totalSizeErr / count;

  // Tolerance: <= 0.018 is near-perfect; >= 0.32 is 0
  const posRatio =
    avgPosErr <= 0.018 ? 1 : clamp(1 - (avgPosErr - 0.018) / 0.28, 0, 1);
  const positionScore = 12 * Math.pow(posRatio, 1.15);

  // Tolerance: <= 0.012 is near-perfect; >= 0.18 is 0
  const sizeRatio =
    avgSizeErr <= 0.012 ? 1 : clamp(1 - (avgSizeErr - 0.012) / 0.16, 0, 1);
  const sizeScore = 8 * Math.pow(sizeRatio, 1.15);

  const total = positionScore + sizeScore;
  return {
    score: clamp(Math.round(total), 0, 20),
    positionScore: Number(positionScore.toFixed(1)),
    sizeScore: Number(sizeScore.toFixed(1)),
    avgPositionErrorPct: Number((avgPosErr * 100).toFixed(1)),
    avgSizeErrorPct: Number((avgSizeErr * 100).toFixed(1)),
  };
}

// ============================================================================
// GRADE SYSTEM & LOCAL STORAGE PERSISTENCE
// ============================================================================
export function getGradeForScore(totalScore: number): GradeInfo {
  const s = clamp(Math.round(totalScore), 0, 100);
  if (s === 100) {
    return {
      title: '인간 그리드 시스템',
      minScore: 100,
      maxScore: 100,
      comment: '자 없이도 1px 오차를 용납하지 않는 절대 감각.',
    };
  }
  if (s >= 90) {
    return {
      title: '픽셀 단위 집착광',
      minScore: 90,
      maxScore: 99,
      comment: '어디 가서 전공자라고 당당하게 말해도 됩니다.',
    };
  }
  if (s >= 80) {
    return {
      title: '교수님도 인정할 눈',
      minScore: 80,
      maxScore: 89,
      comment: '크리틱 시간에도 살아남을 탄탄한 기본기와 눈썰미.',
    };
  }
  if (s >= 70) {
    return {
      title: '감각 있는 디자이너',
      minScore: 70,
      maxScore: 79,
      comment: '구조와 색감을 읽는 감각이 평균 이상입니다.',
    };
  }
  if (s >= 60) {
    return {
      title: '아직 성장 중',
      minScore: 60,
      maxScore: 69,
      comment: '감은 잡히지만 디테일 정밀도가 조금 아쉽습니다.',
    };
  }
  if (s >= 40) {
    return {
      title: '눈은 좋은데 손이 안 따라옴',
      minScore: 40,
      maxScore: 59,
      comment: '머리로는 아는데 재현할 때 흔들리는 단계입니다.',
    };
  }
  return {
    title: '디자인 프로그램부터 다시 켜자',
    minScore: 0,
    maxScore: 39,
    comment: '오늘부터 그리드와 스와치 패널을 더 자주 열어보세요.',
  };
}

const BEST_SCORE_KEY = 'dst2_hardcore_best_score';
const PLAY_COUNT_KEY = 'dst2_hardcore_play_count';

export function getBestScore(): number | null {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    if (raw === null) return null;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) ? clamp(parsed, 0, 100) : null;
  } catch {
    return null;
  }
}

export function saveBestScore(score: number): { bestScore: number; isNewBest: boolean } {
  const clamped = clamp(Math.round(score), 0, 100);
  try {
    const prev = getBestScore();
    const prevCount = parseInt(window.localStorage.getItem(PLAY_COUNT_KEY) || '0', 10) || 0;
    window.localStorage.setItem(PLAY_COUNT_KEY, String(prevCount + 1));
    if (prev === null || clamped > prev) {
      window.localStorage.setItem(BEST_SCORE_KEY, String(clamped));
      return { bestScore: clamped, isNewBest: true };
    }
    return { bestScore: prev, isNewBest: false };
  } catch {
    return { bestScore: clamped, isNewBest: false };
  }
}
