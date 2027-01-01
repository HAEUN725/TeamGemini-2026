export type GamePhase = 'intro' | 'test' | 'result';

export type TestId = 'alignment' | 'size' | 'spacing' | 'stroke' | 'color';

export type GradeId = 'microscope' | 'artisan' | 'eyeball' | 'vibe' | 'reconcile';

export interface GradeInfo {
  id: GradeId;
  minScore: number;
  maxScore: number;
  title: string;
  emoji: string;
  headline: string;
  description: string;
  accentBg: string;
  accentText: string;
}

export interface AlignmentChallenge {
  initialOffsetX: number;
  initialOffsetY: number;
}

export interface SizeRound {
  roundNumber: 1 | 2 | 3;
  diffPx: 5 | 3 | 2;
  baseDiameter: number;
  largerSide: 'left' | 'right';
}

export interface SizeChallenge {
  rounds: [SizeRound, SizeRound, SizeRound];
}

export interface SpacingChallenge {
  oddGapIndex: 0 | 1 | 2;
  deltaPx: number; // -6..-3 or +3..+6
}

export interface StrokeChallenge {
  baseThickness: 6;
  oddLineIndex: 0 | 1 | 2 | 3 | 4;
  deltaPx: -2 | -1 | 1 | 2;
}

export interface ColorChallenge {
  oddTileIndex: number; // 0..8
  baseHex: string;
  oddHex: string;
  baseHsl: { h: number; s: number; l: number };
  oddHsl: { h: number; s: number; l: number };
  deltaLabel: string;
}

export interface TestSessionChallenges {
  alignment: AlignmentChallenge;
  size: SizeChallenge;
  spacing: SpacingChallenge;
  stroke: StrokeChallenge;
  color: ColorChallenge;
}

export interface TestResult {
  id: TestId;
  label: string;
  shortLabel: string;
  score: number;
  maxScore: 20;
  summaryMetric: string;
  passed: boolean;
}

export interface PersistedGameState {
  version: number;
  phase: GamePhase;
  currentTestIndex: number; // 0..4
  challenges: TestSessionChallenges;
  results: Partial<Record<TestId, TestResult>>;
}
