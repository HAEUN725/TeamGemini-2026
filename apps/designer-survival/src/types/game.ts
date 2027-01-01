export enum ScreenState {
  TITLE_MENU = 'TITLE_MENU',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER',
}

export enum SenderRole {
  CLIENT = 'CLIENT',
  TEAM_LEAD = 'TEAM_LEAD',
  PROFESSOR = 'PROFESSOR',
  MARKETER = 'MARKETER',
  SYSTEM = 'SYSTEM',
}

export type PosterColorScheme =
  | 'cobalt'
  | 'gold'
  | 'neon'
  | 'inverted'
  | 'monochrome'
  | 'pastel_chaos';

export type PosterFontMood = 'modern' | 'emotional' | 'comic' | 'ppt';

export type PosterClutterItem =
  | 'qr_codes'
  | 'sparkles'
  | 'red_pen'
  | 'ai_glitch'
  | 'copycat_grid'
  | 'low_res_cutout'
  | 'urgent_stamp'
  | 'icon_flood';

export interface PosterMutation {
  logoScaleDelta?: number;
  setLogoFullScreen?: boolean;
  gradientLevelDelta?: number;
  toggleSlant?: boolean;
  fontMood?: PosterFontMood;
  colorScheme?: PosterColorScheme;
  textScaleDelta?: number;
  marginMode?: 'normal' | 'wide_paradox' | 'cramped';
  addClutter?: PosterClutterItem[];
  fileSuffix?: string;
  resetToInitial?: boolean;
}

export interface PosterState {
  logoScale: number;
  logoFullScreen: boolean;
  gradientLevel: number;
  textSlant: boolean;
  fontMood: PosterFontMood;
  colorScheme: PosterColorScheme;
  textScale: number;
  marginMode: 'normal' | 'wide_paradox' | 'cramped';
  clutter: PosterClutterItem[];
  fileName: string;
}

export interface StatDelta {
  mental: number;
  satisfaction: number;
  completion: number;
  hours: number;
  finalFiles?: number;
  caffeine?: number;
  aiReliance?: number;
  rebellion?: number;
  triggerResign?: boolean;
}

export interface EventChoice {
  label: string;
  tag: string;
  clientReply: string;
  designerThought: string;
  delta: StatDelta;
  posterMutation?: PosterMutation;
}

export interface GameEvent {
  id: string;
  dayHint?: number; // 1..5 if signature or preferred day
  isSignature?: boolean;
  senderName: string;
  senderTitle: string;
  senderRole: SenderRole;
  timeLabel: string;
  message: string;
  subContext?: string;
  choices: [EventChoice, EventChoice, EventChoice];
}

export interface SpecialPopupChoice {
  label: string;
  outcomeText: string;
  delta: StatDelta;
  posterMutation?: PosterMutation;
}

export interface SpecialPopupEvent {
  id: string;
  windowTitle: string;
  alertType: 'warning' | 'message' | 'error';
  headline: string;
  description: string;
  choices: [SpecialPopupChoice, SpecialPopupChoice];
}

export type EndingId =
  | 'LEGENDARY_DESIGNER'
  | 'CAFFEINE_LIFEFORM'
  | 'REVISION_COLLECTOR'
  | 'ARTIST_PRIDE'
  | 'RESIGNATION'
  | 'FREELANCER_INDEPENDENCE'
  | 'AI_HANDOVER'
  | 'LEGENDARY_FINAL_FILE';

export interface EndingDefinition {
  id: EndingId;
  number: number;
  name: string;
  honorific: string;
  headlineTemplate: (day: number) => string;
  description: string;
  unlockHint: string;
  accentHex: string;
}

export interface SavedRunState {
  screen: ScreenState;
  day: number; // 1..5
  stepInDay: number; // 0..2 (3 events per day)
  deckIds: string[]; // 15 event IDs selected for this run
  currentEventIndex: number; // 0..14
  mental: number;
  satisfaction: number;
  completion: number;
  hoursLeft: number;
  finalFileCount: number;
  caffeineCount: number;
  aiRelianceCount: number;
  rebellionCount: number;
  resignTriggered: boolean;
  quitDay: number | null;
  poster: PosterState;
  usedPopupIds: string[];
  endingId: EndingId | null;
  choiceLog: Array<{
    day: number;
    eventTitle: string;
    choiceLabel: string;
  }>;
}
