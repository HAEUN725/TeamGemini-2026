import { ERAS } from '../data/eras';
import { QUESTIONS } from '../data/questions';
import { ERA_ORDER, EraId, EraScoreItem, SpecimenId, TestResult } from '../types/designTest';

/**
 * Compute theoretical maximum achievable raw score per era across all 12 questions
 * so that 5-primary eras and 6-primary eras compete on an identical 0..100 normalized scale.
 */
const MAX_SCORE_BY_ERA: Record<EraId, number> = (() => {
  const maxMap = {} as Record<EraId, number>;
  for (const era of ERA_ORDER) {
    let totalMax = 0;
    for (const q of QUESTIONS) {
      let qMax = 0;
      for (const opt of q.options) {
        const w = opt.weights[era] ?? 0;
        if (w > qMax) qMax = w;
      }
      totalMax += qMax;
    }
    maxMap[era] = totalMax || 1;
  }
  return maxMap;
})();

/**
 * Deterministic result calculation from the 12 selected specimen IDs.
 * Identical answers always yield the exact same era and exact same relative score distribution.
 */
export function calculateTestResult(answers: Record<number, SpecimenId>): TestResult {
  const rawTotals: Record<EraId, number> = {
    '1965': 0,
    '1978': 0,
    '1986': 0,
    '1995': 0,
    '2003': 0,
    '2012': 0,
    '2018': 0,
    '2024': 0,
    '2035': 0,
  };

  const primaryHits: Record<EraId, number> = {
    '1965': 0,
    '1978': 0,
    '1986': 0,
    '1995': 0,
    '2003': 0,
    '2012': 0,
    '2018': 0,
    '2024': 0,
    '2035': 0,
  };

  for (const q of QUESTIONS) {
    const selectedId = answers[q.id];
    if (!selectedId) continue;
    const option = q.options.find((o) => o.id === selectedId);
    if (!option) continue;

    primaryHits[option.primaryEra] += 1;

    for (const era of ERA_ORDER) {
      const w = option.weights[era];
      if (w) {
        rawTotals[era] += w;
      }
    }
  }

  // Normalized affinity ratios (0..1)
  const ratios: Record<EraId, number> = {} as Record<EraId, number>;
  let maxRatio = 0;
  for (const era of ERA_ORDER) {
    const ratio = rawTotals[era] / MAX_SCORE_BY_ERA[era];
    ratios[era] = ratio;
    if (ratio > maxRatio) maxRatio = ratio;
  }

  // Relative score scaled so the user's strongest era sits prominently (up to 100) while preserving exact proportionality
  const scoreItems: EraScoreItem[] = ERA_ORDER.map((eraId) => {
    const relative = maxRatio > 0 ? Math.round((ratios[eraId] / maxRatio) * 100) : 0;
    return {
      eraId,
      rawScore: rawTotals[eraId],
      normalizedScore: relative,
      primaryHits: primaryHits[eraId],
    };
  });

  // Sort deterministically:
  // 1. Highest normalized ratio (exact float, not rounded)
  // 2. Highest primary hits count
  // 3. Highest raw score
  // 4. Stable chronological ERA_ORDER index (never random)
  const ranked = [...scoreItems].sort((a, b) => {
    const ratioDiff = ratios[b.eraId] - ratios[a.eraId];
    if (Math.abs(ratioDiff) > 1e-9) return ratioDiff;
    if (b.primaryHits !== a.primaryHits) return b.primaryHits - a.primaryHits;
    if (b.rawScore !== a.rawScore) return b.rawScore - a.rawScore;
    return ERA_ORDER.indexOf(a.eraId) - ERA_ORDER.indexOf(b.eraId);
  });

  const winningEra = ERAS[ranked[0].eraId];
  const runnerUpEra = ERAS[ranked[1].eraId];

  // Return scores in chronological ERA_ORDER for clean timeline graph display
  return {
    winningEra,
    runnerUpEra,
    scores: scoreItems,
  };
}

/**
 * Generates a shuffled display order (indices 0..3) for each of the 12 questions once per test session.
 * Returning to earlier questions preserves the exact order and selected answer.
 */
export function createSessionOptionOrder(): Record<number, number[]> {
  const orderMap: Record<number, number[]> = {};
  for (const q of QUESTIONS) {
    const indices = [0, 1, 2, 3];
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    orderMap[q.id] = indices;
  }
  return orderMap;
}

/**
 * Assigns a balanced visual variant (0, 1, or 2) to each of the 48 options once per session.
 * Balances variants per era across the 12 questions so no design era repeats a single visual cliché,
 * and avoids repeating the previous session's artwork when retaking the test.
 */
export function createSessionVariantMap(
  previous?: Partial<Record<SpecimenId, number>>
): Record<SpecimenId, number> {
  const variantCount = 3;
  const byEra: Record<EraId, SpecimenId[]> = {
    '1965': [],
    '1978': [],
    '1986': [],
    '1995': [],
    '2003': [],
    '2012': [],
    '2018': [],
    '2024': [],
    '2035': [],
  };

  for (const q of QUESTIONS) {
    for (const opt of q.options) {
      byEra[opt.primaryEra].push(opt.id);
    }
  }

  const map = {} as Record<SpecimenId, number>;

  for (const era of ERA_ORDER) {
    const ids = byEra[era];
    // Build a shuffled repeating bag of [0, 1, 2] so every era shows all 3 visual directions across the test
    const bag: number[] = [];
    while (bag.length < ids.length) {
      const cycle = [0, 1, 2];
      for (let i = cycle.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cycle[i], cycle[j]] = [cycle[j], cycle[i]];
      }
      bag.push(...cycle);
    }

    ids.forEach((id, idx) => {
      let chosen = bag[idx];
      if (previous && previous[id] === chosen) {
        chosen = (chosen + 1 + Math.floor(Math.random() * (variantCount - 1))) % variantCount;
      }
      map[id] = chosen;
    });
  }

  return map;
}

/**
 * Encode 12 selected answers into a compact 12-char string (e.g. "abcdabdcabcd") for shareable URLs.
 */
export function encodeAnswersToCode(answers: Record<number, SpecimenId>): string {
  return QUESTIONS.map((q) => {
    const sel = answers[q.id];
    if (!sel) return 'a';
    return sel.split('-')[1] || 'a';
  }).join('');
}

/**
 * Decode a 12-char answer code back into answers map if valid.
 */
export function decodeAnswersFromCode(code: string): Record<number, SpecimenId> | null {
  if (!/^[abcd]{12}$/.test(code)) return null;
  const result: Record<number, SpecimenId> = {};
  for (let i = 0; i < 12; i++) {
    const qId = i + 1;
    result[qId] = `q${qId}-${code[i]}` as SpecimenId;
  }
  return result;
}

/**
 * Build a synthetic representative result when opening a direct `?era=1986` share link without answer code.
 */
export function buildPreviewResultForEra(eraId: EraId): TestResult {
  const answers: Record<number, SpecimenId> = {};
  for (const q of QUESTIONS) {
    // Pick the option with the highest weight for this era
    let bestOpt = q.options[0];
    let bestW = -1;
    for (const opt of q.options) {
      const w = opt.weights[eraId] ?? 0;
      if (w > bestW) {
        bestW = w;
        bestOpt = opt;
      }
    }
    answers[q.id] = bestOpt.id;
  }
  return calculateTestResult(answers);
}
