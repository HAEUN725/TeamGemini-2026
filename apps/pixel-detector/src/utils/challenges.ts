import {
  AlignmentChallenge,
  ColorChallenge,
  GradeInfo,
  SizeChallenge,
  SpacingChallenge,
  StrokeChallenge,
  TestId,
  TestResult,
  TestSessionChallenges,
} from '../types/game';

export const TEST_ORDER: TestId[] = ['alignment', 'size', 'spacing', 'stroke', 'color'];

export const TEST_META: Record<TestId, { number: string; label: string; shortLabel: string; eng: string }> = {
  alignment: { number: '01', label: '중앙 정렬', shortLabel: '정렬', eng: 'ALIGNMENT' },
  size: { number: '02', label: '크기 감별', shortLabel: '크기', eng: 'SIZE' },
  spacing: { number: '03', label: '간격 감별', shortLabel: '간격', eng: 'SPACING' },
  stroke: { number: '04', label: '선 두께 감별', shortLabel: '선 두께', eng: 'STROKE' },
  color: { number: '05', label: '색상 감별', shortLabel: '색상', eng: 'COLOR' },
};

export const GRADES: GradeInfo[] = [
  {
    id: 'microscope',
    minScore: 90,
    maxScore: 100,
    title: '인간 픽셀 현미경',
    emoji: '🔬',
    headline: '너 혹시 눈에 자 달고 다녀?',
    description: '1px만 틀어져도 잠 못 자는 타입. 네 눈이 디자인 프로그램임.',
    accentBg: '#C9FF64',
    accentText: '#17171B',
  },
  {
    id: 'artisan',
    minScore: 75,
    maxScore: 89,
    title: '픽셀 장인',
    emoji: '👁️',
    headline: '너 혹시 눈에 자 달고 다녀?',
    description: '대충 봐도 이상한 건 다 보임. 디자이너 자격 충분.',
    accentBg: '#6048FF',
    accentText: '#FFFFFF',
  },
  {
    id: 'eyeball',
    minScore: 55,
    maxScore: 74,
    title: '눈대중 디자이너',
    emoji: '🎨',
    headline: '감은 있는데 아직 1px은 좀 빡세지?',
    description: '감각은 있는데 가끔 정렬 버튼의 도움이 필요함.',
    accentBg: '#17171B',
    accentText: '#FFFFFF',
  },
  {
    id: 'vibe',
    minScore: 30,
    maxScore: 54,
    title: '감으로 사는 인간',
    emoji: '📐',
    headline: '어… 눈대중은 잠시 내려놓자.',
    description: '뭔가 이상하긴 한데 어디가 이상한지는 모르겠음.',
    accentBg: '#FF5263',
    accentText: '#FFFFFF',
  },
  {
    id: 'reconcile',
    minScore: 0,
    maxScore: 29,
    title: '픽셀과 화해하세요',
    emoji: '💀',
    headline: '피그마 자동 정렬 버튼이 너를 기다려.',
    description: '괜찮아. 정렬 기능은 이럴 때 쓰라고 있는 거니까.',
    accentBg: '#17171B',
    accentText: '#C9FF64',
  },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (h >= 0 && h < 60) {
    r = c;
    g = x;
  } else if (h >= 60 && h < 120) {
    r = x;
    g = c;
  } else if (h >= 120 && h < 180) {
    g = c;
    b = x;
  } else if (h >= 180 && h < 240) {
    g = x;
    b = c;
  } else if (h >= 240 && h < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  const toHex = (val: number) =>
    Math.round((val + m) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function generateAlignmentChallenge(): AlignmentChallenge {
  // Start meaningfully off-center (24..54px Euclidean distance) with integer coordinates
  let offsetX = 0;
  let offsetY = 0;
  while (Math.hypot(offsetX, offsetY) < 26 || Math.hypot(offsetX, offsetY) > 64) {
    offsetX = randInt(-50, 50);
    offsetY = randInt(-50, 50);
  }
  return {
    initialOffsetX: offsetX,
    initialOffsetY: offsetY,
  };
}

function generateSizeChallenge(): SizeChallenge {
  const diffs: [5, 3, 2] = [5, 3, 2];
  const rounds = diffs.map((diffPx, idx) => ({
    roundNumber: (idx + 1) as 1 | 2 | 3,
    diffPx,
    // Keep circles comfortably inside mobile width without CSS scaling (94px ~ 112px)
    baseDiameter: randInt(94, 112),
    largerSide: Math.random() < 0.5 ? 'left' : 'right',
  })) as SizeChallenge['rounds'];

  return { rounds };
}

function generateSpacingChallenge(): SpacingChallenge {
  const oddGapIndex = pickRandom([0, 1, 2] as const);
  // 3~6px wider or narrower
  const magnitude = pickRandom([3, 4, 5, 6] as const);
  const direction = Math.random() < 0.5 ? 1 : -1;
  return {
    oddGapIndex,
    deltaPx: magnitude * direction,
  };
}

function generateStrokeChallenge(): StrokeChallenge {
  const oddLineIndex = pickRandom([0, 1, 2, 3, 4] as const);
  // Base is 6px; odd line is ±1px or ±2px
  const deltaPx = pickRandom([-2, -1, 1, 2] as const);
  return {
    baseThickness: 6,
    oddLineIndex,
    deltaPx,
  };
}

function generateColorChallenge(): ColorChallenge {
  // Curated rich hue families that display cleanly across standard LCD/OLED screens
  const h = randInt(0, 355);
  const s = randInt(48, 74);
  const l = randInt(44, 58);

  // Calibrated perceptual difference: perceptible on regular displays yet challenging at a glance
  const direction = Math.random() < 0.5 ? 1 : -1;
  const deltaL = 5 * direction; // 5% lightness shift
  const deltaH = pickRandom([-6, 6]); // subtle hue shift so it isn't trivially greyscale-only
  const oddH = (h + deltaH + 360) % 360;
  const oddL = Math.max(24, Math.min(78, l + deltaL));

  const baseHex = hslToHex(h, s, l);
  const oddHex = hslToHex(oddH, s, oddL);
  const oddTileIndex = randInt(0, 8);

  return {
    oddTileIndex,
    baseHex,
    oddHex,
    baseHsl: { h, s, l },
    oddHsl: { h: oddH, s, l: oddL },
    deltaLabel: `밝기 ${deltaL > 0 ? `+${deltaL}%` : `${deltaL}%`} · 색상 ${deltaH > 0 ? `+${deltaH}°` : `${deltaH}°`}`,
  };
}

export function generateAllChallenges(): TestSessionChallenges {
  return {
    alignment: generateAlignmentChallenge(),
    size: generateSizeChallenge(),
    spacing: generateSpacingChallenge(),
    stroke: generateStrokeChallenge(),
    color: generateColorChallenge(),
  };
}

export function scoreAlignment(distancePx: number): number {
  if (distancePx <= 1) return 20;
  if (distancePx <= 2) return 16;
  if (distancePx <= 4) return 12;
  if (distancePx <= 7) return 6;
  return 0;
}

export function getAlignmentFeedback(distancePx: number): string {
  const formatted = distancePx.toFixed(1);
  if (distancePx === 0) {
    return '소름 돋는다… 정확히 0.0px 완벽한 중앙이야!';
  }
  if (distancePx <= 1) {
    return `미쳤다! 정확한 중앙에서 단 ${formatted}px 차이야.`;
  }
  if (distancePx <= 2) {
    return `거의 완벽해! 정확한 중앙에서 ${formatted}px 벗어났어.`;
  }
  if (distancePx <= 4) {
    return `아깝다! 정확한 중앙에서 ${formatted}px 벗어났어.`;
  }
  if (distancePx <= 7) {
    return `조금 치우쳤어! 중앙에서 ${formatted}px 떨어져 있어.`;
  }
  return `눈대중이 꽤 흔들렸네! 중앙에서 ${formatted}px 벗어났어.`;
}

export function scoreSizeRounds(correctCount: number): number {
  switch (correctCount) {
    case 3:
      return 20;
    case 2:
      return 14;
    case 1:
      return 7;
    default:
      return 0;
  }
}

export function getGradeForScore(totalScore: number): GradeInfo {
  const clamped = Math.max(0, Math.min(100, Math.round(totalScore)));
  return (
    GRADES.find((g) => clamped >= g.minScore && clamped <= g.maxScore) ??
    GRADES[GRADES.length - 1]
  );
}

export function analyzeStrengths(results: TestResult[]): {
  strongest: string;
  weakest: string;
} {
  if (results.length === 0) {
    return { strongest: '-', weakest: '-' };
  }

  const maxScore = Math.max(...results.map((r) => r.score));
  const minScore = Math.min(...results.map((r) => r.score));

  const topItems = results.filter((r) => r.score === maxScore);
  const bottomItems = results.filter((r) => r.score === minScore);

  if (maxScore === minScore) {
    if (maxScore === 20) {
      return {
        strongest: '전 영역 만점',
        weakest: '약점 없음',
      };
    }
    return {
      strongest: results.map((r) => r.shortLabel).slice(0, 2).join(' · '),
      weakest: '전 영역 고르게 보완 필요',
    };
  }

  return {
    strongest: topItems.map((r) => r.label).join(', '),
    weakest: bottomItems.map((r) => r.label).join(', '),
  };
}

export function buildXShareText(totalScore: number, grade: GradeInfo, siteUrl: string): string {
  const challengeLine =
    totalScore >= 90
      ? '이 점수 이길 디자이너 있으면 나와 보셈'
      : totalScore >= 75
        ? '디자인과 친구들아 이거 90점 넘길 수 있음?'
        : '생각보다 빡셈ㅋㅋ 너는 몇 점 나오나 보자';

  return `나 인간 픽셀 감별사 테스트 ${totalScore}점 나옴 ${grade.emoji}\n등급: ${grade.title}\n\n1px 차이까지 구별할 수 있는지 테스트해 봤는데 ${challengeLine}\n\n너도 도전해 봐 👇\n${siteUrl}`;
}
