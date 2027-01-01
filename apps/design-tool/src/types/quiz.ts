export type ToolId =
  | 'undo'
  | 'pen'
  | 'eyedropper'
  | 'duplicate'
  | 'magic_wand'
  | 'save'
  | 'crop'
  | 'blur';

export type ScreenState = 'landing' | 'quiz' | 'compiling' | 'result';

export interface StatMetric {
  label: string;
  enLabel: string;
  value: number;
  barColor: string;
}

export interface ToolMatch {
  toolId: ToolId;
  reason: string;
}

export interface ToolArchetype {
  id: ToolId;
  specNumber: string;
  name: string;
  koreanSubtitle: string;
  shortcutLabel: string;
  keycaps: string[];
  badgeText: string;
  accentColor: string;
  accentBg: string;
  catchphrase: string;
  summary: string;
  stats: [StatMetric, StatMetric, StatMetric];
  coreBehaviors: [string, string, string];
  bestSynergy: ToolMatch;
  fatalError: ToolMatch;
  coordinates: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
}

export interface QuizOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  primaryTool: ToolId;
  secondaryTool: ToolId;
}

export interface QuizQuestion {
  id: number;
  code: string;
  situation: string;
  question: string;
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
}
