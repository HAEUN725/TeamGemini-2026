export type TestKey =
  | 'colorMemory'
  | 'fontDetective'
  | 'gridDetective'
  | 'typographyRestoration'
  | 'visualMemory';

export interface TestScoreRecord {
  key: TestKey;
  code: string;
  label: string;
  score: number; // 0..20
  maxScore: 20;
  summary: string;
}

export interface ColorItem {
  id: string;
  name: string;
  hex: string;
  family: string;
}

export interface FontOptionSpec {
  family: string;
  displayName: string;
  category: string;
  clue: string;
}

export interface FontProblem {
  id: string;
  categoryLabel: string;
  specimenText: string;
  weight: number;
  sizePx: number;
  letterSpacing: string;
  targetIndex: number; // index into options array
  options: [FontOptionSpec, FontOptionSpec, FontOptionSpec, FontOptionSpec];
}

export interface GridParams {
  columns: number;      // 2..8
  marginPct: number;    // 4..18 (% of width)
  gutterPct: number;    // 1..8 (% of width)
  baselinePct: number;  // 15..85 (% of height)
}

export interface GridPosterElement {
  type: 'block' | 'headline' | 'subhead' | 'body' | 'rule' | 'tag' | 'circle';
  colStart: number;     // 0-indexed column
  colSpan: number;      // number of columns spanned
  yAnchor: 'top' | 'above-baseline' | 'at-baseline' | 'below-baseline' | 'bottom';
  yOffsetPct: number;   // fine offset in % of height
  heightPct?: number;   // for blocks / circles
  text?: string;
  lines?: string[];
  fill?: string;
  textColor?: string;
  fontSize?: number;
  fontWeight?: number;
  align?: 'left' | 'right';
}

export interface GridProblem {
  id: string;
  title: string;
  bgColor: string;
  inkColor: string;
  accentColor: string;
  grid: GridParams;
  elements: GridPosterElement[];
}

export interface TypoBlockStyle {
  fontSize: number;     // normalized poster units (10..64)
  fontWeight: number;   // 300 | 400 | 500 | 600 | 700 | 800
  lineHeight: number;   // 0.90..2.00
}

export interface TypoPosterState {
  headline: TypoBlockStyle;
  subhead: TypoBlockStyle;
  body: TypoBlockStyle;
}

export interface TypographyProblem {
  id: string;
  themeName: string;
  bgColor: string;
  inkColor: string;
  accentColor: string;
  metaLabel: string;
  headlineText: string;
  subheadText: string;
  bodyText: string;
  align: 'left' | 'center';
  target: TypoPosterState;
}

export type VisualElementKind = 'rect' | 'circle' | 'pill' | 'triangle' | 'text';

export interface VisualElementSpec {
  id: string;
  label: string;
  kind: VisualElementKind;
  color: string;
  text?: string;
  textColor?: string;
  // Normalized coordinates (center x, center y, width, height in 0..1 relative to poster)
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface VisualMemoryProblem {
  id: string;
  title: string;
  bgColor: string;
  elements: VisualElementSpec[];
}

export interface GradeInfo {
  title: string;
  minScore: number;
  maxScore: number;
  comment: string;
}

export interface GameSessionProblems {
  color: ColorItem;
  font: FontProblem;
  grid: GridProblem;
  typography: TypographyProblem;
  visual: VisualMemoryProblem;
}
