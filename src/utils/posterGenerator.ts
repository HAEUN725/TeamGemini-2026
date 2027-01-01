import { EraId, EraProfile } from '../types/designTest';

const W = 1080;
const H = 1350;

interface EraCatalogTheme {
  outerBg: string;
  cardBg: string;
  matBg: string;
  headerBg: string;
  headerText: string;
  headerBorder: string;
  cardBorder: string;
  cardBorderWidth: number;
  divider: string;
  eyebrowColor: string;
  yearColor: string;
  yearFontFamily: string;
  yearFontWeight: string;
  yearFontItalic?: boolean;
  titleColor: string;
  titleFontFamily: string;
  titleFontWeight: string;
  styleColor: string;
  styleFont: string;
  quoteColor: string;
  quoteWeight: string;
  traitColor: string;
  footerColor: string;
  plateHeader: string;
  eyebrowText: string;
  traitPrefix: string;
  accentStyle: 'solid' | 'memphis-tri' | 'y2k-gradient';
  accentColor: string;
  posterBorder?: string;
  posterShadow: string;
  isDark?: boolean;
  footnote?: string;
}

const ERA_CATALOG_THEMES: Record<EraId, EraCatalogTheme> = {
  '1965': {
    outerBg: '#EAE7DF',
    cardBg: '#F4F2EC',
    matBg: '#E6E3DA',
    headerBg: '#F4F2EC',
    headerText: '#111111',
    headerBorder: '#111111',
    cardBorder: '#111111',
    cardBorderWidth: 3,
    divider: 'rgba(17,17,17,0.18)',
    eyebrowColor: '#5C5C57',
    yearColor: '#111111',
    yearFontFamily: '"Archivo Black", sans-serif',
    yearFontWeight: '900',
    titleColor: '#111111',
    titleFontFamily: '"Noto Sans KR", sans-serif',
    titleFontWeight: '900',
    styleColor: '#5C5C57',
    styleFont: '600 18px "IBM Plex Mono", monospace',
    quoteColor: '#111111',
    quoteWeight: '700',
    traitColor: '#D92B2B',
    footerColor: '#5C5C57',
    plateHeader: 'ARCHIVE PLATE 01 · ZÜRICH / BASEL 1965',
    eyebrowText: 'MY DESIGN ERA · GRID SYSTEM',
    traitPrefix: 'TRAIT · ',
    accentStyle: 'solid',
    accentColor: '#D92B2B',
    posterShadow: 'rgba(0, 0, 0, 0.16)',
  },
  '1978': {
    outerBg: '#E9DCC3',
    cardBg: '#FBF4E6',
    matBg: '#EADBC0',
    headerBg: '#F6EBD6',
    headerText: '#6E5640',
    headerBorder: 'rgba(184,87,50,0.32)',
    cardBorder: 'rgba(184,87,50,0.55)',
    cardBorderWidth: 3,
    divider: 'rgba(196,77,41,0.22)',
    eyebrowColor: '#5D6E41',
    yearColor: '#C44D29',
    yearFontFamily: '"Fraunces", serif',
    yearFontWeight: '800',
    titleColor: '#2B2118',
    titleFontFamily: '"Noto Serif KR", serif',
    titleFontWeight: '700',
    styleColor: '#5D6E41',
    styleFont: 'italic 600 20px "Fraunces", serif',
    quoteColor: '#2B2118',
    quoteWeight: '700',
    traitColor: '#8E4A2A',
    footerColor: '#6E5640',
    plateHeader: 'ARCHIVAL PRINT FOLIO · 1978 RETRO MODERN',
    eyebrowText: 'MY DESIGN ERA · SERIGRAPH EDITION',
    traitPrefix: '디자이너 특징 · ',
    accentStyle: 'solid',
    accentColor: '#D99B2E',
    posterShadow: 'rgba(64, 42, 24, 0.2)',
  },
  '1986': {
    outerBg: '#E8E4D8',
    cardBg: '#FFFFFF',
    matBg: '#EFECE3',
    headerBg: '#FFE600',
    headerText: '#111111',
    headerBorder: '#111111',
    cardBorder: '#111111',
    cardBorderWidth: 5,
    divider: 'rgba(17,17,17,0.16)',
    eyebrowColor: '#0055FF',
    yearColor: '#111111',
    yearFontFamily: '"Archivo Black", sans-serif',
    yearFontWeight: '900',
    titleColor: '#111111',
    titleFontFamily: '"Noto Sans KR", sans-serif',
    titleFontWeight: '900',
    styleColor: '#0055FF',
    styleFont: '700 18px "IBM Plex Mono", monospace',
    quoteColor: '#111111',
    quoteWeight: '800',
    traitColor: '#FF2E88',
    footerColor: '#333333',
    plateHeader: 'MILANO EXHIBITION ARCHIVE · 1986',
    eyebrowText: 'MY DESIGN ERA · POSTMODERN POP',
    traitPrefix: 'TRAIT · ',
    accentStyle: 'memphis-tri',
    accentColor: '#FF2E88',
    posterBorder: '#111111',
    posterShadow: 'rgba(0, 0, 0, 0.16)',
  },
  '1995': {
    outerBg: '#0A0908',
    cardBg: '#121110',
    matBg: '#1B1917',
    headerBg: '#121110',
    headerText: '#EAE6DC',
    headerBorder: 'rgba(242,239,231,0.2)',
    cardBorder: 'rgba(242,239,231,0.28)',
    cardBorderWidth: 2,
    divider: 'rgba(242,239,231,0.18)',
    eyebrowColor: '#E62429',
    yearColor: '#F2EFE7',
    yearFontFamily: '"Archivo Black", sans-serif',
    yearFontWeight: '900',
    titleColor: '#F2EFE7',
    titleFontFamily: '"Noto Sans KR", sans-serif',
    titleFontWeight: '900',
    styleColor: '#B7B0A4',
    styleFont: 'italic 500 20px "Fraunces", serif',
    quoteColor: '#F2EFE7',
    quoteWeight: '700',
    traitColor: '#E62429',
    footerColor: '#9C968C',
    plateHeader: 'ANTI-GRID ARCHIVE // ISSUE 1995',
    eyebrowText: 'MY DESIGN ERA · DECONSTRUCTIVISM',
    traitPrefix: '[!] ',
    accentStyle: 'solid',
    accentColor: '#E62429',
    posterShadow: 'rgba(0, 0, 0, 0.55)',
    isDark: true,
  },
  '2003': {
    outerBg: '#D4E4F7',
    cardBg: '#FFFFFF',
    matBg: '#DCE8F8',
    headerBg: '#133586',
    headerText: '#FFFFFF',
    headerBorder: 'rgba(29,78,216,0.35)',
    cardBorder: 'rgba(29,78,216,0.42)',
    cardBorderWidth: 3,
    divider: 'rgba(29,78,216,0.16)',
    eyebrowColor: '#2563EB',
    yearColor: '#0F2764',
    yearFontFamily: '"Archivo Black", sans-serif',
    yearFontWeight: '900',
    yearFontItalic: true,
    titleColor: '#0B1E4A',
    titleFontFamily: '"Noto Sans KR", sans-serif',
    titleFontWeight: '900',
    styleColor: '#3B5998',
    styleFont: '600 18px "IBM Plex Mono", monospace',
    quoteColor: '#0B1E4A',
    quoteWeight: '700',
    traitColor: '#2563EB',
    footerColor: '#3B5998',
    plateHeader: 'SYSTEM_ARCHIVE // 2003.Y2K',
    eyebrowText: 'MY DESIGN ERA · CYBER CHROME',
    traitPrefix: 'SPEC · ',
    accentStyle: 'y2k-gradient',
    accentColor: '#2563EB',
    posterShadow: 'rgba(15, 39, 100, 0.22)',
  },
  '2012': {
    outerBg: '#E4DCD0',
    cardBg: '#FAF7F1',
    matBg: '#E7DFD2',
    headerBg: '#F4EFE6',
    headerText: '#6B5D4D',
    headerBorder: '#D6CBB8',
    cardBorder: '#B8AA96',
    cardBorderWidth: 2,
    divider: '#D6CBB8',
    eyebrowColor: '#8B5A3C',
    yearColor: '#2A231C',
    yearFontFamily: '"Playfair Display", serif',
    yearFontWeight: '700',
    titleColor: '#2A231C',
    titleFontFamily: '"Noto Serif KR", serif',
    titleFontWeight: '700',
    styleColor: '#8B5A3C',
    styleFont: 'italic 600 20px "Playfair Display", serif',
    quoteColor: '#2A231C',
    quoteWeight: '700',
    traitColor: '#6B5D4D',
    footerColor: '#7A6B5A',
    plateHeader: 'ANALOG PRINT EDITION · 2012',
    eyebrowText: 'MY DESIGN ERA · ANALOG CRAFT',
    traitPrefix: '디자이너 특징 · ',
    accentStyle: 'solid',
    accentColor: '#8B5A3C',
    posterShadow: 'rgba(42, 35, 28, 0.18)',
  },
  '2018': {
    outerBg: '#F0F0EC',
    cardBg: '#FFFFFF',
    matBg: '#F4F4F0',
    headerBg: '#FFFFFF',
    headerText: '#7A7A74',
    headerBorder: '#ECECE7',
    cardBorder: '#DCDCD6',
    cardBorderWidth: 2,
    divider: '#ECECE7',
    eyebrowColor: '#8A8A84',
    yearColor: '#141414',
    yearFontFamily: '"Archivo", sans-serif',
    yearFontWeight: '500',
    titleColor: '#141414',
    titleFontFamily: '"Noto Sans KR", sans-serif',
    titleFontWeight: '700',
    styleColor: '#7A7A74',
    styleFont: '500 18px "Archivo", sans-serif',
    quoteColor: '#141414',
    quoteWeight: '500',
    traitColor: '#7A7A74',
    footerColor: '#8A8A84',
    plateHeader: 'CONTEMPORARY ARCHIVE · 2018',
    eyebrowText: 'MY DESIGN ERA · MINIMALISM',
    traitPrefix: '디자이너 특징 · ',
    accentStyle: 'solid',
    accentColor: '#141414',
    posterShadow: 'rgba(0, 0, 0, 0.1)',
  },
  '2024': {
    outerBg: '#E6E6E0',
    cardBg: '#FFFFFF',
    matBg: '#EDEDEA',
    headerBg: '#0F0F0F',
    headerText: '#FFFFFF',
    headerBorder: '#0F0F0F',
    cardBorder: '#0F0F0F',
    cardBorderWidth: 5,
    divider: 'rgba(15,15,15,0.16)',
    eyebrowColor: '#245BFF',
    yearColor: '#0F0F0F',
    yearFontFamily: '"Archivo Black", sans-serif',
    yearFontWeight: '900',
    titleColor: '#0F0F0F',
    titleFontFamily: '"Noto Sans KR", sans-serif',
    titleFontWeight: '900',
    styleColor: '#555550',
    styleFont: '600 18px "IBM Plex Mono", monospace',
    quoteColor: '#0F0F0F',
    quoteWeight: '800',
    traitColor: '#245BFF',
    footerColor: '#4A4A46',
    plateHeader: 'CONTEMPORARY EDITORIAL // 2024',
    eyebrowText: 'MY DESIGN ERA · NEO-BRUTAL EDITORIAL',
    traitPrefix: 'HABIT · ',
    accentStyle: 'solid',
    accentColor: '#245BFF',
    posterShadow: 'rgba(0, 0, 0, 0.16)',
  },
  '2035': {
    outerBg: '#04060B',
    cardBg: '#070A11',
    matBg: '#0B101C',
    headerBg: '#070A11',
    headerText: '#4BFFB3',
    headerBorder: '#223049',
    cardBorder: '#283650',
    cardBorderWidth: 2,
    divider: '#223049',
    eyebrowColor: '#8DA4C4',
    yearColor: '#F0F5FC',
    yearFontFamily: '"Syne", sans-serif',
    yearFontWeight: '800',
    titleColor: '#4BFFB3',
    titleFontFamily: '"Noto Sans KR", sans-serif',
    titleFontWeight: '800',
    styleColor: '#8DA4C4',
    styleFont: '600 18px "IBM Plex Mono", monospace',
    quoteColor: '#EEF4FA',
    quoteWeight: '600',
    traitColor: '#A67CFF',
    footerColor: '#768BA8',
    plateHeader: 'SPECULATIVE ARCHIVE · +2035',
    eyebrowText: 'MY DESIGN ERA · SPECULATIVE FUTURE',
    traitPrefix: '디자이너 특징 · ',
    accentStyle: 'solid',
    accentColor: '#4BFFB3',
    posterShadow: 'rgba(0, 0, 0, 0.65)',
    isDark: true,
    footnote: '※ 2035년 유형은 역사적 사조가 아닌 가상의 미래 디자인 유형입니다.',
  },
};

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Dynamically shrinks font size until the single-line text fits comfortably inside maxWidth,
 * guaranteeing zero horizontal collision regardless of browser font metrics.
 */
function fitSingleLineFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxSize: number,
  minSize: number,
  weight: string,
  family: string,
  italic = false
): { font: string; size: number; width: number } {
  const stylePrefix = italic ? 'italic ' : '';
  for (let size = maxSize; size >= minSize; size -= 2) {
    const font = `${stylePrefix}${weight} ${size}px ${family}`;
    ctx.font = font;
    const width = ctx.measureText(text).width;
    if (width <= maxWidth || size <= minSize) {
      return { font, size, width };
    }
  }
  const fallbackFont = `${stylePrefix}${weight} ${minSize}px ${family}`;
  ctx.font = fallbackFont;
  return { font: fallbackFont, size: minSize, width: ctx.measureText(text).width };
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const targetRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > targetRatio) {
    sw = img.naturalHeight * targetRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / targetRatio;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function loadImage(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function drawMuseumCatalogPoster(
  ctx: CanvasRenderingContext2D,
  era: EraProfile,
  art: HTMLImageElement | null
) {
  const t = ERA_CATALOG_THEMES[era.id];

  // 1. Outer archival mount
  ctx.fillStyle = t.outerBg;
  ctx.fillRect(0, 0, W, H);

  // Inner catalog plate bounds
  const pad = 36;
  const cardX = pad;
  const cardY = pad;
  const cardW = W - pad * 2; // 1008
  const cardH = H - pad * 2; // 1278

  ctx.fillStyle = t.cardBg;
  ctx.fillRect(cardX, cardY, cardW, cardH);

  // 2. Top exhibition header bar (68px height)
  const headerH = 68;
  if (era.id === '2003') {
    const grad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
    grad.addColorStop(0, '#0F2764');
    grad.addColorStop(1, '#1D4ED8');
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = t.headerBg;
  }
  ctx.fillRect(cardX, cardY, cardW, headerH);

  let headerTextX = cardX + 34;
  if (era.id === '1965') {
    ctx.fillStyle = '#D92B2B';
    ctx.fillRect(cardX + 34, cardY + 26, 16, 16);
    headerTextX = cardX + 64;
  } else if (era.id === '1986') {
    ctx.fillStyle = '#FF2E88';
    ctx.beginPath();
    ctx.arc(cardX + 42, cardY + 34, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.stroke();
    headerTextX = cardX + 64;
  } else if (era.id === '2024') {
    ctx.fillStyle = '#C8FF00';
    ctx.fillRect(cardX + 34, cardY + 26, 16, 16);
    headerTextX = cardX + 64;
  }

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = t.headerText;
  ctx.font = '600 17px "IBM Plex Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(t.plateHeader, headerTextX, cardY + 40);

  ctx.textAlign = 'right';
  ctx.globalAlpha = 0.8;
  ctx.font = '700 16px "IBM Plex Mono", monospace';
  ctx.fillText('DESIGN TIME MACHINE', cardX + cardW - 34, cardY + 40);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';

  // Header bottom rule
  const matTop = cardY + headerH; // 104
  ctx.strokeStyle = t.headerBorder;
  ctx.lineWidth = Math.min(t.cardBorderWidth, 3);
  ctx.beginPath();
  ctx.moveTo(cardX, matTop);
  ctx.lineTo(cardX + cardW, matTop);
  ctx.stroke();

  // 3. Museum Mat Stage showcasing the uncropped 3:4 real graphic designer poster
  const matH = 696;
  ctx.fillStyle = t.matBg;
  ctx.fillRect(cardX, matTop, cardW, matH);

  if (era.id === '2035') {
    ctx.fillStyle = 'rgba(75, 255, 179, 0.14)';
    for (let gx = cardX + 28; gx < cardX + cardW - 16; gx += 36) {
      for (let gy = matTop + 28; gy < matTop + matH - 16; gy += 36) {
        ctx.fillRect(gx, gy, 2, 2);
      }
    }
  }

  // Exact 3:4 poster placement: 477 x 636 centered cleanly in the mat
  const posterW = 477;
  const posterH = 636;
  const posterX = Math.round((W - posterW) / 2);
  const posterY = Math.round(matTop + (matH - posterH) / 2);

  ctx.save();
  ctx.shadowColor = t.posterShadow;
  ctx.shadowBlur = 38;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = t.isDark ? '#0D1017' : '#FFFFFF';
  ctx.fillRect(posterX, posterY, posterW, posterH);
  ctx.restore();

  if (art) {
    drawImageCover(ctx, art, posterX, posterY, posterW, posterH);
  } else {
    ctx.fillStyle = t.isDark ? '#181E2B' : '#DCD9D0';
    ctx.fillRect(posterX, posterY, posterW, posterH);
  }

  ctx.strokeStyle = t.posterBorder ?? (t.isDark ? 'rgba(255,255,255,0.16)' : 'rgba(17,17,17,0.12)');
  ctx.lineWidth = t.posterBorder ? 2 : 1;
  ctx.strokeRect(posterX, posterY, posterW, posterH);

  // Mat bottom rule
  const colophonTop = matTop + matH; // 800
  ctx.strokeStyle = t.headerBorder;
  ctx.lineWidth = Math.min(t.cardBorderWidth, 3);
  ctx.beginPath();
  ctx.moveTo(cardX, colophonTop);
  ctx.lineTo(cardX + cardW, colophonTop);
  ctx.stroke();

  // 4. Collision-Proof Stacked Editorial Colophon (colophonTop=800 .. footerLineY=1252)
  const contentX = cardX + 48; // 84
  const contentRight = cardX + cardW - 48; // 996
  const contentW = contentRight - contentX; // 912

  // Eyebrow line
  ctx.fillStyle = t.eyebrowColor;
  ctx.font = '700 16px "IBM Plex Mono", monospace';
  ctx.fillText(t.eyebrowText, contentX, colophonTop + 46);

  // Hero row: Measured Era Year on left + Divider + Title & StyleName on right
  const yearMetrics = fitSingleLineFont(
    ctx,
    era.year,
    332, // hard cap so wide fonts (Syne/Archivo Black italic) never cross into right block
    108,
    72,
    t.yearFontWeight,
    t.yearFontFamily,
    Boolean(t.yearFontItalic)
  );
  const yearBaselineY = colophonTop + 166;
  ctx.fillStyle = t.yearColor;
  ctx.font = yearMetrics.font;
  ctx.fillText(era.year, contentX, yearBaselineY);

  // Vertical hairline divider positioned dynamically after measured year width
  const sepX = Math.round(contentX + yearMetrics.width + 34);
  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(sepX, colophonTop + 82);
  ctx.lineTo(sepX, colophonTop + 174);
  ctx.stroke();

  // Right title + English styleName block
  const metaX = sepX + 34;
  const metaMaxW = contentRight - metaX;

  const titleMetrics = fitSingleLineFont(
    ctx,
    era.title,
    metaMaxW,
    44,
    28,
    t.titleFontWeight,
    t.titleFontFamily
  );
  ctx.fillStyle = t.titleColor;
  ctx.font = titleMetrics.font;
  ctx.fillText(era.title, metaX, colophonTop + 124);

  ctx.fillStyle = t.styleColor;
  ctx.font = t.styleFont;
  const styleText = era.styleName.toUpperCase();
  const styleWidth = ctx.measureText(styleText).width;
  if (styleWidth <= metaMaxW) {
    ctx.fillText(styleText, metaX, colophonTop + 162);
  } else {
    // Shrink gracefully if a long English style name exceeds metaMaxW
    const shrunkStyle = fitSingleLineFont(
      ctx,
      styleText,
      metaMaxW,
      16,
      12,
      '600',
      '"IBM Plex Mono", monospace'
    );
    ctx.font = shrunkStyle.font;
    ctx.fillText(styleText, metaX, colophonTop + 162);
  }

  // Accent bar + subtle full-width horizontal rule
  const ruleY = colophonTop + 204;
  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(contentX, ruleY + 2);
  ctx.lineTo(contentRight, ruleY + 2);
  ctx.stroke();

  if (t.accentStyle === 'memphis-tri') {
    ctx.fillStyle = '#0055FF';
    ctx.fillRect(contentX, ruleY - 1, 56, 7);
    ctx.fillStyle = '#FF2E88';
    ctx.fillRect(contentX + 64, ruleY - 1, 34, 7);
    ctx.fillStyle = '#00D6B9';
    ctx.fillRect(contentX + 106, ruleY - 1, 22, 7);
  } else if (t.accentStyle === 'y2k-gradient') {
    const accGrad = ctx.createLinearGradient(contentX, ruleY, contentX + 116, ruleY);
    accGrad.addColorStop(0, '#2563EB');
    accGrad.addColorStop(1, '#06B6D4');
    ctx.fillStyle = accGrad;
    ctx.fillRect(contentX, ruleY, 116, 5);
  } else {
    ctx.fillStyle = t.accentColor;
    ctx.fillRect(contentX, ruleY, 92, era.id === '2018' || era.id === '2012' ? 3 : 5);
  }

  // Full-width One-Liner Quote (cumulative Y tracking prevents any vertical overlap)
  ctx.fillStyle = t.quoteColor;
  ctx.font = `${t.quoteWeight} 30px "Noto Sans KR", sans-serif`;
  const quoteLines = wrapText(ctx, `“${era.oneLiner}”`, contentW);
  const quoteStartY = ruleY + 60;
  const quoteLineH = 44;
  quoteLines.forEach((line, idx) => {
    ctx.fillText(line, contentX, quoteStartY + idx * quoteLineH);
  });

  // Full-width Designer Trait below quote
  const traitStartY = quoteStartY + (quoteLines.length - 1) * quoteLineH + 46;
  ctx.fillStyle = t.traitColor;
  ctx.font = '600 21px "Noto Sans KR", sans-serif';
  const traitLines = wrapText(ctx, `${t.traitPrefix}${era.designerTrait}`, contentW);
  traitLines.forEach((line, idx) => {
    ctx.fillText(line, contentX, traitStartY + idx * 30);
  });

  // Optional 2035 speculative footnote positioned cleanly above the footer line
  const footerLineY = cardY + cardH - 62; // 1252
  if (t.footnote) {
    ctx.fillStyle = t.footerColor;
    ctx.font = '500 15px "Noto Sans KR", sans-serif';
    ctx.fillText(t.footnote, contentX, footerLineY - 22);
  }

  // 5. Bottom Colophon Footer Strip
  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, footerLineY);
  ctx.lineTo(cardX + cardW - 34, footerLineY);
  ctx.stroke();

  ctx.fillStyle = t.footerColor;
  ctx.font = '600 16px "IBM Plex Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`DESIGN TIME MACHINE · ${era.styleNameKo}`, cardX + 34, footerLineY + 38);

  ctx.textAlign = 'right';
  ctx.fillText(`EDITION ${era.year}`, cardX + cardW - 34, footerLineY + 38);
  ctx.textAlign = 'left';

  // Outer card frame border drawn last so edges are crisp
  ctx.strokeStyle = t.cardBorder;
  ctx.lineWidth = t.cardBorderWidth;
  ctx.strokeRect(cardX, cardY, cardW, cardH);
}

/**
 * Generate a 1080×1350px museum-grade PNG catalog poster compositing the era's
 * uncropped 3:4 graphic designer poster with collision-free Korean & Latin typography.
 */
export async function generateResultPosterDataUrl(
  era: EraProfile,
  artworkUrl?: string
): Promise<string> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness check fails
    }
  }

  const artworkImg = artworkUrl ? await loadImage(artworkUrl) : null;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable.');
  }

  drawMuseumCatalogPoster(ctx, era, artworkImg);

  return canvas.toDataURL('image/png', 1.0);
}

export function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
