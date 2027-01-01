import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  FileText,
  HelpCircle,
  KeyRound,
  Lock,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ALL_PUZZLE_IDS, PUZZLE_METAS } from '../data/puzzles';
import type { PuzzleId, SavedGameState } from '../types/game';
import { formatDuration } from '../utils/rank';
import { PuzzleRenderer } from './PuzzleRenderer';

interface WorkspaceScreenProps {
  state: SavedGameState;
  feedback: 'IDLE' | 'DENIED' | 'DECRYPTED';
  feedbackNonce: number;
  onSelectPuzzle: (id: PuzzleId) => void;
  onSubmitAnswer: (rawInput: string) => void;
  onUnlockNextHint: (puzzleId: PuzzleId) => void;
  onUpdateNote: (key: string, value: string) => void;
  onToggleSound: () => void;
  onGoLanding: () => void;
  onProceedNext: () => void;
}

type ToolTab = 'NOTES' | 'VAULT' | 'HINTS';

export const WorkspaceScreen: React.FC<WorkspaceScreenProps> = ({
  state,
  feedback,
  feedbackNonce,
  onSelectPuzzle,
  onSubmitAnswer,
  onUnlockNextHint,
  onUpdateNote,
  onToggleSound,
  onGoLanding,
  onProceedNext,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [mobileToolTab, setMobileToolTab] = useState<ToolTab>('NOTES');
  const [noteScope, setNoteScope] = useState<'file' | 'global'>('file');
  const [copiedId, setCopiedId] = useState<PuzzleId | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeId = state.activePuzzleId;
  const meta = PUZZLE_METAS[activeId];
  const isSolved = Boolean(state.solvedFiles[activeId]);
  const unlockedHintCount = state.unlockedHints[activeId] ?? 0;
  const solvedCount = Object.keys(state.solvedFiles).length;
  const progressPercent = Math.round((solvedCount / 7) * 100);

  const noteKey = noteScope === 'file' ? `file-${activeId}` : 'global';
  const currentNote = state.notes[noteKey] ?? '';

  // Clear input when switching files
  useEffect(() => {
    setInputValue('');
  }, [activeId]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onSubmitAnswer(inputValue);
  };

  const handleCopyKey = (id: PuzzleId, value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-archive-grid flex flex-col">
      {/* Disciplined 3-Zone Top Bar (<= 56px height on mobile) */}
      <header className="sticky top-0 z-30 bg-[#0C0E12]/95 backdrop-blur-sm border-b border-[#EAECEF]/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onGoLanding}
            className="font-mono text-base font-bold tracking-[0.2em] text-[#EAECEF] hover:text-[#B8FF65] transition-colors whitespace-nowrap shrink-0"
          >
            CIPHER
          </button>

          <div className="flex items-center gap-3 sm:gap-5 font-mono text-xs text-[#8E96A4] tabular-nums">
            <span className="text-[#EAECEF]">
              <span className="text-[#B8FF65] font-semibold">{solvedCount}</span> / 7 DECRYPTED
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline">{formatDuration(state.elapsedMs)}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={state.soundEnabled ? '효과음 끄기' : '효과음 켜기'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#EAECEF]/12 bg-[#171A20] text-[#8E96A4] hover:text-[#EAECEF] hover:border-[#EAECEF]/25 transition-colors"
            >
              {state.soundEnabled ? (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        {/* Hairline Progress Indicator */}
        <div className="h-[2px] w-full bg-[#171A20]">
          <div
            className="h-full bg-[#B8FF65] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>
      </header>

      {/* File Navigation Rail */}
      <nav
        aria-label="암호 파일 목록"
        className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 pt-5 pb-2"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {ALL_PUZZLE_IDS.map((id) => {
            const unlocked = id <= state.highestUnlockedId;
            const solved = Boolean(state.solvedFiles[id]);
            const active = id === activeId;
            return (
              <button
                key={id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelectPuzzle(id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-md font-mono text-xs transition-colors whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#171A20] border-[#B8FF65] text-[#EAECEF]'
                    : solved
                      ? 'bg-[#171A20]/70 border-[#B8FF65]/30 text-[#B8FF65] hover:border-[#B8FF65]/60'
                      : unlocked
                        ? 'bg-[#171A20]/60 border-[#EAECEF]/12 text-[#EAECEF] hover:border-[#EAECEF]/30'
                        : 'bg-[#12151B]/60 border-[#EAECEF]/6 text-[#8E96A4]/45 cursor-not-allowed'
                }`}
              >
                {solved ? (
                  <Check className="w-3.5 h-3.5 text-[#B8FF65]" aria-hidden="true" />
                ) : !unlocked ? (
                  <Lock className="w-3 h-3" aria-hidden="true" />
                ) : null}
                <span className="tabular-nums">FILE 0{id}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main 2-Column Workspace */}
      <main className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 py-4 pb-12 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Encrypted Dossier & Answer Submission */}
        <section className="lg:col-span-8 space-y-5">
          <article className="bg-[#171A20] border border-[#EAECEF]/10 rounded-lg p-5 sm:p-7 space-y-6">
            {/* Document Metadata Header (Unboxed clean typography) */}
            <div className="space-y-2.5 pb-5 border-b border-[#EAECEF]/10">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#8E96A4]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#B8FF65] font-semibold">{meta.fileCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{meta.docNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{meta.classification}</span>
                </div>
                <span className="text-[#EAECEF]/80 tracking-wider">{meta.difficulty}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#EAECEF] tracking-tight">
                {meta.title}
              </h1>
              <p className="text-sm text-[#8E96A4]">{meta.subtitle}</p>
            </div>

            {/* Active Puzzle Exhibit */}
            <PuzzleRenderer puzzleId={activeId} />
          </article>

          {/* Answer Input Terminal */}
          <div className="bg-[#171A20] border border-[#EAECEF]/10 rounded-lg p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="cipher-answer-input"
                className="font-mono text-xs font-semibold text-[#EAECEF] tracking-wider"
              >
                DECRYPTION KEY INPUT
              </label>
              <span className="font-mono text-xs text-[#8E96A4]">
                형식: {meta.inputFormatHint}
              </span>
            </div>

            {isSolved ? (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-md bg-[#0C0E12] border border-[#B8FF65]/40">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#B8FF65] shrink-0" aria-hidden="true" />
                    <div>
                      <div className="font-mono text-sm font-bold text-[#B8FF65] tracking-wider">
                        FILE DECRYPTED
                      </div>
                      <div className="text-xs text-[#8E96A4] mt-0.5">
                        이 파일의 봉인이 해제되었으며, 획득한 열쇠가 단서 보관함에 등록되었습니다.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onProceedNext}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#B8FF65] text-[#0C0E12] font-semibold text-sm hover:bg-[#c8ff85] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{activeId < 7 ? `FILE 0${activeId + 1} 열기` : '최종 결과 확인'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleFormSubmit}
                key={`form-${activeId}-${feedback === 'DENIED' ? feedbackNonce : 0}`}
                className={`space-y-3 ${feedback === 'DENIED' ? 'animate-access-shake' : ''}`}
              >
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    ref={inputRef}
                    id="cipher-answer-input"
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={meta.placeholder}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    className="flex-1 min-h-[48px] px-4 py-3 rounded-md bg-[#0C0E12] border border-[#EAECEF]/18 font-mono text-sm sm:text-base text-[#EAECEF] placeholder:text-[#8E96A4]/55 focus:border-[#B8FF65] focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-7 py-3 min-h-[48px] rounded-md bg-[#B8FF65] text-[#0C0E12] font-semibold text-sm hover:bg-[#c8ff85] active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
                  >
                    제출
                  </button>
                </div>

                {feedback === 'DENIED' && (
                  <div
                    role="alert"
                    className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-md bg-[#FF5555]/10 border border-[#FF5555]/40 text-[#FF5555]"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold tracking-wider">
                      <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>ACCESS DENIED</span>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#FF5555]/85">
                      누적 오답: {state.wrongAttempts[activeId] ?? 0}회
                    </span>
                  </div>
                )}
              </form>
            )}
          </div>
        </section>

        {/* RIGHT COLUMN: Scratchpad, Clue Vault, 3-Tier Hints */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          {/* Mobile Segmented Switcher for Workbench Tools */}
          <div className="lg:hidden grid grid-cols-3 gap-1 p-1 rounded-md bg-[#171A20] border border-[#EAECEF]/10">
            <button
              type="button"
              onClick={() => setMobileToolTab('NOTES')}
              className={`py-2.5 min-h-[44px] rounded text-xs font-medium transition-colors ${
                mobileToolTab === 'NOTES'
                  ? 'bg-[#0C0E12] text-[#B8FF65]'
                  : 'text-[#8E96A4] hover:text-[#EAECEF]'
              }`}
            >
              메모장
            </button>
            <button
              type="button"
              onClick={() => setMobileToolTab('VAULT')}
              className={`py-2.5 min-h-[44px] rounded text-xs font-medium transition-colors ${
                mobileToolTab === 'VAULT'
                  ? 'bg-[#0C0E12] text-[#B8FF65]'
                  : 'text-[#8E96A4] hover:text-[#EAECEF]'
              }`}
            >
              단서 보관함 ({solvedCount})
            </button>
            <button
              type="button"
              onClick={() => setMobileToolTab('HINTS')}
              className={`py-2.5 min-h-[44px] rounded text-xs font-medium transition-colors ${
                mobileToolTab === 'HINTS'
                  ? 'bg-[#0C0E12] text-[#B8FF65]'
                  : 'text-[#8E96A4] hover:text-[#EAECEF]'
              }`}
            >
              힌트 ({unlockedHintCount}/3)
            </button>
          </div>

          {/* 1. Persistent Scratchpad */}
          <div
            className={`bg-[#171A20] border border-[#EAECEF]/10 rounded-lg p-5 space-y-3 ${
              mobileToolTab === 'NOTES' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#EAECEF]">
                <FileText className="w-3.5 h-3.5 text-[#8E96A4]" aria-hidden="true" />
                <span>메모장</span>
              </div>
              <div className="flex items-center gap-1 p-0.5 rounded bg-[#0C0E12] border border-[#EAECEF]/10 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setNoteScope('file')}
                  className={`px-2 py-1 rounded transition-colors ${
                    noteScope === 'file' ? 'bg-[#171A20] text-[#B8FF65]' : 'text-[#8E96A4]'
                  }`}
                >
                  FILE 0{activeId}
                </button>
                <button
                  type="button"
                  onClick={() => setNoteScope('global')}
                  className={`px-2 py-1 rounded transition-colors ${
                    noteScope === 'global' ? 'bg-[#171A20] text-[#B8FF65]' : 'text-[#8E96A4]'
                  }`}
                >
                  공용
                </button>
              </div>
            </div>

            <textarea
              value={currentNote}
              onChange={(e) => onUpdateNote(noteKey, e.target.value)}
              placeholder="가설, 계산 과정, 추출한 숫자와 문자를 자유롭게 기록하세요. 새로고침해도 자동 저장됩니다."
              rows={6}
              aria-label="암호 해독 메모장"
              className="w-full p-3.5 rounded-md bg-[#0C0E12] border border-[#EAECEF]/12 font-mono text-xs sm:text-[13px] leading-relaxed text-[#EAECEF] placeholder:text-[#8E96A4]/50 focus:border-[#B8FF65] focus:outline-none resize-y"
            />

            <div className="flex items-center justify-between text-[11px] font-mono text-[#8E96A4]">
              <span>자동 저장 활성화</span>
              {currentNote.length > 0 && (
                <button
                  type="button"
                  onClick={() => onUpdateNote(noteKey, '')}
                  className="inline-flex items-center gap-1 text-[#8E96A4] hover:text-[#FF5555] transition-colors"
                >
                  <Trash2 className="w-3 h-3" aria-hidden="true" />
                  <span>비우기</span>
                </button>
              )}
            </div>
          </div>

          {/* 2. Clue Vault */}
          <div
            className={`bg-[#171A20] border border-[#EAECEF]/10 rounded-lg p-5 space-y-3 ${
              mobileToolTab === 'VAULT' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#EAECEF]">
                <KeyRound className="w-3.5 h-3.5 text-[#B8FF65]" aria-hidden="true" />
                <span>획득한 단서 보관함</span>
              </div>
              <span className="font-mono text-[11px] text-[#8E96A4] tabular-nums">
                {solvedCount} / 7
              </span>
            </div>

            <div className="divide-y divide-[#EAECEF]/8">
              {ALL_PUZZLE_IDS.map((id) => {
                const record = state.solvedFiles[id];
                const itemMeta = PUZZLE_METAS[id];
                return (
                  <div key={id} className="py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-[#8E96A4]">
                        <button
                          type="button"
                          disabled={id > state.highestUnlockedId}
                          onClick={() => onSelectPuzzle(id)}
                          className={`hover:text-[#EAECEF] transition-colors ${
                            id <= state.highestUnlockedId ? 'underline-offset-2 hover:underline' : 'cursor-default'
                          }`}
                        >
                          {itemMeta.fileCode}
                        </button>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{itemMeta.title}</span>
                      </div>
                      <div
                        className={`font-mono text-sm mt-0.5 truncate ${
                          record ? 'text-[#B8FF65] font-semibold tracking-wider' : 'text-[#8E96A4]/45'
                        }`}
                      >
                        {record ? record.acquiredKey : 'LOCKED'}
                      </div>
                    </div>

                    {record && (
                      <button
                        type="button"
                        onClick={() => handleCopyKey(id, record.acquiredKey)}
                        aria-label={`${itemMeta.fileCode} 열쇠 복사`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#EAECEF]/10 bg-[#0C0E12] text-[#8E96A4] hover:text-[#EAECEF] hover:border-[#EAECEF]/25 transition-colors shrink-0"
                      >
                        {copiedId === id ? (
                          <Check className="w-3.5 h-3.5 text-[#B8FF65]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Three-Stage Hint System */}
          <div
            className={`bg-[#171A20] border border-[#EAECEF]/10 rounded-lg p-5 space-y-3.5 ${
              mobileToolTab === 'HINTS' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#EAECEF]">
                <HelpCircle className="w-3.5 h-3.5 text-[#8E96A4]" aria-hidden="true" />
                <span>힌트 시스템</span>
              </div>
              <span className="font-mono text-[11px] text-[#8E96A4] tabular-nums">
                {unlockedHintCount} / 3 열람
              </span>
            </div>

            {unlockedHintCount === 0 ? (
              <p className="text-xs text-[#8E96A4] leading-relaxed">
                힌트는 문제당 최대 3단계까지 열 수 있습니다. 힌트를 사용하지 않고 해독하면 더 높은
                최종 등급을 획득합니다.
              </p>
            ) : (
              <div className="space-y-2.5">
                {meta.hints.slice(0, unlockedHintCount).map((hint) => (
                  <div
                    key={hint.level}
                    className="p-3.5 rounded-md bg-[#0C0E12] border border-[#EAECEF]/10 space-y-1.5"
                  >
                    <div className="font-mono text-[11px] text-[#B8FF65]">{hint.label}</div>
                    <p className="text-xs leading-relaxed text-[#EAECEF]/90">{hint.text}</p>
                  </div>
                ))}
              </div>
            )}

            {unlockedHintCount < 3 && !isSolved && (
              <button
                type="button"
                onClick={() => onUnlockNextHint(activeId)}
                className="w-full py-2.5 px-4 min-h-[44px] rounded-md border border-[#EAECEF]/16 bg-[#12151B] text-xs font-medium text-[#EAECEF] hover:border-[#B8FF65]/50 hover:text-[#B8FF65] transition-colors"
              >
                힌트 {unlockedHintCount + 1}단계 열기 (결과 등급에 반영)
              </button>
            )}

            {unlockedHintCount === 3 && !isSolved && (
              <p className="font-mono text-[11px] text-[#8E96A4]">
                모든 단계의 힌트를 열람했습니다. 정답 문자열은 공개되지 않습니다.
              </p>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
};
