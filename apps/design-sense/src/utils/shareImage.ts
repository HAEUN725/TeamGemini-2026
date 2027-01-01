import { TestId, TestResultRecord } from '../types/game';
import { getGradeForScore, TEST_CATALOG } from './scoring';

/**
 * Renders a crisp Swiss Editorial Result Poster at exact 1080x1350px resolution
 * and returns a PNG data URL + Blob for saving or native sharing.
 */
export async function generateResultPosterPng(
  totalScore: number,
  results: Partial<Record<TestId, TestResultRecord>>,
  siteUrl: string
): Promise<{ dataUrl: string; blob: Blob | null }> {
  if (typeof document !== 'undefined' && document.fonts) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system sans
    }
  }

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return { dataUrl: '', blob: null };
  }

  const grade = getGradeForScore(totalScore);
  const pad = 80;

  // 1. Warm Ivory Background (#F7F6F2)
  ctx.fillStyle = '#F7F6F2';
  ctx.fillRect(0, 0, width, height);

  // Subtle Swiss outer frame border
  ctx.strokeStyle = '#DFDDD4';
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, width - 80, height - 80);

  // 2. Top Header Row
  ctx.fillStyle = '#171717';
  ctx.font = '700 26px "Plus Jakarta Sans", "Pretendard Variable", sans-serif';
  ctx.textBaseline = 'top';
  ctx.fillText('DESIGN SENSE TEST', pad, 86);

  ctx.fillStyle = '#5C5A54';
  ctx.font = '500 22px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('VISUAL PERCEPTION REPORT', width - pad, 88);
  ctx.textAlign = 'left';

  // Top Hairline
  ctx.strokeStyle = '#171717';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, 138);
  ctx.lineTo(width - pad, 138);
  ctx.stroke();

  // 3. Kicker & Giant Score
  ctx.fillStyle = '#5C5A54';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('YOUR DESIGN SENSE', pad, 178);

  // Giant Score Number
  ctx.fillStyle = '#171717';
  ctx.font = '800 230px "Plus Jakarta Sans", sans-serif';
  const scoreStr = String(totalScore);
  ctx.fillText(scoreStr, pad - 8, 210);
  const scoreWidth = ctx.measureText(scoreStr).width;

  ctx.fillStyle = '#5C5A54';
  ctx.font = '600 44px "IBM Plex Mono", monospace';
  ctx.fillText('/ 100', pad + scoreWidth + 14, 368);

  // Right-side Cobalt Grade Stamp Block
  const stampW = 220;
  const stampH = 220;
  const stampX = width - pad - stampW;
  const stampY = 205;

  ctx.fillStyle = '#345BFF';
  ctx.fillRect(stampX, stampY, stampW, stampH);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 20px "IBM Plex Mono", monospace';
  ctx.fillText('GRADE', stampX + 24, stampY + 24);

  ctx.font = '800 124px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(grade.tier, stampX + stampW / 2, stampY + 62);
  ctx.textAlign = 'left';

  // 4. Grade Title & Quote Block
  ctx.strokeStyle = '#DFDDD4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, 474);
  ctx.lineTo(width - pad, 474);
  ctx.stroke();

  ctx.fillStyle = '#345BFF';
  ctx.font = '700 38px "Pretendard Variable", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${grade.tier} — ${grade.title}`, pad, 508);

  ctx.fillStyle = '#171717';
  ctx.font = '600 30px "Pretendard Variable", sans-serif';
  ctx.fillText(`“${grade.quote}”`, pad, 566);

  // 5. 5-Test Breakdown Bar Chart
  ctx.strokeStyle = '#DFDDD4';
  ctx.beginPath();
  ctx.moveTo(pad, 636);
  ctx.lineTo(width - pad, 636);
  ctx.stroke();

  ctx.fillStyle = '#5C5A54';
  ctx.font = '600 20px "IBM Plex Mono", monospace';
  ctx.fillText('DISCIPLINE BREAKDOWN (EACH / 20 PTS)', pad, 668);

  const startY = 724;
  const rowGap = 92;
  const barLeft = pad;
  const barFullWidth = width - pad * 2;

  TEST_CATALOG.forEach((meta, idx) => {
    const y = startY + idx * rowGap;
    const itemScore = results[meta.id]?.score ?? 0;
    const ratio = Math.max(0, Math.min(1, itemScore / 20));

    // Label Row
    ctx.fillStyle = '#171717';
    ctx.font = '700 23px "Plus Jakarta Sans", "Pretendard Variable", sans-serif';
    ctx.fillText(`0${meta.index}  ${meta.titleEn}`, barLeft, y);

    ctx.fillStyle = '#5C5A54';
    ctx.font = '500 21px "Pretendard Variable", sans-serif';
    ctx.fillText(meta.titleKo, barLeft + 330, y + 1);

    ctx.fillStyle = '#171717';
    ctx.font = '600 24px "IBM Plex Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${String(itemScore).padStart(2, '0')} / 20`, width - pad, y);
    ctx.textAlign = 'left';

    // Track
    const trackY = y + 40;
    const trackH = 18;
    ctx.fillStyle = '#E6E4DC';
    ctx.fillRect(barLeft, trackY, barFullWidth, trackH);

    // Fill
    ctx.fillStyle = itemScore >= 17 ? '#345BFF' : '#171717';
    ctx.fillRect(barLeft, trackY, Math.max(6, barFullWidth * ratio), trackH);
  });

  // 6. Footer Row with Site URL & Disclaimer
  ctx.strokeStyle = '#171717';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, 1212);
  ctx.lineTo(width - pad, 1212);
  ctx.stroke();

  const cleanHost = siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
  ctx.fillStyle = '#171717';
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillText(cleanHost || 'design-sense-test.app', pad, 1240, (width - 2 * pad) * 0.52);

  ctx.fillStyle = '#5C5A54';
  ctx.font = '400 18px "Pretendard Variable", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('당신의 디자인 감각은 몇 점? · 5 Interactive Experiments', width - pad, 1243);
  ctx.textAlign = 'left';

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png')
  );

  return { dataUrl, blob };
}
