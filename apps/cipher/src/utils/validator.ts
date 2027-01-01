import type { PuzzleId } from '../types/game';
import { formatForVault, normalizeAnswer, sha256Hex } from './crypto';

const HASH_SALT = 'CIPHER_LAB_OMEGA_2026::';

/**
 * Salted SHA-256 digests of normalized answers.
 * Strictly decoupled from puzzle display data so plaintext keys are never stored in UI code.
 */
const ANSWER_DIGESTS: Record<PuzzleId, string> = {
  1: 'af383d477116ff50c88072955bec777e5aeed3d5606bbf9382f9ae4af47940c5',
  2: '72949b41a12c6e9509354a6d480c1e006992e29f92963c5e71134766d187171b',
  3: '0978642f3dbf1e6f06211bc27910f40483f7159a685ec8a637d6bc7418f82adc',
  4: '8342ff5915e637d5c494b56a60f85442bfb40d0bf2b9c54eea3b6322c7ad732d',
  5: '1906a61667b427d6ff19a905a010328b0438f91b63b5c7858962db1af9c32526',
  6: '48a3688619f31b2da7eef22fa4d70342de305534924c20adf8dfcb70165d5290',
  7: '62912211742f070af36eaad9f71a8c3e10042b815232cd2e18da6f89c19c9687',
};

export interface ValidationOutcome {
  isValid: boolean;
  formattedKey: string;
}

export function verifyPuzzleAnswer(puzzleId: PuzzleId, rawInput: string): ValidationOutcome {
  const normalized = normalizeAnswer(puzzleId, rawInput);
  if (!normalized) {
    return { isValid: false, formattedKey: '' };
  }
  const digest = sha256Hex(`${HASH_SALT}${puzzleId}:${normalized}`);
  const isValid = digest === ANSWER_DIGESTS[puzzleId];
  return {
    isValid,
    formattedKey: isValid ? formatForVault(puzzleId, rawInput) : '',
  };
}
