import { useCallback, useMemo, useState } from 'react';
import { STATIC_ERA_POSTER_POOLS, shuffleArray } from '../data/staticAssets';
import { ERA_ORDER, EraId } from '../types/designTest';

export interface EraPosterStore {
  posters: Record<EraId, string>;
  variantCountByEra: Record<EraId, number>;
  activePositionByEra: Record<EraId, number>;
  cyclePoster: (eraId: EraId) => void;
  reshufflePosters: () => void;
}

function buildShuffledPosterQueues(): Record<EraId, string[]> {
  return Object.fromEntries(
    ERA_ORDER.map((eraId) => [eraId, shuffleArray(STATIC_ERA_POSTER_POOLS[eraId])])
  ) as Record<EraId, string[]>;
}

function buildInitialIndices(): Record<EraId, number> {
  return Object.fromEntries(ERA_ORDER.map((eraId) => [eraId, 0])) as Record<EraId, number>;
}

/**
 * Pure static era-poster store with randomized per-session placement order.
 * Uses pre-generated posters bundled in /src/assets/posters/ with ZERO runtime API calls.
 */
export function useEraPosters(): EraPosterStore {
  const [queues, setQueues] = useState<Record<EraId, string[]>>(() => buildShuffledPosterQueues());
  const [indices, setIndices] = useState<Record<EraId, number>>(() => buildInitialIndices());

  const cyclePoster = useCallback((eraId: EraId) => {
    setIndices((prev) => {
      const len = queues[eraId]?.length ?? 1;
      return {
        ...prev,
        [eraId]: (prev[eraId] + 1) % len,
      };
    });
  }, [queues]);

  const reshufflePosters = useCallback(() => {
    setQueues(buildShuffledPosterQueues());
    setIndices(buildInitialIndices());
  }, []);

  const posters = useMemo(() => {
    return Object.fromEntries(
      ERA_ORDER.map((eraId) => {
        const list = queues[eraId];
        const idx = indices[eraId] ?? 0;
        return [eraId, list[idx] ?? list[0]];
      })
    ) as Record<EraId, string>;
  }, [queues, indices]);

  const variantCountByEra = useMemo(() => {
    return Object.fromEntries(
      ERA_ORDER.map((eraId) => [eraId, queues[eraId].length])
    ) as Record<EraId, number>;
  }, [queues]);

  const activePositionByEra = useMemo(() => {
    return Object.fromEntries(
      ERA_ORDER.map((eraId) => [eraId, (indices[eraId] ?? 0) + 1])
    ) as Record<EraId, number>;
  }, [indices]);

  return useMemo(
    () => ({
      posters,
      variantCountByEra,
      activePositionByEra,
      cyclePoster,
      reshufflePosters,
    }),
    [posters, variantCountByEra, activePositionByEra, cyclePoster, reshufflePosters]
  );
}
