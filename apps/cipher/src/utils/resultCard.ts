import type { RankInfo } from '../types/game';
import { formatDuration } from './rank';

export interface ResultCardPayload {
  elapsedMs: number;
  totalHints: number;
  totalWrong: number;
  hintlessCount: number;
  rank: RankInfo;
  completedDate: string;
}

/**
 * Generates a high-resolution 1200x630 classified decryption dossier card on HTML5 Canvas
 * and triggers a clean PNG download.
 */
export function downloadResultCardPng(payload: ResultCardPayload): boolean {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Base Obsidian Surface
  ctx.fillStyle = '#0C0E12';
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(234, 236, 239, 0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Outer Frame
  ctx.strokeStyle = 'rgba(234, 236, 239, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // Inner Card Surface
  ctx.fillStyle = '#171A20';
  ctx.fillRect(60, 60, width - 120, height - 120);
  ctx.strokeStyle = 'rgba(234, 236, 239, 0.1)';
  ctx.lineWidth = 1;
  ctx.strokeRect(60, 60, width - 120, height - 120);

  // Geometric Vault Emblem (top right)
  const cx = 1010;
  const cy = 195;
  ctx.save();
  ctx.strokeStyle = 'rgba(184, 255, 101, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 74, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(234, 236, 239, 0.2)';
  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.stroke();

  // Hexagon inside emblem
  ctx.strokeStyle = '#B8FF65';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    const px = cx + Math.cos(angle) * 32;
    const py = cy + Math.sin(angle) * 32;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = '#B8FF65';
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Header metadata
  ctx.fillStyle = '#8E96A4';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText('ARCHIVE DECRYPTION RECORD  ·  7 / 7 FILES CLEARED', 102, 118);

  // Brand Title
  ctx.fillStyle = '#EAECEF';
  ctx.font = '700 54px "JetBrains Mono", monospace';
  ctx.fillText('CIPHER', 100, 184);

  // Rank Badge Line
  ctx.fillStyle = '#B8FF65';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText(`${payload.rank.code}  ·  ${payload.rank.percentile}`, 102, 230);

  ctx.fillStyle = '#EAECEF';
  ctx.font = '700 44px "IBM Plex Sans KR", sans-serif';
  ctx.fillText(payload.rank.title, 100, 290);

  // Divider
  ctx.strokeStyle = 'rgba(234, 236, 239, 0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(100, 332);
  ctx.lineTo(width - 100, 332);
  ctx.stroke();

  // 4 Metrics Row
  const metrics = [
    { label: '총 해독 시간', value: formatDuration(payload.elapsedMs) },
    { label: '힌트 없이 해독', value: `${payload.hintlessCount} / 7` },
    { label: '사용한 힌트', value: `${payload.totalHints}회` },
    { label: '오답 횟수', value: `${payload.totalWrong}회` },
  ];

  const startX = 100;
  const colW = 250;
  metrics.forEach((m, idx) => {
    const x = startX + idx * colW;
    ctx.fillStyle = '#8E96A4';
    ctx.font = '500 16px "IBM Plex Sans KR", sans-serif';
    ctx.fillText(m.label, x, 382);

    ctx.fillStyle = idx === 1 && payload.hintlessCount === 7 ? '#B8FF65' : '#EAECEF';
    ctx.font = '700 34px "JetBrains Mono", monospace';
    ctx.fillText(m.value, x, 432);
  });

  // Footer quote + date
  ctx.strokeStyle = 'rgba(234, 236, 239, 0.08)';
  ctx.beginPath();
  ctx.moveTo(100, 480);
  ctx.lineTo(width - 100, 480);
  ctx.stroke();

  ctx.fillStyle = '#B0B7C3';
  ctx.font = '400 18px "IBM Plex Sans KR", sans-serif';
  ctx.fillText('"당신이 찾고 있던 답은 처음부터 여기에 있었습니다."', 100, 526);

  ctx.fillStyle = '#8E96A4';
  ctx.font = '400 15px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`VERIFIED ${payload.completedDate}`, width - 100, 526);
  ctx.textAlign = 'left';

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `CIPHER_RESULT_${payload.rank.id}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
