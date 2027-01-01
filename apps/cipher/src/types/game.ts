export type PuzzleId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type GameScreen = 'LANDING' | 'WORKSPACE' | 'ENDING' | 'RESULT';

export interface HintStage {
  level: 1 | 2 | 3;
  label: string;
  text: string;
}

export interface PuzzleMeta {
  id: PuzzleId;
  fileCode: string;
  docNumber: string;
  classification: string;
  title: string;
  subtitle: string;
  difficulty: string;
  inputFormatHint: string;
  placeholder: string;
  vaultTag: string;
  hints: [HintStage, HintStage, HintStage];
}

export interface SolvedFileRecord {
  puzzleId: PuzzleId;
  /** The player's own accepted submission, formatted cleanly for the Clue Vault */
  acquiredKey: string;
  solvedAtMs: number;
  hintsUsedForFile: number;
  wrongAttemptsForFile: number;
}

export interface SavedGameState {
  version: number;
  screen: GameScreen;
  activePuzzleId: PuzzleId;
  highestUnlockedId: PuzzleId;
  solvedFiles: Partial<Record<PuzzleId, SolvedFileRecord>>;
  /** Highest hint tier unlocked per puzzle (0 = none, 1..3) */
  unlockedHints: Record<PuzzleId, number>;
  /** Total wrong submissions per puzzle */
  wrongAttempts: Record<PuzzleId, number>;
  /** Persistent notes per puzzle + shared global note ('global') */
  notes: Record<string, string>;
  /** Accumulated active play time in milliseconds */
  elapsedMs: number;
  startedAtIso: string | null;
  completedAtIso: string | null;
  soundEnabled: boolean;
}

export type RankTierId =
  | 'HUMAN_DECODER'
  | 'MASTER_DECODER'
  | 'CRYPTANALYST'
  | 'LOGIC_DECODER'
  | 'PATTERN_TRACKER'
  | 'INITIATE';

export interface RankInfo {
  id: RankTierId;
  title: string;
  code: string;
  summary: string;
  percentile: string;
}
