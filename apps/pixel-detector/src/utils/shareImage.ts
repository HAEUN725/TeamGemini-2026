import { GradeId, GradeInfo, TestResult } from '../types/game';
import { analyzeStrengths } from './challenges';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawPixelMatrix(
  ctx: CanvasRenderingContext2D,
  grid: string[],
  palette: Record<string, string>,
  originX: number,
  originY: number,
  pixelSize: number
) {
  grid.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      const color = palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(originX + c * pixelSize, originY + r * pixelSize, pixelSize, pixelSize);
    }
  });
}

const CHARACTER_SPRITES: Record<GradeId, { grid: string[]; palette: Record<string, string> }> = {
  microscope: {
    grid: [
      '....BBBB....',
      '..BBLLLLBB..',
      '.BPPWWWWPPB.',
      '.BPWBBBBWPB.',
      'BBPWBLLBWPBB',
      'BBPWBLLBWPBB',
      '.BPWBBBBWPB.',
      '.BPPWWWWPPB.',
      '..BBPPPPBB..',
      '....B..B....',
      '..BBBBBBBB..',
      '.BCCCCCCCCB.',
    ],
    palette: {
      B: '#17171B',
      P: '#6048FF',
      L: '#C9FF64',
      W: '#FFFFFF',
      C: '#E5E5EB',
    },
  },
  artisan: {
    grid: [
      '............',
      '..BBBBBBBB..',
      '.BWWWWWWWWB.',
      'BWWPPPPPPWWB',
      'BWPWWBBWWPWB',
      'BWPWBLBBWPWB',
      'BWPWBBBBWPWB',
      'BWPWWBBWWPWB',
      'BWWPPPPPPWWB',
      '.BWWWWWWWWB.',
      '..BBBBBBBB..',
      '............',
    ],
    palette: {
      B: '#17171B',
      P: '#6048FF',
      L: '#C9FF64',
      W: '#FFFFFF',
    },
  },
  eyeball: {
    grid: [
      '..BBBBBBBB..',
      '.BWWWWWWWWB.',
      'BWLLWWWWPPWB',
      'BWLLWWWWPPWB',
      'BWWWWWWWWWWB',
      'BWWBWWWWBWWB',
      'BWWWWWWWWWWB',
      'BWRRWWWWWWWB',
      '.BWWWWWWWWB.',
      '..BBWWWWBB..',
      '....BBBB....',
      '............',
    ],
    palette: {
      B: '#17171B',
      P: '#6048FF',
      L: '#C9FF64',
      R: '#FF5263',
      W: '#FFFFFF',
    },
  },
  vibe: {
    grid: [
      '.BB.........',
      '.BLB........',
      '.BWLBB......',
      '.BWWLLBB....',
      '.BWBWWLLBB..',
      '.BWWWWWWLLB.',
      '.BWBWWWWWWB.',
      '.BWWWBWWWWB.',
      '.BWBWWWWWWB.',
      '.BWWWWWWWWB.',
      '.BBBBBBBBBB.',
      '............',
    ],
    palette: {
      B: '#17171B',
      L: '#C9FF64',
      W: '#FFFFFF',
    },
  },
  reconcile: {
    grid: [
      '..BBBBBBBB..',
      '.BWWWWWWWWB.',
      'BWWWWWWWWWWB',
      'BWRRWWWWRRWB',
      'BWRRWWWWRRWB',
      'BWWWWWWWWWWB',
      'BWWWWBBWWWWB',
      '.BWWWWWWWWB.',
      '..BWBWWBWB..',
      '..BWBWWBWB..',
      '..BBBBBBBB..',
      '............',
    ],
    palette: {
      B: '#17171B',
      R: '#FF5263',
      W: '#FFFFFF',
    },
  },
};

export async function generateResultCardDataUrl(
  totalScore: number,
  grade: GradeInfo,
  results: TestResult[],
  siteUrl: string
): Promise<string> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system fonts if font loading fails
    }
  }

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context unavailable');
  }

  // 1. Background canvas (#F8F9FC) + subtle dot grid
  ctx.fillStyle = '#F8F9FC';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#D8DAE6';
  for (let y = 30; y < height; y += 30) {
    for (let x = 30; x < width; x += 30) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // 2. Main card frame
  const cardX = 64;
  const cardY = 64;
  const cardW = width - 128;
  const cardH = height - 128;

  ctx.save();
  ctx.shadowColor = 'rgba(23, 23, 27, 0.08)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.strokeStyle = '#E5E5EB';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Registration corner marks inside card
  const m = 34;
  ctx.strokeStyle = '#6048FF';
  ctx.lineWidth = 3;
  const corners = [
    [cardX + m, cardY + m, 1, 1],
    [cardX + cardW - m, cardY + m, -1, 1],
    [cardX + m, cardY + cardH - m, 1, -1],
    [cardX + cardW - m, cardY + cardH - m, -1, -1],
  ];
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 18);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 18, cy);
    ctx.stroke();
  });

  // 3. Header brand label
  ctx.fillStyle = '#6048FF';
  ctx.font = '800 26px "Outfit", "Noto Sans KR", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HUMAN PIXEL DETECTOR', width / 2, 146);

  ctx.fillStyle = '#5F6170';
  ctx.font = '600 22px "Noto Sans KR", sans-serif';
  ctx.fillText('인간 픽셀 감별사 테스트 결과 리포트', width / 2, 184);

  // Divider line
  ctx.strokeStyle = '#E5E5EB';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + 64, 220);
  ctx.lineTo(cardX + cardW - 64, 220);
  ctx.stroke();

  // 4. Pixel character badge
  const charBoxSize = 180;
  const charBoxX = width / 2 - charBoxSize / 2;
  const charBoxY = 256;

  drawRoundedRect(ctx, charBoxX, charBoxY, charBoxSize, charBoxSize, 28);
  ctx.fillStyle = '#F8F9FC';
  ctx.fill();
  ctx.strokeStyle = '#E5E5EB';
  ctx.lineWidth = 2;
  ctx.stroke();

  const sprite = CHARACTER_SPRITES[grade.id];
  const pxSize = 11;
  const spriteDim = 12 * pxSize;
  drawPixelMatrix(
    ctx,
    sprite.grid,
    sprite.palette,
    Math.round(width / 2 - spriteDim / 2),
    Math.round(charBoxY + (charBoxSize - spriteDim) / 2),
    pxSize
  );

  // 5. Giant score display (dynamically measured so 0, 86, and 100 all center cleanly)
  const scoreStr = `${totalScore}`;
  const denomStr = ' / 100';
  ctx.font = '900 132px "JetBrains Mono", "Outfit", monospace';
  const scoreW = ctx.measureText(scoreStr).width;
  ctx.font = '700 44px "JetBrains Mono", "Outfit", monospace';
  const denomW = ctx.measureText(denomStr).width;
  const totalScoreBlockW = scoreW + denomW;
  const scoreStartX = width / 2 - totalScoreBlockW / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#17171B';
  ctx.font = '900 132px "JetBrains Mono", "Outfit", monospace';
  ctx.fillText(scoreStr, scoreStartX, 560);

  ctx.fillStyle = '#8B8E9E';
  ctx.font = '700 44px "JetBrains Mono", "Outfit", monospace';
  ctx.fillText(denomStr, scoreStartX + scoreW, 556);

  // 6. Grade title highlight block
  ctx.textAlign = 'center';
  const gradeLabel = `${grade.title} ${grade.emoji}`;
  ctx.font = '800 40px "Noto Sans KR", sans-serif';
  const measuredW = ctx.measureText(gradeLabel).width;
  const badgeW = Math.min(cardW - 140, measuredW + 72);
  const badgeH = 74;
  const badgeX = width / 2 - badgeW / 2;
  const badgeY = 594;

  drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 16);
  ctx.fillStyle = grade.accentBg;
  ctx.fill();

  ctx.fillStyle = grade.accentText;
  ctx.fillText(gradeLabel, width / 2, badgeY + 51);

  // Description copy
  ctx.fillStyle = '#17171B';
  ctx.font = '700 28px "Noto Sans KR", sans-serif';
  ctx.fillText(`"${grade.description}"`, width / 2, 720);

  // 7. 5-Test Score Breakdown Bars
  const barSectionX = cardX + 76;
  const barSectionW = cardW - 152;
  const startY = 788;
  const rowHeight = 64;

  results.forEach((item, idx) => {
    const y = startY + idx * rowHeight;
    // Label
    ctx.textAlign = 'left';
    ctx.fillStyle = '#17171B';
    ctx.font = '700 24px "Noto Sans KR", sans-serif';
    ctx.fillText(`0${idx + 1}  ${item.label}`, barSectionX, y);

    // Score value
    ctx.textAlign = 'right';
    ctx.fillStyle = item.score === 20 ? '#6048FF' : item.score === 0 ? '#FF5263' : '#17171B';
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillText(`${item.score} / 20`, barSectionX + barSectionW, y);

    // Track
    const trackY = y + 14;
    const trackH = 14;
    drawRoundedRect(ctx, barSectionX, trackY, barSectionW, trackH, 7);
    ctx.fillStyle = '#EEF0F6';
    ctx.fill();

    // Fill
    const ratio = Math.max(0, Math.min(1, item.score / item.maxScore));
    if (ratio > 0) {
      drawRoundedRect(ctx, barSectionX, trackY, Math.max(14, barSectionW * ratio), trackH, 7);
      ctx.fillStyle = item.score >= 16 ? '#6048FF' : item.score >= 7 ? '#17171B' : '#FF5263';
      ctx.fill();
    }
  });

  // 8. Strongest / Weakest summary strip
  const { strongest, weakest } = analyzeStrengths(results);
  const summaryY = 1126;
  ctx.strokeStyle = '#E5E5EB';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(barSectionX, summaryY - 18);
  ctx.lineTo(barSectionX + barSectionW, summaryY - 18);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#5F6170';
  ctx.font = '600 20px "Noto Sans KR", sans-serif';
  ctx.fillText('가장 잘한 영역', barSectionX, summaryY + 14);
  ctx.fillStyle = '#17171B';
  ctx.font = '700 24px "Noto Sans KR", sans-serif';
  ctx.fillText(strongest, barSectionX, summaryY + 50);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#5F6170';
  ctx.font = '600 20px "Noto Sans KR", sans-serif';
  ctx.fillText('가장 약한 영역', barSectionX + barSectionW, summaryY + 14);
  ctx.fillStyle = '#17171B';
  ctx.font = '700 24px "Noto Sans KR", sans-serif';
  ctx.fillText(weakest, barSectionX + barSectionW, summaryY + 50);

  // 9. Footer URL
  ctx.textAlign = 'center';
  ctx.fillStyle = '#5F6170';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  const cleanUrl = siteUrl.replace(/^https?:\/\//, '');
  ctx.fillText(cleanUrl, width / 2, cardY + cardH - 36);

  return canvas.toDataURL('image/png');
}

export async function downloadResultCard(
  totalScore: number,
  grade: GradeInfo,
  results: TestResult[],
  siteUrl: string
): Promise<void> {
  const dataUrl = await generateResultCardDataUrl(totalScore, grade, results, siteUrl);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `human-pixel-detector-${totalScore}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
