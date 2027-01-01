import { ENDING_PIXEL_GRIDS, ENDINGS, PIXEL_PALETTE } from '../data/endings';
import { EndingId, SavedRunState } from '../types/game';

function wrapKoreanText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

export function downloadResultCardPng(state: SavedRunState, endingId: EndingId): void {
  const ending = ENDINGS[endingId];
  const survivalDay = state.quitDay ?? state.day;

  const canvas = document.createElement('canvas');
  const W = 960;
  const H = 1160;
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Retro Desktop Dotted Background
  ctx.fillStyle = '#E6E2D8';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#C8C2B4';
  for (let y = 16; y < H; y += 24) {
    for (let x = 16; x < W; x += 24) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // 2. Main Retro Window Shadow & Frame
  const winX = 56;
  const winY = 56;
  const winW = W - 112;
  const winH = H - 112;

  ctx.fillStyle = '#141416';
  ctx.fillRect(winX + 10, winY + 10, winW, winH);

  ctx.fillStyle = '#F5F2EB';
  ctx.fillRect(winX, winY, winW, winH);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#141416';
  ctx.strokeRect(winX, winY, winW, winH);

  // 3. Window Title Bar
  ctx.fillStyle = '#0038FF';
  ctx.fillRect(winX + 2, winY + 2, winW - 4, 64);
  ctx.fillStyle = '#141416';
  ctx.fillRect(winX, winY + 66, winW, 4);

  ctx.fillStyle = '#16EF62';
  ctx.fillRect(winX + 24, winY + 22, 22, 22);
  ctx.strokeStyle = '#141416';
  ctx.lineWidth = 3;
  ctx.strokeRect(winX + 24, winY + 22, 22, 22);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 28px "Silkscreen", "IBM Plex Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText('DESIGNER SURVIVAL.exe', winX + 62, winY + 34);

  // Close box decoration
  ctx.fillStyle = '#EAE6DC';
  ctx.fillRect(winX + winW - 54, winY + 16, 34, 34);
  ctx.strokeRect(winX + winW - 54, winY + 16, 34, 34);
  ctx.fillStyle = '#141416';
  ctx.font = 'bold 22px monospace';
  ctx.fillText('X', winX + winW - 44, winY + 34);

  // 4. Pixel Art Ending Sprite Box + Ending Title
  const artBoxX = winX + 44;
  const artBoxY = winY + 104;
  const artBoxSize = 180;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(artBoxX, artBoxY, artBoxSize, artBoxSize);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#141416';
  ctx.strokeRect(artBoxX, artBoxY, artBoxSize, artBoxSize);

  const grid = ENDING_PIXEL_GRIDS[endingId];
  const cellPx = 12;
  const offsetX = artBoxX + (artBoxSize - 12 * cellPx) / 2;
  const offsetY = artBoxY + (artBoxSize - 12 * cellPx) / 2;

  grid.forEach((row, ry) => {
    row.split('').forEach((ch, rx) => {
      const hex = PIXEL_PALETTE[ch];
      if (hex) {
        ctx.fillStyle = hex;
        ctx.fillRect(offsetX + rx * cellPx, offsetY + ry * cellPx, cellPx, cellPx);
      }
    });
  });

  // Ending Header & Honorific right of Pixel Sprite
  const infoX = artBoxX + artBoxSize + 34;
  ctx.fillStyle = ending.accentHex;
  ctx.font = 'bold 20px "IBM Plex Mono", sans-serif';
  ctx.fillText(`ENDING #0${ending.number} · DAY ${survivalDay}`, infoX, artBoxY + 26);

  ctx.fillStyle = '#141416';
  ctx.font = 'bold 40px "IBM Plex Sans KR", sans-serif';
  ctx.fillText(ending.name, infoX, artBoxY + 80);

  ctx.fillStyle = '#3F3F46';
  ctx.font = '600 24px "IBM Plex Sans KR", sans-serif';
  ctx.fillText(`칭호: ${ending.honorific}`, infoX, artBoxY + 134);

  // 5. Survival Headline Banner
  const bannerY = artBoxY + artBoxSize + 34;
  ctx.fillStyle = '#141416';
  ctx.fillRect(winX + 44, bannerY, winW - 88, 78);

  ctx.fillStyle = '#16EF62';
  ctx.font = 'bold 27px "IBM Plex Sans KR", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`“${ending.headlineTemplate(survivalDay)}”`, W / 2, bannerY + 40);
  ctx.textAlign = 'left';

  // 6. Ending Description Box
  const descY = bannerY + 106;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(winX + 44, descY, winW - 88, 136);
  ctx.strokeStyle = '#141416';
  ctx.lineWidth = 3;
  ctx.strokeRect(winX + 44, descY, winW - 88, 136);

  ctx.fillStyle = '#27272A';
  ctx.font = '500 22px "IBM Plex Sans KR", sans-serif';
  const descLines = wrapKoreanText(ctx, ending.description, winW - 140);
  descLines.slice(0, 3).forEach((line, idx) => {
    ctx.fillText(line, winX + 70, descY + 38 + idx * 34);
  });

  // 7. Stats Grid
  const statsY = descY + 168;
  const statRows: Array<{ label: string; valText: string; pct: number; barColor: string }> = [
    {
      label: '멘탈 HP',
      valText: `${Math.max(0, state.mental)}/100`,
      pct: Math.max(0, Math.min(100, state.mental)),
      barColor: state.mental <= 25 ? '#EF233C' : '#16A34A',
    },
    {
      label: '클라이언트 만족도',
      valText: `${Math.max(0, state.satisfaction)}/100`,
      pct: Math.max(0, Math.min(100, state.satisfaction)),
      barColor: '#0038FF',
    },
    {
      label: '프로젝트 완성도',
      valText: `${Math.max(0, state.completion)}/100`,
      pct: Math.max(0, Math.min(100, state.completion)),
      barColor: '#141416',
    },
  ];

  statRows.forEach((row, idx) => {
    const ry = statsY + idx * 72;
    ctx.fillStyle = '#141416';
    ctx.font = 'bold 22px "IBM Plex Sans KR", sans-serif';
    ctx.fillText(row.label, winX + 44, ry + 16);

    ctx.font = 'bold 22px "IBM Plex Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(row.valText, winX + winW - 44, ry + 16);
    ctx.textAlign = 'left';

    // Segmented Retro Bar
    const barX = winX + 44;
    const barY = ry + 34;
    const barW = winW - 88;
    const barH = 22;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(barX, barY, barW, barH);
    ctx.strokeStyle = '#141416';
    ctx.lineWidth = 3;
    ctx.strokeRect(barX, barY, barW, barH);

    const fillW = Math.round(((barW - 8) * row.pct) / 100);
    if (fillW > 0) {
      ctx.fillStyle = row.barColor;
      ctx.fillRect(barX + 4, barY + 4, fillW, barH - 8);
    }
  });

  // Final File Count Row
  const fileRowY = statsY + 232;
  ctx.fillStyle = '#EAE6DC';
  ctx.fillRect(winX + 44, fileRowY, winW - 88, 66);
  ctx.strokeStyle = '#141416';
  ctx.lineWidth = 3;
  ctx.strokeRect(winX + 44, fileRowY, winW - 88, 66);

  ctx.fillStyle = '#141416';
  ctx.font = 'bold 23px "IBM Plex Sans KR", sans-serif';
  ctx.fillText(`최종 파일 개수: ${state.finalFileCount}개`, winX + 68, fileRowY + 34);

  ctx.fillStyle = '#52525B';
  ctx.font = '600 18px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  const shortFile =
    state.poster.fileName.length > 28
      ? `...${state.poster.fileName.slice(-26)}`
      : state.poster.fileName;
  ctx.fillText(shortFile, winX + winW - 68, fileRowY + 34);
  ctx.textAlign = 'left';

  // 8. Footer Callout
  const footerY = winY + winH - 62;
  ctx.fillStyle = '#0038FF';
  ctx.font = 'bold 30px "IBM Plex Sans KR", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('“너는 며칠 버틸 수 있어?”', W / 2, footerY);

  // Trigger PNG download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `DESIGNER_SURVIVAL_DAY${survivalDay}_${endingId}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
