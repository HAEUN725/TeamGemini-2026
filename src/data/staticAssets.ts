import { QUESTIONS } from './questions';
import { ERA_ORDER, EraId, SpecimenId } from '../types/designTest';

/**
 * Fisher-Yates shuffle returning a new randomly ordered copy.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Pre-generated static artwork pools for all 9 design eras
 * (4 distinct museum-grade posters per era = 36 total posters).
 * All files live in /src/assets/posters/ and are bundled at build time.
 * Zero runtime API calls.
 */
function posterUrlsForEra(eraId: EraId): readonly string[] {
  return [
    `./src/assets/posters/${eraId}__v0.jpg`,
    `./src/assets/posters/${eraId}__v1.jpg`,
    `./src/assets/posters/${eraId}__v2.jpg`,
    `./src/assets/posters/${eraId}__v3.jpg`,
  ];
}

export const STATIC_ERA_POSTER_POOLS: Record<EraId, readonly string[]> = {
  '1965': posterUrlsForEra('1965'),
  '1978': posterUrlsForEra('1978'),
  '1986': posterUrlsForEra('1986'),
  '1995': posterUrlsForEra('1995'),
  '2003': posterUrlsForEra('2003'),
  '2012': posterUrlsForEra('2012'),
  '2018': posterUrlsForEra('2018'),
  '2024': posterUrlsForEra('2024'),
  '2035': posterUrlsForEra('2035'),
};

/**
 * Dedicated pre-generated specimens for Q1–Q4 (Poster, Typography, Color Palette, Album Cover).
 */
const DEDICATED_SPECIMEN_POOLS: Partial<Record<SpecimenId, readonly string[]>> = {
  'q1-a': ['./src/assets/specimens/q1-a.jpg', './src/assets/specimens/q1-a__v1.jpg'],
  'q1-b': ['./src/assets/specimens/q1-b.jpg'],
  'q1-c': ['./src/assets/specimens/q1-c.jpg'],
  'q1-d': ['./src/assets/specimens/q1-d.jpg'],
  'q2-a': ['./src/assets/specimens/q2-a.jpg'],
  'q2-b': ['./src/assets/specimens/q2-b.jpg'],
  'q2-c': ['./src/assets/specimens/q2-c.jpg'],
  'q2-d': ['./src/assets/specimens/q2-d.jpg'],
  'q3-a': ['./src/assets/specimens/q3-a.jpg'],
  'q3-b': ['./src/assets/specimens/q3-b.jpg'],
  'q3-c': ['./src/assets/specimens/q3-c.jpg'],
  'q3-d': ['./src/assets/specimens/q3-d.jpg'],
  'q4-a': ['./src/assets/specimens/q4-a.jpg'],
  'q4-b': ['./src/assets/specimens/q4-b.jpg'],
  'q4-c': ['./src/assets/specimens/q4-c.jpg'],
  'q4-d': ['./src/assets/specimens/q4-d.jpg'],
};

export const ALL_SPECIMEN_IDS: SpecimenId[] = QUESTIONS.flatMap((q) =>
  q.options.map((opt) => opt.id)
);

/**
 * Builds a randomized per-session artwork queue for every quiz specimen:
 * - Q1–Q4 draw from their dedicated pre-generated specimen pools (shuffled when multiple variants exist).
 * - Q5–Q12 deal unique, non-repeating posters from each era's Fisher-Yates shuffled 4-poster deck,
 *   so every era appears in a different random poster sequence on every test run with zero API calls.
 */
export function buildSessionSpecimenQueues(): Record<SpecimenId, string[]> {
  const shuffledEraDecks: Record<EraId, string[]> = Object.fromEntries(
    ERA_ORDER.map((eraId) => [eraId, shuffleArray(STATIC_ERA_POSTER_POOLS[eraId])])
  ) as Record<EraId, string[]>;

  const eraDealCursor: Record<EraId, number> = Object.fromEntries(
    ERA_ORDER.map((eraId) => [eraId, 0])
  ) as Record<EraId, number>;

  const queues: Partial<Record<SpecimenId, string[]>> = {};

  for (const question of QUESTIONS) {
    for (const option of question.options) {
      const dedicated = DEDICATED_SPECIMEN_POOLS[option.id];
      if (dedicated) {
        queues[option.id] = shuffleArray(dedicated);
      } else {
        const deck = shuffledEraDecks[option.primaryEra];
        const offset = eraDealCursor[option.primaryEra] % deck.length;
        eraDealCursor[option.primaryEra] += 1;
        // Rotate the shuffled era deck so index 0 is a unique dealt poster for this question,
        // while still allowing local cycling through the remaining pre-generated posters in the lightbox.
        queues[option.id] = [...deck.slice(offset), ...deck.slice(0, offset)];
      }
    }
  }

  return queues as Record<SpecimenId, string[]>;
}
