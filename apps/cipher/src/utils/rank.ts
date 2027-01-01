import type { RankInfo } from '../types/game';

export function formatDuration(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, '0')).join(':');
}

export function evaluateRank(totalHints: number, totalWrong: number): RankInfo {
  if (totalHints === 0 && totalWrong <= 3) {
    return {
      id: 'HUMAN_DECODER',
      title: '인간 해독기',
      code: 'CLASS S · OMEGA',
      percentile: 'TOP 0.1%',
      summary: '단 하나의 힌트도 열지 않고 모든 이중 규칙과 역전 구조를 단독으로 관통했습니다.',
    };
  }
  if (totalHints <= 2 && totalWrong <= 8) {
    return {
      id: 'MASTER_DECODER',
      title: '마스터 디코더',
      code: 'CLASS A · PRIME',
      percentile: 'TOP 1%',
      summary: '최소한의 단서만으로 복합 암호 체계의 문법과 반전을 정밀하게 복원했습니다.',
    };
  }
  if (totalHints <= 5 && totalWrong <= 15) {
    return {
      id: 'CRYPTANALYST',
      title: '암호 분석관',
      code: 'CLASS B · SENIOR',
      percentile: 'TOP 5%',
      summary: '체계적인 가설 검증과 교차 추론으로 7개의 기밀 문서를 안정적으로 해독했습니다.',
    };
  }
  if (totalHints <= 9 && totalWrong <= 25) {
    return {
      id: 'LOGIC_DECODER',
      title: '논리 해독가',
      code: 'CLASS C · ANALYST',
      percentile: 'TOP 15%',
      summary: '모순된 단서와 함정을 끈기 있게 분리하여 최종 암호실의 잠금을 해제했습니다.',
    };
  }
  if (totalHints <= 14) {
    return {
      id: 'PATTERN_TRACKER',
      title: '패턴 추적자',
      code: 'CLASS D · FIELD',
      percentile: 'TOP 35%',
      summary: '반복적인 시도와 관찰을 통해 숨겨진 규칙의 실마리를 끝까지 추적했습니다.',
    };
  }
  return {
    id: 'INITIATE',
    title: '암호 입문자',
    code: 'CLASS E · INITIATE',
    percentile: 'CLEARED',
    summary: '모든 암호의 문을 열어냈습니다. 다음 도전에서는 힌트 없이 직접 규칙을 추론해 보세요.',
  };
}
