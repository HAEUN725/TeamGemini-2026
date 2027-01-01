import { useCallback, useMemo, useState } from 'react';
import { ALL_SPECIMEN_IDS, buildSessionSpecimenQueues } from '../data/staticAssets';
import { SpecimenId } from '../types/designTest';

export interface SpecimenImageStore {
  images: Record<SpecimenId, string>;
  variantCountById: Record<SpecimenId, number>;
  activePositionById: Record<SpecimenId, number>;
  cycleSpecimenVariant: (id: SpecimenId) => void;
  reshuffleSpecimens: () => void;
}

function buildInitialSpecimenIndices(): Record<SpecimenId, number> {
  return Object.fromEntries(ALL_SPECIMEN_IDS.map((id) => [id, 0])) as Record<SpecimenId, number>;
}

/**
 * Pure static quiz-artwork store with randomized per-session era poster placement.
 * Uses pre-generated static assets bundled in /src/assets/ with ZERO runtime API calls.
 */
export function useSpecimenImages(): SpecimenImageStore {
  const [queues, setQueues] = useState<Record<SpecimenId, string[]>>(() =>
    buildSessionSpecimenQueues()
  );
  const [indices, setIndices] = useState<Record<SpecimenId, number>>(() =>
    buildInitialSpecimenIndices()
  );

  const cycleSpecimenVariant = useCallback(
    (id: SpecimenId) => {
      setIndices((prev) => {
        const len = queues[id]?.length ?? 1;
        if (len < 2) return prev;
        return {
          ...prev,
          [id]: (prev[id] + 1) % len,
        };
      });
    },
    [queues]
  );

  const reshuffleSpecimens = useCallback(() => {
    setQueues(buildSessionSpecimenQueues());
    setIndices(buildInitialSpecimenIndices());
  }, []);

  const images = useMemo(() => {
    return Object.fromEntries(
      ALL_SPECIMEN_IDS.map((id) => {
        const list = queues[id];
        const idx = indices[id] ?? 0;
        return [id, list[idx] ?? list[0]];
      })
    ) as Record<SpecimenId, string>;
  }, [queues, indices]);

  const variantCountById = useMemo(() => {
    return Object.fromEntries(ALL_SPECIMEN_IDS.map((id) => [id, queues[id].length])) as Record<
      SpecimenId,
      number
    >;
  }, [queues]);

  const activePositionById = useMemo(() => {
    return Object.fromEntries(ALL_SPECIMEN_IDS.map((id) => [id, (indices[id] ?? 0) + 1])) as Record<
      SpecimenId,
      number
    >;
  }, [indices]);

  return useMemo(
    () => ({
      images,
      variantCountById,
      activePositionById,
      cycleSpecimenVariant,
      reshuffleSpecimens,
    }),
    [images, variantCountById, activePositionById, cycleSpecimenVariant, reshuffleSpecimens]
  );
}
