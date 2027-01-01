import { TestResult } from '../types/game';
import { GradeTier } from '../data/results';

export interface PosterRenderPayload {
  totalScore: number;
  grade: GradeTier;
  results: TestResult[];
  strongest: TestResult;
  weakest: TestResult;
  commentary: string;
  dateLabel: string;
}

/**
 * Wraps Korean + Latin text cleanly without ever chopping mid-sentence.
 * Falls back to character-level break only if a single token exceeds maxWidth.
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  const pushToken = (token: string) => {
    const candidate = current ? `${current} ${token}` : token;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
      return;
    }
    if (current) {
      lines.push(current);
      current = '';
    }
    // If single token itself is wider than maxWidth, break by character
    if (ctx.measureText(token).width > maxWidth) {
      let chunk = '';
      for (const ch of token) {
        if (ctx.measureText(chunk + ch).width <= maxWidth) {
          chunk += ch;
        } else {
          if (chunk) lines.push(chunk);
          chunk = ch;
        }
      }
      current = chunk;
    } else {
      current = token;
    }
  };

  for (const word of words) {
    pushToken(word);
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Draws single-line text, shrinking font size gently if it exceeds maxWidth
 * so text never clips or collides with adjacent columns.
 */
function drawFittedSingleLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  fontWeight: number,
  initialSize: number,
  minSize: number,
  fontFamily: string
) {
  let size = initialSize;
  ctx.font = `${fontWeight} ${size}px ${fontFamily}`;
  while (size > minSize && ctx.measureText(text).width > maxWidth) {
    size -= 1;
    ctx.font = `${fontWeight} ${size}px ${fontFamily}`;
  }
  ctx.fillText(text, x, y);
  return ctx.measureText(text).width;
}

/**
 * Generates an editorial Swiss-poster style 1080x1350px PNG canvas
 * with strictly verified non-overlapping vertical layout bands.
 */
export function renderResultPosterCanvas(payload: PosterRenderPayload): HTMLCanvasElement {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const { totalScore, grade, results, strongest, weakest, commentary, dateLabel } = payload;

  const M = 64; // Outer margin -> inner frame is x: 64..1016 (width 952), y: 64..1286 (height 1222)
  const PAD = 38; // Horizontal inner padding -> content x: 102..978 (width 876)
  const LEFT = M + PAD;
  const RIGHT = W - M - PAD;
  const CONTENT_W = RIGHT - LEFT;

  // 1. Background & Architectural Grid
  ctx.fillStyle = '#0A0A0A';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
  ctx.lineWidth = 1;
  for (let x = 72; x < W; x += 72) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 72; y < H; y += 72) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Outer Frame
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(M, M, W - M * 2, H - M * 2);

  // Top Neon Lime Accent Bar
  ctx.fillStyle = '#CCFF00';
  ctx.fillRect(M, M, W - M * 2, 10);

  // =========================================================================
  // BAND 1: HEADER (y: 74 .. 154)
  // =========================================================================
  ctx.fillStyle = '#A3A3A3';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText('DESIGN SENSE TEST 03', LEFT, 122);

  ctx.fillStyle = '#CCFF00';
  ctx.textAlign = 'right';
  ctx.fillText('EXPERT MODE · REPORT', RIGHT, 122);
  ctx.textAlign = 'left';

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(M, 152);
  ctx.lineTo(W - M, 152);
  ctx.stroke();

  // =========================================================================
  // BAND 2: GRADE RANK STAMP & GRADE TITLE ON TOP (y: 152 .. 308)
  // =========================================================================
  ctx.fillStyle = '#CCFF00';
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.fillText(`ASSIGNED GRADE · ${grade.englishTag}`, LEFT, 192);

  const rankBoxW = grade.rank.length > 1 ? 108 : 88;
  const rankBoxH = 82;
  const rankBoxY = 208;
  ctx.fillStyle = '#CCFF00';
  ctx.fillRect(LEFT, rankBoxY, rankBoxW, rankBoxH);

  ctx.fillStyle = '#0A0A0A';
  ctx.font = '800 46px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(grade.rank, LEFT + rankBoxW / 2, rankBoxY + 57);
  ctx.textAlign = 'left';

  const titleStartX = LEFT + rankBoxW + 24;
  ctx.fillStyle = '#FFFFFF';
  drawFittedSingleLine(
    ctx,
    grade.title,
    titleStartX,
    rankBoxY + 46,
    CONTENT_W - rankBoxW - 24,
    800,
    46,
    28,
    '"Noto Sans KR", "Plus Jakarta Sans", sans-serif'
  );

  ctx.fillStyle = '#8A8A8A';
  ctx.font = '500 19px "JetBrains Mono", monospace';
  ctx.fillText(`${grade.rangeLabel} 구간`, titleStartX, rankBoxY + 78);

  // Subtle hairline between Grade and Score
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.beginPath();
  ctx.moveTo(LEFT, 312);
  ctx.lineTo(RIGHT, 312);
  ctx.stroke();

  // =========================================================================
  // BAND 3: TOTAL SCORE DIRECTLY UNDERNEATH GRADE + EQUALIZER (y: 312 .. 476)
  // =========================================================================
  ctx.fillStyle = '#737373';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText('TOTAL SCORE', LEFT, 348);

  // Right Equalizer Box (x: 752 .. 978, y: 332 .. 464)
  const eqW = 226;
  const eqH = 132;
  const eqX = RIGHT - eqW;
  const eqY = 332;

  ctx.fillStyle = '#141414';
  ctx.fillRect(eqX, eqY, eqW, eqH);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.strokeRect(eqX, eqY, eqW, eqH);

  results.forEach((res, idx) => {
    const barW = 22;
    const barX = eqX + 26 + idx * 38;
    const maxBarH = 76;
    const barH = Math.max(6, (res.score / 20) * maxBarH);
    const barTop = eqY + 20;
    const barY = barTop + maxBarH - barH;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(barX, barTop, barW, maxBarH);

    ctx.fillStyle = res.score >= 16 ? '#CCFF00' : res.score >= 12 ? '#3B82F6' : '#E5E5E5';
    ctx.fillRect(barX, barY, barW, barH);

    ctx.fillStyle = '#737373';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`0${idx + 1}`, barX + barW / 2, eqY + 116);
  });
  ctx.textAlign = 'left';

  // Big Score Numeral strictly left of Equalizer Box
  const scoreStr = String(totalScore).padStart(2, '0');
  const maxScoreAreaW = eqX - LEFT - 28;
  let scoreFontSize = totalScore === 100 ? 112 : 124;
  const slashText = '/ 100';
  let slashFontSize = 36;

  while (scoreFontSize > 86) {
    ctx.font = `800 ${scoreFontSize}px "Plus Jakarta Sans", "Noto Sans KR", sans-serif`;
    const sw = ctx.measureText(scoreStr).width;
    ctx.font = `600 ${slashFontSize}px "JetBrains Mono", monospace`;
    const slw = ctx.measureText(slashText).width;
    if (sw + 16 + slw <= maxScoreAreaW) break;
    scoreFontSize -= 4;
    slashFontSize = Math.max(26, Math.round(scoreFontSize * 0.28));
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 ${scoreFontSize}px "Plus Jakarta Sans", "Noto Sans KR", sans-serif`;
  const scoreBaselineY = 456;
  ctx.fillText(scoreStr, LEFT - 2, scoreBaselineY);
  const measuredScoreW = ctx.measureText(scoreStr).width;

  ctx.fillStyle = '#666666';
  ctx.font = `600 ${slashFontSize}px "JetBrains Mono", monospace`;
  ctx.fillText(slashText, LEFT + measuredScoreW + 14, scoreBaselineY - 4);

  // =========================================================================
  // BAND 4: FULL COMMENTARY (y: 484 .. 598)
  // =========================================================================
  let commentFontSize = 21;
  let commentLineH = 31;
  let commentLines: string[] = [];

  for (const candidateSize of [21, 19, 18, 17]) {
    commentFontSize = candidateSize;
    commentLineH = Math.round(candidateSize * 1.45);
    ctx.font = `400 ${commentFontSize}px "Noto Sans KR", sans-serif`;
    commentLines = wrapText(ctx, commentary, CONTENT_W);
    if (commentLines.length * commentLineH <= 96) {
      break;
    }
  }

  ctx.fillStyle = '#D4D4D4';
  ctx.font = `400 ${commentFontSize}px "Noto Sans KR", sans-serif`;
  const commentStartY = 508;
  commentLines.forEach((line, idx) => {
    ctx.fillText(line, LEFT, commentStartY + idx * commentLineH);
  });

  // Divider below commentary (guaranteed below last line)
  const diagDividerY = Math.max(604, commentStartY + (commentLines.length - 1) * commentLineH + 26);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(M, diagDividerY);
  ctx.lineTo(W - M, diagDividerY);
  ctx.stroke();

  // =========================================================================
  // BAND 4: 5-TEST DIAGNOSTIC BREAKDOWN (y: diagDividerY .. 1018)
  // =========================================================================
  const footerLineY = H - M - 76; // 1210
  const summaryTopY = footerLineY - 178; // 1032 (178px tall summary band -> zero overlap!)

  const breakdownHeaderY = diagDividerY + 38;
  ctx.fillStyle = '#737373';
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.fillText('DIAGNOSTIC BREAKDOWN', LEFT, breakdownHeaderY);

  const availableRowsH = summaryTopY - (breakdownHeaderY + 26) - 18;
  const rowStep = Math.floor(availableRowsH / 5); // ~69-74px per row

  results.forEach((res, idx) => {
    const rowTextY = breakdownHeaderY + 46 + idx * rowStep;

    // 1. Index
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '600 17px "JetBrains Mono", monospace';
    ctx.fillText(`0${idx + 1}`, LEFT, rowTextY);

    // 2. Score (right-aligned first so we know exact remaining width)
    const scoreLabel = `${res.score} / 20`;
    ctx.fillStyle = res.score >= 16 ? '#CCFF00' : '#FFFFFF';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(scoreLabel, RIGHT, rowTextY);
    const scoreLabelW = ctx.measureText(scoreLabel).width;
    ctx.textAlign = 'left';

    // 3. Title + Skill Name with guaranteed gap (never overlaps!)
    const titleX = LEFT + 44;
    const maxTitleAndSkillW = RIGHT - scoreLabelW - 24 - titleX;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 21px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    ctx.fillText(res.title, titleX, rowTextY);
    const titleW = ctx.measureText(res.title).width;

    const skillX = titleX + titleW + 16;
    const remainingForSkill = titleX + maxTitleAndSkillW - skillX;
    if (remainingForSkill > 60) {
      ctx.fillStyle = '#8A8A8A';
      drawFittedSingleLine(
        ctx,
        `· ${res.skillName}`,
        skillX,
        rowTextY,
        remainingForSkill,
        400,
        18,
        14,
        '"Noto Sans KR", sans-serif'
      );
    }

    // 4. Progress Bar Track
    const barY = rowTextY + 15;
    ctx.fillStyle = '#1E1E1E';
    ctx.fillRect(LEFT, barY, CONTENT_W, 9);

    const fillW = Math.max(4, (res.score / 20) * CONTENT_W);
    ctx.fillStyle = res.score >= 16 ? '#CCFF00' : res.score >= 12 ? '#2563EB' : '#D4D4D4';
    ctx.fillRect(LEFT, barY, fillW, 9);
  });

  // =========================================================================
  // BAND 5: STRONGEST / NEEDS WORK (y: 1032 .. 1210 -> 178px tall)
  // =========================================================================
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(M, summaryTopY);
  ctx.lineTo(W - M, summaryTopY);
  ctx.stroke();

  const midX = M + (W - M * 2) / 2;
  ctx.beginPath();
  ctx.moveTo(midX, summaryTopY);
  ctx.lineTo(midX, footerLineY);
  ctx.stroke();

  const halfColMaxW = midX - LEFT - 28;

  // Left Column: Strongest
  ctx.fillStyle = '#CCFF00';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText('STRONGEST · 최고 역량', LEFT, summaryTopY + 44);

  ctx.fillStyle = '#FFFFFF';
  drawFittedSingleLine(
    ctx,
    strongest.skillName,
    LEFT,
    summaryTopY + 94,
    halfColMaxW,
    700,
    28,
    20,
    '"Noto Sans KR", sans-serif'
  );

  ctx.fillStyle = '#9A9A9A';
  drawFittedSingleLine(
    ctx,
    `${strongest.title} (${strongest.score}/20)`,
    LEFT,
    summaryTopY + 134,
    halfColMaxW,
    500,
    18,
    14,
    '"JetBrains Mono", monospace'
  );

  // Right Column: Needs Work
  const rightColX = midX + PAD;
  const rightColMaxW = RIGHT - rightColX;

  ctx.fillStyle = '#60A5FA';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText('NEEDS WORK · 보완 필요', rightColX, summaryTopY + 44);

  ctx.fillStyle = '#FFFFFF';
  drawFittedSingleLine(
    ctx,
    weakest.skillName,
    rightColX,
    summaryTopY + 94,
    rightColMaxW,
    700,
    28,
    20,
    '"Noto Sans KR", sans-serif'
  );

  ctx.fillStyle = '#9A9A9A';
  drawFittedSingleLine(
    ctx,
    `${weakest.title} (${weakest.score}/20)`,
    rightColX,
    summaryTopY + 134,
    rightColMaxW,
    500,
    18,
    14,
    '"JetBrains Mono", monospace'
  );

  // =========================================================================
  // BAND 6: BOTTOM FOOTER (y: 1210 .. 1286)
  // =========================================================================
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(M, footerLineY);
  ctx.lineTo(W - M, footerLineY);
  ctx.stroke();

  ctx.fillStyle = '#737373';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.fillText('DESIGN LAB VERIFIED · 5 PRACTICAL TRIALS', LEFT, footerLineY + 46);

  ctx.textAlign = 'right';
  ctx.fillText(dateLabel, RIGHT, footerLineY + 46);
  ctx.textAlign = 'left';

  return canvas;
}

export function downloadPosterPng(canvas: HTMLCanvasElement, score: number): void {
  const filename = `design-sense-test-03-${score}pt.png`;
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}
