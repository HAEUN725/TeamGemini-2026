export type EraId =
  | '1965'
  | '1978'
  | '1986'
  | '1995'
  | '2003'
  | '2012'
  | '2018'
  | '2024'
  | '2035';

export const ERA_ORDER: EraId[] = [
  '1965',
  '1978',
  '1986',
  '1995',
  '2003',
  '2012',
  '2018',
  '2024',
  '2035',
];

export interface EraProfile {
  id: EraId;
  year: string;
  title: string;
  styleName: string;
  styleNameKo: string;
  oneLiner: string;
  designerTrait: string;
  features: [string, string, string];
  workHabitTitle: string;
  workHabitAnalysis: string;
  compatibleEraId: EraId;
  compatibleReason: string;
  oppositeEraId: EraId;
  oppositeReason: string;
  experimentTitle: string;
  experimentPrompt: string;
  isSpeculative?: boolean;
  palette: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    accentText: string;
    border: string;
  };
}

export type SpecimenId =
  | 'q1-a' | 'q1-b' | 'q1-c' | 'q1-d'
  | 'q2-a' | 'q2-b' | 'q2-c' | 'q2-d'
  | 'q3-a' | 'q3-b' | 'q3-c' | 'q3-d'
  | 'q4-a' | 'q4-b' | 'q4-c' | 'q4-d'
  | 'q5-a' | 'q5-b' | 'q5-c' | 'q5-d'
  | 'q6-a' | 'q6-b' | 'q6-c' | 'q6-d'
  | 'q7-a' | 'q7-b' | 'q7-c' | 'q7-d'
  | 'q8-a' | 'q8-b' | 'q8-c' | 'q8-d'
  | 'q9-a' | 'q9-b' | 'q9-c' | 'q9-d'
  | 'q10-a' | 'q10-b' | 'q10-c' | 'q10-d'
  | 'q11-a' | 'q11-b' | 'q11-c' | 'q11-d'
  | 'q12-a' | 'q12-b' | 'q12-c' | 'q12-d';

export interface QuestionOption {
  id: SpecimenId;
  primaryEra: EraId;
  /** Hidden internal label for accessibility / screen readers only (does not reveal era name during test) */
  ariaLabel: string;
  weights: Partial<Record<EraId, number>>;
}

export interface Question {
  id: number;
  category: string;
  title: string;
  brief: string;
  options: [QuestionOption, QuestionOption, QuestionOption, QuestionOption];
}

export interface EraScoreItem {
  eraId: EraId;
  rawScore: number;
  normalizedScore: number; // 0 to 100 relative index based on user's selections
  primaryHits: number;
}

export interface TestResult {
  winningEra: EraProfile;
  scores: EraScoreItem[];
  runnerUpEra: EraProfile;
}
