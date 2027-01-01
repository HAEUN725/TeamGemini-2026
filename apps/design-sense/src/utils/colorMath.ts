/**
 * Perceptual Color Math (OKLCH -> OKLab -> Linear sRGB -> sRGB Hex & ΔE_OK)
 * Used in TEST 04 (Color Perception) to control perceptual color differences
 * accurately while guaranteeing valid 8-bit sRGB gamut representation.
 */

export interface OklchColor {
  /** Perceptual lightness: 0.0 to 1.0 */
  l: number;
  /** Chroma: 0.0 to ~0.32 */
  c: number;
  /** Hue angle in degrees: 0 to 360 */
  h: number;
}

export interface RgbColor {
  r: number; // 0..255
  g: number; // 0..255
  b: number; // 0..255
  hex: string;
}

function linearToSrgbChannel(x: number): number {
  const clamped = Math.max(0, Math.min(1, x));
  if (clamped <= 0.0031308) {
    return 12.92 * clamped;
  }
  return 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
}

export function oklchToOklab(color: OklchColor): { L: number; a: number; b: number } {
  const rad = (color.h * Math.PI) / 180;
  return {
    L: color.l,
    a: color.c * Math.cos(rad),
    b: color.c * Math.sin(rad),
  };
}

/**
 * Converts OKLCH to 8-bit sRGB and Hex string.
 */
export function oklchToRgb(color: OklchColor): RgbColor {
  const { L, a, b } = oklchToOklab(color);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const rLin = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const gLin = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bLin = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

  const r = Math.round(linearToSrgbChannel(rLin) * 255);
  const g = Math.round(linearToSrgbChannel(gLin) * 255);
  const bCh = Math.round(linearToSrgbChannel(bLin) * 255);

  const hex =
    '#' +
    [r, g, bCh]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase();

  return { r, g, b: bCh, hex };
}

/**
 * Computes perceptual Euclidean distance ΔE_OK scaled by 100
 * (where ~1.0 is a just-noticeable perceptual step for trained eyes).
 */
export function calculateDeltaEOk(c1: OklchColor, c2: OklchColor): number {
  const lab1 = oklchToOklab(c1);
  const lab2 = oklchToOklab(c2);
  const dL = lab1.L - lab2.L;
  const da = lab1.a - lab2.a;
  const db = lab1.b - lab2.b;
  return Math.sqrt(dL * dL + da * da + db * db) * 100;
}

export function formatOklchLabel(c: OklchColor): string {
  return `oklch(${(c.l * 100).toFixed(1)}% ${c.c.toFixed(3)} ${c.h.toFixed(1)}°)`;
}
