import React from 'react';
import {
  FILE_01_DATA,
  FILE_02_DATA,
  FILE_03_DATA,
  FILE_04_DATA,
  FILE_05_DATA,
  FILE_06_DATA,
  FILE_07_DATA,
} from '../data/puzzles';
import type { PuzzleId } from '../types/game';
import { SevenSegmentDisplay } from './SevenSegmentSVG';
import { GlyphSVG } from './GlyphSVG';

interface PuzzleRendererProps {
  puzzleId: PuzzleId;
}

export const PuzzleRenderer: React.FC<PuzzleRendererProps> = ({ puzzleId }) => {
  switch (puzzleId) {
    case 1:
      return <File01Exhibit />;
    case 2:
      return <File02Exhibit />;
    case 3:
      return <File03Exhibit />;
    case 4:
      return <File04Exhibit />;
    case 5:
      return <File05Exhibit />;
    case 6:
      return <File06Exhibit />;
    case 7:
      return <File07Exhibit />;
  }
};

const File01Exhibit: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAECEF]/10">
          <span className="font-mono text-xs text-[#8E96A4]">
            OPTIC UNIT 07 · DISPLAY CALIBRATION TABLE
          </span>
          <span className="font-mono text-xs text-[#8E96A4]">UNIT: mA</span>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FILE_01_DATA.calibrationRows.map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between gap-3 px-4 py-3 rounded-md bg-[#12151B] border border-[#EAECEF]/8"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#8E96A4] tabular-nums w-12">
                  {row.id}
                </span>
                <SevenSegmentDisplay value={row.signal} size="sm" />
              </div>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-[#8E96A4] text-xs">→</span>
                <span className="text-lg font-semibold text-[#EAECEF] tabular-nums">
                  {row.reading}
                </span>
                <span className="text-[11px] text-[#8E96A4]">mA</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#EAECEF]/10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="font-mono text-xs text-[#B8FF65]">
            TARGET SIGNAL · DECRYPT 6-DIGIT CODE [CH-A][CH-B][CH-C]
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {FILE_01_DATA.targetChannels.map((ch) => (
            <div
              key={ch.id}
              className="flex flex-col items-center gap-3 p-4 rounded-md bg-[#12151B] border border-[#B8FF65]/25"
            >
              <span className="font-mono text-xs text-[#8E96A4]">{ch.id}</span>
              <SevenSegmentDisplay value={ch.signal} size="md" accent />
              <span className="font-mono text-sm text-[#B8FF65] tracking-widest">?? mA</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#8E96A4] pt-2 border-t border-[#EAECEF]/8">
        {FILE_01_DATA.footnote}
      </p>
    </div>
  );
};

const File02Exhibit: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAECEF]/10">
        <span className="font-mono text-xs text-[#8E96A4]">{FILE_02_DATA.documentRef}</span>
        <span className="font-mono text-xs text-[#8E96A4]">LANG: EN · RAW EXTRACT</span>
      </div>

      <div className="p-5 sm:p-6 rounded-md bg-[#12151B] border border-[#EAECEF]/10 space-y-4">
        {FILE_02_DATA.sentences.map((sentence, idx) => (
          <div key={idx} className="flex items-start gap-3.5">
            <span className="font-mono text-xs text-[#8E96A4] tabular-nums pt-1 select-none shrink-0">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <p className="font-mono text-sm sm:text-[15px] leading-7 text-[#EAECEF] tracking-normal">
              {sentence}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-2 pt-2 border-t border-[#EAECEF]/8">
        <p className="font-mono text-xs text-[#B8FF65]/90">{FILE_02_DATA.auditStamp}</p>
        <p className="text-xs leading-relaxed text-[#8E96A4]">{FILE_02_DATA.footnote}</p>
      </div>
    </div>
  );
};

const File03Exhibit: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAECEF]/10">
          <span className="font-mono text-xs text-[#8E96A4]">RELAY STATION TIMEZONE TABLE</span>
          <span className="font-mono text-xs text-[#8E96A4]">REF: UTC</span>
        </div>

        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {FILE_03_DATA.stations.map((st) => (
            <div
              key={st.name}
              className="px-3.5 py-2.5 rounded-md bg-[#12151B] border border-[#EAECEF]/10"
            >
              <div className="font-mono text-xs font-semibold text-[#EAECEF]">{st.name}</div>
              <div
                className={`font-mono text-xs mt-1 tabular-nums ${
                  st.note ? 'text-[#B8FF65]' : 'text-[#8E96A4]'
                }`}
              >
                {st.offsetLabel}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#EAECEF]/85 bg-[#12151B] px-4 py-3 rounded-md border border-[#EAECEF]/10">
          {FILE_03_DATA.patchNote}
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between pb-3 border-b border-[#EAECEF]/10">
          <span className="font-mono text-xs text-[#8E96A4]">INTERCEPTED EVENT LOGS (UNSORTED)</span>
          <span className="font-mono text-xs text-[#8E96A4] tabular-nums">7 RECORDS</span>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#EAECEF]/10 text-[#8E96A4] text-[11px]">
                <th className="py-2.5 pr-3 font-medium">ID</th>
                <th className="py-2.5 pr-3 font-medium">STATION</th>
                <th className="py-2.5 pr-3 font-medium">LOCAL RECORDED TIME</th>
                <th className="py-2.5 font-medium">EVENT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAECEF]/6">
              {FILE_03_DATA.logs.map((log) => (
                <tr key={log.id} className="hover:bg-[#EAECEF]/[0.02]">
                  <td className="py-2.5 pr-3 text-[#8E96A4] tabular-nums whitespace-nowrap">
                    {log.id}
                  </td>
                  <td className="py-2.5 pr-3 text-[#EAECEF] font-medium whitespace-nowrap">
                    {log.station}
                  </td>
                  <td className="py-2.5 pr-3 text-[#B8FF65] tabular-nums whitespace-nowrap">
                    {log.localTimestamp}
                  </td>
                  <td className="py-2.5 text-[#8E96A4] whitespace-nowrap">{log.event}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-4 rounded-md bg-[#12151B] border border-[#B8FF65]/20">
        <div className="font-mono text-[11px] text-[#B8FF65] mb-1.5">EXTRACTION SPECIFICATION</div>
        <p className="text-xs sm:text-sm leading-relaxed text-[#EAECEF]">
          {FILE_03_DATA.extractionRule}
        </p>
      </div>
    </div>
  );
};

const File04Exhibit: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAECEF]/10">
          <span className="font-mono text-xs text-[#8E96A4]">DECODED SPECIMENS · 5 RECORDS</span>
          <span className="font-mono text-xs text-[#8E96A4]">READING ORDER: LEFT → RIGHT</span>
        </div>

        <div className="mt-4 space-y-3">
          {FILE_04_DATA.examples.map((ex) => (
            <div
              key={ex.word}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-md bg-[#12151B] border border-[#EAECEF]/8"
            >
              <div className="flex flex-wrap items-center gap-2">
                {ex.glyphs.map((g, idx) => (
                  <GlyphSVG key={`${ex.word}-${idx}`} glyph={g} size={46} />
                ))}
              </div>
              <div className="flex items-center gap-3 self-end sm:self-center">
                <span className="font-mono text-xs text-[#8E96A4]">=</span>
                <span className="font-mono text-lg font-semibold tracking-[0.22em] text-[#EAECEF]">
                  {ex.word}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#EAECEF]/10">
        <div className="font-mono text-xs text-[#B8FF65] mb-4">
          TARGET INSCRIPTION · DECODE 6-LETTER WORD
        </div>
        <div className="p-5 rounded-md bg-[#12151B] border border-[#B8FF65]/25 flex flex-wrap items-center justify-center gap-3">
          {FILE_04_DATA.targetGlyphs.map((g, idx) => (
            <GlyphSVG
              key={`target-${idx}`}
              glyph={g}
              size={56}
              highlight
              indexLabel={`0${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#8E96A4] pt-2 border-t border-[#EAECEF]/8">
        {FILE_04_DATA.footnote}
      </p>
    </div>
  );
};

const File05Exhibit: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="p-4 rounded-md bg-[#12151B] border border-[#EAECEF]/12">
        <div className="font-mono text-[11px] text-[#B8FF65] mb-2.5">
          INVESTIGATION CONDITIONS · READ CAREFULLY
        </div>
        <ul className="space-y-1.5 text-xs sm:text-sm text-[#EAECEF]/90 leading-relaxed">
          {FILE_05_DATA.rules.map((rule, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-[#8E96A4] tabular-nums pt-0.5">
                0{idx + 1}.
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex items-center justify-between pb-3 border-b border-[#EAECEF]/10">
          <span className="font-mono text-xs text-[#8E96A4]">SWORN TESTIMONIES · 5 SUBJECTS</span>
          <span className="font-mono text-xs text-[#8E96A4] tabular-nums">10 STATEMENTS</span>
        </div>

        <div className="mt-4 space-y-3">
          {FILE_05_DATA.suspects.map((suspect) => (
            <div
              key={suspect.name}
              className="p-4 rounded-md bg-[#12151B] border border-[#EAECEF]/10 space-y-2.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-sm font-bold text-[#EAECEF] tracking-wider">
                  {suspect.name}
                </span>
                <span className="text-[#8E96A4] text-xs" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-[#8E96A4]">{suspect.role}</span>
              </div>

              <div className="space-y-1.5 text-xs sm:text-sm text-[#EAECEF]/90 leading-relaxed">
                <p className="flex items-start gap-2">
                  <span className="font-mono text-xs text-[#B8FF65] shrink-0 pt-0.5">①</span>
                  <span>&ldquo;{suspect.statements[0]}&rdquo;</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="font-mono text-xs text-[#8E96A4] shrink-0 pt-0.5">②</span>
                  <span>&ldquo;{suspect.statements[1]}&rdquo;</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const File06Exhibit: React.FC = () => {
  const sample = FILE_06_DATA.calibrationSample;
  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAECEF]/10">
          <span className="font-mono text-xs text-[#B8FF65]">
            ENCRYPTED SIGNAL · 6-COLUMN CIPHERTEXT
          </span>
          <span className="font-mono text-xs text-[#8E96A4]">REQUIRES FILE 01–04 KEYS</span>
        </div>

        <div className="mt-4 grid grid-cols-6 gap-2 sm:gap-3">
          {FILE_06_DATA.ciphertext.map((char, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center py-3.5 rounded-md bg-[#12151B] border border-[#B8FF65]/25"
            >
              <span className="font-mono text-[10px] text-[#8E96A4] tabular-nums mb-1">
                C{idx + 1}
              </span>
              <span className="font-mono text-2xl font-bold text-[#EAECEF]">{char}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="pb-3 border-b border-[#EAECEF]/10">
          <span className="font-mono text-xs text-[#8E96A4]">
            INVERSION MATRIX · APPLY TO PRIOR KEYS (COLUMNS 1–6)
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          {FILE_06_DATA.tracks.map((track) => (
            <div
              key={track.code}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-3.5 rounded-md bg-[#12151B] border border-[#EAECEF]/10"
            >
              <div className="flex items-center gap-2.5 shrink-0 sm:w-44">
                <span className="font-mono text-xs font-semibold text-[#B8FF65]">{track.code}</span>
                <span className="text-[#8E96A4] text-xs" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-xs text-[#8E96A4]">{track.sourceFile}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#EAECEF]/90 leading-relaxed">
                {track.directive}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-md bg-[#12151B] border border-[#EAECEF]/12 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#8E96A4]">
            VERIFICATION VECTOR · SINGLE-COLUMN OPERATION EXAMPLE
          </span>
          <span className="font-mono text-xs text-[#EAECEF]">
            CIPHER: {sample.cipherLetter} ({sample.cipherValue})
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
          {sample.entries.map((e) => (
            <div key={e.label} className="p-2.5 rounded bg-[#0C0E12] border border-[#EAECEF]/8">
              <div className="text-[10px] text-[#8E96A4]">{e.label}</div>
              <div className="mt-1 text-[#EAECEF]">
                {e.example} → <span className="text-[#B8FF65] font-semibold">{e.value}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="font-mono text-xs text-[#EAECEF]/85 pt-2 border-t border-[#EAECEF]/8 space-y-1">
          <div>
            TOTAL SHIFT = 3 + 3 + 5 + 3 ={' '}
            <span className="text-[#B8FF65] font-semibold">{sample.totalShift}</span>
          </div>
          <div>RESULT = {sample.resultCalc}</div>
        </div>
      </div>
    </div>
  );
};

const File07Exhibit: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="p-4 rounded-md bg-[#12151B] border border-[#B8FF65]/25 space-y-2">
        <div className="font-mono text-[11px] text-[#B8FF65]">
          OMEGA ASSEMBLY PROTOCOL · ALL 6 KEYS REQUIRED
        </div>
        <p className="text-xs sm:text-sm leading-relaxed text-[#EAECEF]">
          {FILE_07_DATA.orderingDirective}
        </p>
        <p className="font-mono text-xs text-[#8E96A4] pt-1">{FILE_07_DATA.arithmeticLegend}</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {FILE_07_DATA.chambers.map((chamber) => (
          <div
            key={chamber.id}
            className="p-4 sm:p-5 rounded-md bg-[#12151B] border border-[#EAECEF]/12 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#EAECEF]/8">
              <span className="font-mono text-sm font-bold text-[#EAECEF] tracking-wider">
                {chamber.label}
              </span>
              <span className="font-mono text-xs text-[#B8FF65]">{chamber.protocol}</span>
            </div>

            {chamber.mode === 'glyph' && chamber.glyphs && (
              <div className="flex flex-wrap items-center gap-3">
                {chamber.glyphs.map((g, idx) => (
                  <GlyphSVG
                    key={`${chamber.id}-g-${idx}`}
                    glyph={g}
                    size={54}
                    highlight
                    indexLabel={`0${idx + 1}`}
                  />
                ))}
              </div>
            )}

            {chamber.mode === 'text' && chamber.letters && (
              <div className="grid grid-cols-6 gap-2 max-w-md">
                {chamber.letters.map((ch, idx) => (
                  <div
                    key={`${chamber.id}-t-${idx}`}
                    className="flex flex-col items-center py-2.5 rounded bg-[#0C0E12] border border-[#EAECEF]/12"
                  >
                    <span className="font-mono text-[10px] text-[#8E96A4] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-xl font-bold text-[#EAECEF] mt-0.5">{ch}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
