import { PersistedSession, SessionVariants, TestId, UsedVariantHistory } from '../types/game';

const SESSION_KEY = 'dst03_expert_session_v1';
const HISTORY_KEY = 'dst03_used_variants_v1';
const SESSION_VERSION = 1;

export function loadSession(): PersistedSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedSession;
    if (!parsed || parsed.version !== SESSION_VERSION || !parsed.variants) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveSession(session: PersistedSession): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadUsedHistory(): UsedVariantHistory {
  const empty: UsedVariantHistory = {
    test01: [],
    test02: [],
    test03: [],
    test04: [],
    test05: [],
  };
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<UsedVariantHistory>;
    return {
      test01: Array.isArray(parsed.test01) ? parsed.test01 : [],
      test02: Array.isArray(parsed.test02) ? parsed.test02 : [],
      test03: Array.isArray(parsed.test03) ? parsed.test03 : [],
      test04: Array.isArray(parsed.test04) ? parsed.test04 : [],
      test05: Array.isArray(parsed.test05) ? parsed.test05 : [],
    };
  } catch {
    return empty;
  }
}

function saveUsedHistory(history: UsedVariantHistory): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Ignore storage errors
  }
}

function pickFreshVariant(poolIds: string[], usedIds: string[]): { picked: string; nextUsed: string[] } {
  const unseen = poolIds.filter((id) => !usedIds.includes(id));
  if (unseen.length > 0) {
    const picked = unseen[Math.floor(Math.random() * unseen.length)];
    return { picked, nextUsed: [...usedIds, picked] };
  }
  // All seen -> cycle cleanly while avoiding immediate last item
  const lastId = usedIds[usedIds.length - 1];
  const candidates = poolIds.filter((id) => id !== lastId);
  const list = candidates.length > 0 ? candidates : poolIds;
  const picked = list[Math.floor(Math.random() * list.length)];
  return { picked, nextUsed: [picked] };
}

export function allocateFreshVariants(pools: Record<TestId, string[]>): SessionVariants {
  const history = loadUsedHistory();
  const nextHistory: UsedVariantHistory = { ...history };
  const result = {} as SessionVariants;

  (['test01', 'test02', 'test03', 'test04', 'test05'] as TestId[]).forEach((key) => {
    const { picked, nextUsed } = pickFreshVariant(pools[key], history[key]);
    result[key] = picked;
    nextHistory[key] = nextUsed;
  });

  saveUsedHistory(nextHistory);
  return result;
}
