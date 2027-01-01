import type { TrackPrescription } from '../data/midnightData';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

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
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapKoreanLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  let current = '';
  for (const ch of text) {
    const test = current + ch;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current.trim());
      current = ch;
    } else {
      current = test;
    }
  }
  if (current.trim()) lines.push(current.trim());
  return lines;
}

/**
 * Generates a high-resolution 1080x1920 (9:16 editorial story ratio) PNG card
 * of the user's midnight BGM prescription and triggers an automatic download.
 */
export async function exportPrescriptionCardPng(params: {
  track: TrackPrescription;
  listenerName: string;
  liveTimeLabel: string;
  audioModeLabel: string;
}): Promise<void> {
  const { track, listenerName, liveTimeLabel, audioModeLabel } = params;
  const W = 1080;
  const H = 1920;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // 1. Deep midnight navy base
  ctx.fillStyle = '#090B10';
  ctx.fillRect(0, 0, W, H);

  // 2. Subtle aurora radial glows
  const glow1 = ctx.createRadialGradient(220, 360, 40, 220, 360, 640);
  glow1.addColorStop(0, 'rgba(167, 139, 250, 0.22)');
  glow1.addColorStop(1, 'rgba(9, 11, 16, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(880, 1460, 40, 880, 1460, 620);
  glow2.addColorStop(0, 'rgba(56, 189, 248, 0.18)');
  glow2.addColorStop(1, 'rgba(9, 11, 16, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // 3. Top status bar
  ctx.fillStyle = 'rgba(242, 244, 248, 0.72)';
  ctx.font = '500 26px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`● LIVE ${liveTimeLabel}`, 88, 128);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(167, 139, 250, 0.9)';
  ctx.fillText(`FREQ ${track.frequency}`, W - 88, 128);

  // Hairline divider
  ctx.strokeStyle = 'rgba(242, 244, 248, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(88, 160);
  ctx.lineTo(W - 88, 160);
  ctx.stroke();

  // 4. Main Glassmorphic Prescription Card Frame
  const cardX = 76;
  const cardY = 204;
  const cardW = W - 152;
  const cardH = 1520;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  const cardGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
  cardGrad.addColorStop(0, 'rgba(255, 255, 255, 0.075)');
  cardGrad.addColorStop(1, 'rgba(255, 255, 255, 0.025)');
  ctx.fillStyle = cardGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(242, 244, 248, 0.14)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Card Header metadata (unboxed editorial typography)
  ctx.textAlign = 'left';
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillStyle = '#A78BFA';
  ctx.fillText(`TONIGHT'S PRESCRIPTION #${track.number}`, cardX + 56, cardY + 78);

  ctx.font = '400 24px "Pretendard", sans-serif';
  ctx.fillStyle = 'rgba(242, 244, 248, 0.56)';
  ctx.fillText(`${track.weatherTags[0]}  ·  ${track.weatherTags[1]}`, cardX + 56, cardY + 122);

  ctx.textAlign = 'right';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
  ctx.fillText(`FOR ${listenerName}`, cardX + cardW - 56, cardY + 78);

  // 5. Minimal Transparent CD Jewel Case + Polycarbonate Disc
  const cdCenterX = W / 2;
  const cdCenterY = cardY + 465;
  const discR = 248;

  // Translucent acrylic case frame behind CD
  const caseSize = 548;
  drawRoundedRect(
    ctx,
    cdCenterX - caseSize / 2,
    cdCenterY - caseSize / 2,
    caseSize,
    caseSize,
    36
  );
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(242, 244, 248, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Cover art inside circular CD disc
  const coverImg = await loadImage(track.coverImage);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cdCenterX, cdCenterY, discR, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  if (coverImg) {
    ctx.drawImage(coverImg, cdCenterX - discR, cdCenterY - discR, discR * 2, discR * 2);
  } else {
    const fallbackGrad = ctx.createLinearGradient(
      cdCenterX - discR,
      cdCenterY - discR,
      cdCenterX + discR,
      cdCenterY + discR
    );
    fallbackGrad.addColorStop(0, '#1e1b4b');
    fallbackGrad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = fallbackGrad;
    ctx.fillRect(cdCenterX - discR, cdCenterY - discR, discR * 2, discR * 2);
  }

  // Translucent polycarbonate glossy overlay + iridescent diagonal sheen
  const sheen = ctx.createLinearGradient(
    cdCenterX - discR,
    cdCenterY - discR,
    cdCenterX + discR,
    cdCenterY + discR
  );
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
  sheen.addColorStop(0.32, 'rgba(167, 139, 250, 0.16)');
  sheen.addColorStop(0.55, 'rgba(56, 189, 248, 0.18)');
  sheen.addColorStop(0.75, 'rgba(255, 255, 255, 0.04)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0.14)');
  ctx.fillStyle = sheen;
  ctx.fillRect(cdCenterX - discR, cdCenterY - discR, discR * 2, discR * 2);
  ctx.restore();

  // Disc outer edge ring
  ctx.beginPath();
  ctx.arc(cdCenterX, cdCenterY, discR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(242, 244, 248, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Frosted inner polycarbonate clamping ring
  ctx.beginPath();
  ctx.arc(cdCenterX, cdCenterY, 72, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(18, 22, 33, 0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(242, 244, 248, 0.32)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center spindle hole
  ctx.beginPath();
  ctx.arc(cdCenterX, cdCenterY, 34, 0, Math.PI * 2);
  ctx.fillStyle = '#090B10';
  ctx.fill();
  ctx.strokeStyle = 'rgba(242, 244, 248, 0.24)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 6. Track Title & Metadata
  ctx.textAlign = 'left';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(56, 189, 248, 0.9)';
  ctx.fillText(`TRACK ${track.number}  ·  ${audioModeLabel}`, cardX + 56, cardY + 820);

  ctx.font = '700 44px "Pretendard", sans-serif';
  ctx.fillStyle = '#F2F4F8';
  const titleLines = wrapKoreanLines(ctx, track.title, cardW - 112);
  let cursorY = cardY + 882;
  for (const line of titleLines) {
    ctx.fillText(line, cardX + 56, cursorY);
    cursorY += 58;
  }

  ctx.font = '400 24px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(242, 244, 248, 0.56)';
  ctx.fillText(track.moodSpec, cardX + 56, cursorY + 14);

  // 7. Editorial waveform graphic
  const waveY = cursorY + 78;
  const barCount = 42;
  const waveW = cardW - 112;
  const gap = waveW / barCount;
  for (let i = 0; i < barCount; i++) {
    const h = 14 + Math.abs(Math.sin(i * 0.52 + Number(track.number))) * 44;
    ctx.fillStyle = i < 19 ? '#A78BFA' : 'rgba(242, 244, 248, 0.22)';
    drawRoundedRect(ctx, cardX + 56 + i * gap, waveY - h / 2, 7, h, 3.5);
    ctx.fill();
  }

  // Hairline divider
  const divY = waveY + 66;
  ctx.strokeStyle = 'rgba(242, 244, 248, 0.1)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 56, divY);
  ctx.lineTo(cardX + cardW - 56, divY);
  ctx.stroke();

  // 8. Empathy Prescription Note
  ctx.font = '400 29px "Pretendard", sans-serif';
  ctx.fillStyle = 'rgba(242, 244, 248, 0.88)';
  const commentLines = wrapKoreanLines(ctx, track.comment, cardW - 112);
  let commentY = divY + 58;
  for (const line of commentLines) {
    ctx.fillText(line, cardX + 56, commentY);
    commentY += 46;
  }

  // 9. Tonight's Ritual
  const ritualY = cardY + cardH - 130;
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(167, 139, 250, 0.88)';
  ctx.fillText("TONIGHT'S RITUAL", cardX + 56, ritualY);

  ctx.font = '500 27px "Pretendard", sans-serif';
  ctx.fillStyle = '#F2F4F8';
  const ritualLines = wrapKoreanLines(ctx, track.ritual, cardW - 112);
  ritualLines.forEach((line, idx) => {
    ctx.fillText(line, cardX + 56, ritualY + 42 + idx * 38);
  });

  // 10. Footer Wordmark
  ctx.textAlign = 'center';
  ctx.font = '500 23px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(242, 244, 248, 0.45)';
  ctx.fillText('02:00 AM : 오늘 밤의 심야 주파수', W / 2, H - 102);

  // Trigger download
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png', 1)
  );
  if (!blob) throw new Error('Failed to render PNG blob');

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = listenerName.replace(/[^a-zA-Z0-9가-힣_-]/g, '').slice(0, 16) || 'listener';
  link.href = url;
  link.download = `02am-prescription-${track.number}-${safeName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
