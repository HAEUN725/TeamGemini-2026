import { GradeInfo, TestScoreRecord } from '../types/game';

/**
 * Generates a high-resolution 1080x1350px Swiss editorial poster PNG
 * representing the user's DESIGN SENSE TEST 2: HARDCORE results.
 */
export async function generateResultPosterDataUrl(
  totalScore: number,
  grade: GradeInfo,
  results: TestScoreRecord[]
): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with available system fonts
    }
  }

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // 1. Background — crisp studio paper
  ctx.fillStyle = '#F5F6F8';
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural grid hairlines (6 columns)
  ctx.strokeStyle = 'rgba(10, 10, 11, 0.06)';
  ctx.lineWidth = 1;
  const margin = 72;
  const innerW = W - margin * 2;
  for (let i = 0; i <= 6; i++) {
    const x = Math.round(margin + (innerW / 6) * i) + 0.5;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 72; y < H; y += 90) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
    ctx.stroke();
  }

  // Outer frame lines
  ctx.strokeStyle = '#0A0A0B';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  // Top header band
  ctx.fillStyle = '#0A0A0B';
  ctx.fillRect(48, 48, W - 96, 84);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 26px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('DESIGN SENSE TEST 2', 84, 90);

  // Fluorescent lime accent tag block inside header
  ctx.fillStyle = '#C8FF2E';
  ctx.fillRect(W - 356, 68, 272, 44);
  ctx.fillStyle = '#0A0A0B';
  ctx.font = '700 20px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('HARDCORE EDITION', W - 220, 91);
  ctx.textAlign = 'left';

  // Subtitle
  ctx.fillStyle = '#525660';
  ctx.font = '600 28px "Noto Sans KR", sans-serif';
  ctx.fillText('당신의 디자인 감각은?', 84, 198);

  // Giant score display + Cobalt precision rule
  ctx.fillStyle = '#0A0A0B';
  ctx.font = '800 184px "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'alphabetic';
  const scoreStr = String(totalScore).padStart(2, '0');
  ctx.fillText(scoreStr, 78, 392);

  const scoreMetrics = ctx.measureText(scoreStr);
  ctx.fillStyle = '#1D4ED8';
  ctx.font = '600 54px "IBM Plex Mono", monospace';
  ctx.fillText('/ 100', 92 + scoreMetrics.width, 386);

  // Horizontal precision bar representing total score
  const barX = 84;
  const barY = 432;
  const barW = W - 168;
  const barH = 14;
  ctx.fillStyle = '#E2E4E8';
  ctx.fillRect(barX, barY, barW, barH);
  ctx.fillStyle = totalScore >= 90 ? '#1D4ED8' : '#0A0A0B';
  ctx.fillRect(barX, barY, Math.round((barW * totalScore) / 100), barH);

  // Tick marks at 40, 60, 70, 80, 90, 100
  [40, 60, 70, 80, 90].forEach((tick) => {
    const tx = barX + (barW * tick) / 100;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(tx, barY, 2, barH);
  });

  // Grade card block (flat Swiss editorial style)
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(84, 480, barW, 146);
  ctx.strokeStyle = '#0A0A0B';
  ctx.lineWidth = 2;
  ctx.strokeRect(84, 480, barW, 146);

  ctx.fillStyle = '#1D4ED8';
  ctx.font = '600 20px "IBM Plex Mono", monospace';
  ctx.textBaseline = 'top';
  ctx.fillText('DIAGNOSIS RANK', 114, 506);

  ctx.fillStyle = '#0A0A0B';
  ctx.font = '800 44px "Noto Sans KR", sans-serif';
  ctx.fillText(grade.title, 114, 540);

  // Module breakdown section
  ctx.fillStyle = '#525660';
  ctx.font = '600 20px "IBM Plex Mono", monospace';
  ctx.fillText('TEST BREAKDOWN (01 — 05)', 84, 676);

  const rowStartY = 720;
  const rowGap = 76;
  const displayNames: Record<string, string> = {
    colorMemory: '01  COLOR MEMORY',
    fontDetective: '02  FONT DETECTIVE',
    gridDetective: '03  GRID DETECTIVE',
    typographyRestoration: '04  TYPOGRAPHY',
    visualMemory: '05  VISUAL MEMORY',
  };

  results.forEach((item, index) => {
    const ry = rowStartY + index * rowGap;

    // Hairline divider
    ctx.strokeStyle = '#D1D5DB';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(84, ry + 58);
    ctx.lineTo(W - 84, ry + 58);
    ctx.stroke();

    // Label
    ctx.fillStyle = '#0A0A0B';
    ctx.font = '600 25px "IBM Plex Mono", monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(displayNames[item.key] || item.label, 84, ry + 24);

    // Inline progress bar
    const miniX = 500;
    const miniW = 340;
    const miniH = 12;
    ctx.fillStyle = '#E2E4E8';
    ctx.fillRect(miniX, ry + 18, miniW, miniH);
    ctx.fillStyle = item.score >= 16 ? '#1D4ED8' : '#0A0A0B';
    ctx.fillRect(miniX, ry + 18, Math.round((miniW * item.score) / 20), miniH);

    // Score figure
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0A0A0B';
    ctx.font = '700 28px "IBM Plex Mono", monospace';
    ctx.fillText(`${String(item.score).padStart(2, '0')} / 20`, W - 84, ry + 24);
    ctx.textAlign = 'left';
  });

  // Footer provocation block
  const footerY = 1132;
  ctx.fillStyle = '#0A0A0B';
  ctx.fillRect(84, footerY, barW, 134);

  ctx.fillStyle = '#C8FF2E';
  ctx.font = '700 26px "Noto Sans KR", sans-serif';
  ctx.textBaseline = 'top';
  ctx.fillText('“감각으로 디자인한다며?”', 116, footerY + 28);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 30px "Noto Sans KR", sans-serif';
  ctx.fillText('“이번엔 수치로 증명해 봐.”', 116, footerY + 68);

  // Small calibration corner mark
  ctx.fillStyle = '#9CA3AF';
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('1080×1350 LAB SHEET', W - 116, footerY + 82);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}

export async function downloadResultPosterPng(
  totalScore: number,
  grade: GradeInfo,
  results: TestScoreRecord[]
): Promise<string> {
  const dataUrl = await generateResultPosterDataUrl(totalScore, grade, results);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `design-sense-test-2-score-${totalScore}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return dataUrl;
}
