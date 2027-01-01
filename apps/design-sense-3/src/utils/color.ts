export interface HSL {
  h: number; // 0..360
  s: number; // 0..100
  l: number; // 0..100
}

export interface RGB {
  r: number; // 0..255
  g: number; // 0..255
  b: number; // 0..255
}

export function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const hue = ((h % 360) + 360) % 360;
  const sat = clamp(s, 0, 100) / 100;
  const lig = clamp(l, 0, 100) / 100;

  const c = (1 - Math.abs(2 * lig - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = lig - c / 2;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hue < 60) {
    r1 = c;
    g1 = x;
  } else if (hue < 120) {
    r1 = x;
    g1 = c;
  } else if (hue < 180) {
    g1 = c;
    b1 = x;
  } else if (hue < 240) {
    g1 = x;
    b1 = c;
  } else if (hue < 300) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

export function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;

  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn:
        h = ((gn - bn) / d) % 6;
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

/**
 * WCAG 2.1 Relative Luminance calculation
 */
export function getRelativeLuminance({ r, g, b }: RGB): number {
  const channel = (v: number) => {
    const sRGB = v / 255;
    return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/**
 * WCAG 2.1 Contrast Ratio (1.0 .. 21.0)
 */
export function getContrastRatio(hsl1: HSL, hsl2: HSL): number {
  const l1 = getRelativeLuminance(hslToRgb(hsl1));
  const l2 = getRelativeLuminance(hslToRgb(hsl2));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Circular hue distance in degrees (0..180)
 */
export function getHueDistance(h1: number, h2: number): number {
  const diff = Math.abs((((h1 % 360) + 360) % 360) - (((h2 % 360) + 360) % 360));
  return Math.min(diff, 360 - diff);
}

/**
 * Evaluates how faithfully an edited color preserves the original mood/hue identity
 * Returns a 0..1 score (1 = identical mood/hue family, 0 = completely abandoned palette)
 */
export function evaluateColorMoodFidelity(
  original: HSL,
  current: HSL,
  options: { preservePolarity: boolean; isNeutralAllowed?: boolean }
): number {
  const hueDiff = getHueDistance(original.h, current.h);
  const satDiff = Math.abs(original.s - current.s);
  const ligDiff = Math.abs(original.l - current.l);

  // If original had chromatic character (s >= 18), draining it to pure gray/black/white hurts mood heavily
  let hueScore = 1;
  if (original.s >= 18) {
    hueScore = clamp(1 - Math.max(0, hueDiff - 14) / 70, 0, 1);
    if (!options.isNeutralAllowed && current.s < Math.min(12, original.s * 0.35)) {
      // Stripped chromatic mood into stark monochrome
      hueScore *= 0.35;
    }
  } else {
    // Original was subtly tinted neutral
    hueScore = clamp(1 - Math.max(0, satDiff - 20) / 60, 0, 1);
  }

  // Polarity check: dark themes should remain dark surfaces; light themes should remain light surfaces
  let polarityMultiplier = 1;
  if (options.preservePolarity) {
    const origDark = original.l < 50;
    const currDark = current.l < 50;
    if (origDark !== currDark) {
      polarityMultiplier = 0.42;
    }
  }

  // Gentle penalty only for extreme unnecessary lightness shifts (> 42%)
  const ligPenalty = ligDiff > 42 ? clamp(1 - (ligDiff - 42) / 55, 0.5, 1) : 1;

  return clamp(hueScore * polarityMultiplier * ligPenalty, 0, 1);
}
