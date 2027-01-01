export type AppView = 'LANDING' | 'PLAYING' | 'RESULT';

export type TestId =
  | 'kerning'
  | 'alignment'
  | 'balance'
  | 'color'
  | 'hierarchy';

export interface TestMeta {
  index: number; // 1..5
  id: TestId;
  code: string; // "TEST 01"
  titleEn: string;
  titleKo: string;
  question: string;
  summary: string;
}

export interface TestResultRecord {
  testId: TestId;
  score: number; // 0..20
  maxScore: 20;
  accuracyLabel: string;
  feedbackSummary: string;
  completedAt: number;
}

export type GradeTier = 'S' | 'A' | 'B' | 'C' | 'D';

export interface GradeInfo {
  tier: GradeTier;
  title: string;
  quote: string;
  detail: string;
}

export interface PersistedAppState {
  version: 1;
  view: AppView;
  currentTestIndex: number; // 0..4
  results: Partial<Record<TestId, TestResultRecord>>;
  sessionSeed: number;
}
