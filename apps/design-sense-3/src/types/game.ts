export type GameStage = 'LANDING' | 'TEST_01' | 'TEST_02' | 'TEST_03' | 'TEST_04' | 'TEST_05' | 'RESULT';

export type TestId = 'test01' | 'test02' | 'test03' | 'test04' | 'test05';

export interface ScoreBreakdownItem {
  label: string;
  earned: number;
  max: number;
  note: string;
}

export interface TestResult {
  testId: TestId;
  title: string;
  koreanTitle: string;
  skillName: string;
  score: number; // 0..20
  maxScore: number; // 20
  summary: string;
  breakdown: ScoreBreakdownItem[];
  variantId: string;
}

export interface SessionVariants {
  test01: string;
  test02: string;
  test03: string;
  test04: string;
  test05: string;
}

export interface PersistedSession {
  version: number;
  stage: GameStage;
  variants: SessionVariants;
  results: Partial<Record<TestId, TestResult>>;
  startedAt: number;
  soundEnabled: boolean;
}

export interface UsedVariantHistory {
  test01: string[];
  test02: string[];
  test03: string[];
  test04: string[];
  test05: string[];
}
