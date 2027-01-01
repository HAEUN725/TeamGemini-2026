import { TestResult } from '../types/game';

export type GradeRank = 'S+' | 'S' | 'A' | 'B' | 'C' | 'D' | 'F';

export interface GradeTier {
  rank: GradeRank;
  min: number;
  max: number;
  rangeLabel: string;
  title: string;
  englishTag: string;
  baseCommentary: string;
}

export const GRADE_TIERS: GradeTier[] = [
  {
    rank: 'S+',
    min: 100,
    max: 100,
    rangeLabel: '100점',
    title: '디자인계 최종 보스',
    englishTag: 'GRANDMASTER',
    baseCommentary: '시각 위계부터 접근성, 16px 생존, UX 디버깅까지 빈틈이 없습니다. 크리틱 시간에 반박할 사람이 없겠네요.',
  },
  {
    rank: 'S',
    min: 90,
    max: 99,
    rangeLabel: '90–99점',
    title: '교수님도 반박 못 함',
    englishTag: 'PRINCIPAL LEVEL',
    baseCommentary: '감각에만 기대지 않고 근거와 원칙으로 설득하는 실전형 강자입니다. 클라이언트 수정 요청도 한 번에 끝낼 실력이네요.',
  },
  {
    rank: 'A',
    min: 80,
    max: 89,
    rangeLabel: '80–89점',
    title: '실전형 디자이너',
    englishTag: 'SENIOR PRACTITIONER',
    baseCommentary: '실무 현장에 바로 투입해도 손색없는 탄탄한 판단력입니다. 디테일 한두 곳만 다듬으면 90점대도 바로 넘깁니다.',
  },
  {
    rank: 'B',
    min: 70,
    max: 79,
    rangeLabel: '70–79점',
    title: '감각은 있는데 실수가 있음',
    englishTag: 'MID-LEVEL TALENT',
    baseCommentary: '전체적인 눈썰미는 훌륭하지만, 압박 상황에서 가독성이나 우선순위 한두 개를 놓치는 경향이 보입니다.',
  },
  {
    rank: 'C',
    min: 60,
    max: 69,
    rangeLabel: '60–69점',
    title: '아직 성장 가능',
    englishTag: 'RISING DESIGNER',
    baseCommentary: '기본 감각은 잡혀 있습니다. 예쁜 시안을 넘어 실제 사용자와 제약 조건을 고려하는 습관만 붙이면 급성장할 구간입니다.',
  },
  {
    rank: 'D',
    min: 40,
    max: 59,
    rangeLabel: '40–59점',
    title: '예쁜 건 잘 고르는데...',
    englishTag: 'AESTHETIC CURATOR',
    baseCommentary: '핀터레스트 레퍼런스는 기가 막히게 찾지만, 막상 제약 조건이 걸리면 판단이 흔들립니다. 실전 원칙부터 체크해 보세요.',
  },
  {
    rank: 'F',
    min: 0,
    max: 39,
    rangeLabel: '0–39점',
    title: '피그마부터 다시 켜자',
    englishTag: 'REBOOT REQUIRED',
    baseCommentary: '괜찮습니다. 원래 모든 레전드 디자이너도 첫 크리틱은 처참했습니다. 오토레이아웃과 대비율 체크부터 다시 시작해 봅시다.',
  },
];

export function getGradeTier(score: number): GradeTier {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  return GRADE_TIERS.find((t) => clamped >= t.min && clamped <= t.max) || GRADE_TIERS[GRADE_TIERS.length - 1];
}

export function getNextGradeInfo(score: number): { nextTier: GradeTier; pointsNeeded: number } | null {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const currentIdx = GRADE_TIERS.findIndex((t) => clamped >= t.min && clamped <= t.max);
  if (currentIdx <= 0) return null;
  const nextTier = GRADE_TIERS[currentIdx - 1];
  return {
    nextTier,
    pointsNeeded: Math.max(1, nextTier.min - clamped),
  };
}

export function buildDynamicCommentary(
  totalScore: number,
  strongest: TestResult,
  weakest: TestResult
): string {
  const tier = getGradeTier(totalScore);
  if (totalScore === 100) {
    return tier.baseCommentary;
  }
  if (strongest.testId === weakest.testId) {
    return tier.baseCommentary;
  }
  return `${tier.baseCommentary} 특히 '${strongest.skillName}' 감각이 돋보였고, '${weakest.skillName}' 영역을 보강하면 점수가 크게 올라갑니다.`;
}

export function buildXShareText(totalScore: number, siteUrl: string): string {
  return `디자인 재능 테스트 3탄 나왔는데 이번엔 실전편임ㅋㅋ\n\n나는 ${totalScore}점 나옴 💀\n\n디자인과 친구들 이거 90점 넘기는지 궁금하다 👀\n${siteUrl}`;
}
