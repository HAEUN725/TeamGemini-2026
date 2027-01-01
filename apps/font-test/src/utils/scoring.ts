import { ARCHETYPE_ORDER, FontArchetypeId } from '../data/fontArchetypes';
import { QUIZ_QUESTIONS } from '../data/questions';

export interface ScoreResult {
  winner: FontArchetypeId;
  scores: Record<FontArchetypeId, number>;
  primaryHits: Record<FontArchetypeId, number>;
}

/**
 * Computes the winning Font Archetype from 8 selected option IDs.
 * Primary choice adds +3, secondary affinity adds +1.
 * Ties are resolved deterministically by:
 * 1) Higher number of primary hits
 * 2) More recent question preference (later questions carry final weight)
 */
export function calculateFontArchetype(selectedOptionIds: string[]): ScoreResult {
  const scores: Record<FontArchetypeId, number> = {
    helvetica: 0,
    gungseo: 0,
    pixel: 0,
    serif: 0,
    impact: 0,
    script: 0,
    monospace: 0,
    playful: 0,
  };

  const primaryHits: Record<FontArchetypeId, number> = {
    helvetica: 0,
    gungseo: 0,
    pixel: 0,
    serif: 0,
    impact: 0,
    script: 0,
    monospace: 0,
    playful: 0,
  };

  const recencyWeight: Record<FontArchetypeId, number> = {
    helvetica: 0,
    gungseo: 0,
    pixel: 0,
    serif: 0,
    impact: 0,
    script: 0,
    monospace: 0,
    playful: 0,
  };

  selectedOptionIds.forEach((optionId, qIndex) => {
    const question = QUIZ_QUESTIONS[qIndex];
    if (!question) return;
    const option = question.options.find((opt) => opt.id === optionId);
    if (!option) return;

    scores[option.primary] += 3;
    primaryHits[option.primary] += 1;
    recencyWeight[option.primary] += qIndex + 1;

    scores[option.secondary] += 1;
    recencyWeight[option.secondary] += (qIndex + 1) * 0.25;
  });

  const sorted = [...ARCHETYPE_ORDER].sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    if (primaryHits[b] !== primaryHits[a]) return primaryHits[b] - primaryHits[a];
    return recencyWeight[b] - recencyWeight[a];
  });

  return {
    winner: sorted[0],
    scores,
    primaryHits,
  };
}
