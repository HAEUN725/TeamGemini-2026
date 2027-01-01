import { EndingDefinition, EndingId, SavedRunState } from '../types/game';

export const ENDINGS: Record<EndingId, EndingDefinition> = {
  LEGENDARY_DESIGNER: {
    id: 'LEGENDARY_DESIGNER',
    number: 1,
    name: '전설의 디자이너',
    honorific: '픽셀 위의 마에스트로',
    headlineTemplate: (day) => `당신은 ${day}일간의 수정 지옥을 완벽히 정복했습니다!`,
    description:
      '클라이언트의 기상천외한 피드백을 논리와 감각으로 모두 설득해 냈습니다. 멘탈도 지키고 포트폴리오에 넣을 만한 작업물까지 남긴 업계의 살아있는 전설입니다.',
    unlockHint: '5일 생존 · 멘탈 38 이상 · 만족도 62 이상 · 완성도 62 이상 달성',
    accentHex: '#0038FF',
  },
  CAFFEINE_LIFEFORM: {
    id: 'CAFFEINE_LIFEFORM',
    number: 2,
    name: '카페인으로 움직이는 생명체',
    honorific: '혈중 아메리카노 농도 98%',
    headlineTemplate: (day) => `당신은 ${day}일 차에 영혼을 갈아 마감을 사수했습니다.`,
    description:
      '심장이 에스프레소 머신처럼 뛰고 모니터의 픽셀이 두 개로 보이지만, 어쨌든 마감 시간 안에 납품했습니다. 입에서 “컨트롤+S...”라는 잠꼬대가 새어 나옵니다.',
    unlockHint: '5일 생존 · 멘탈 37 이하 또는 야근/카페인 선택 누적 3회 이상으로 완주',
    accentHex: '#16A34A',
  },
  REVISION_COLLECTOR: {
    id: 'REVISION_COLLECTOR',
    number: 3,
    name: '수정 요청 수집가',
    honorific: '인간 예스맨 매크로',
    headlineTemplate: (day) => `당신은 ${day}일 차에도 “네, 바로 수정할게요!”를 외쳤습니다.`,
    description:
      '클라이언트는 당신을 세상에서 가장 일 잘하는 디자이너라고 극찬하지만, 포스터는 이미 로고와 QR코드와 무지개 그라디언트가 뒤섞인 괴물이 되었습니다. 그리고 다음 프로젝트 계약서가 또 도착했습니다.',
    unlockHint: '5일 생존 · 클라이언트 만족도 70 이상 · 완성도 62 미만으로 완주',
    accentHex: '#0038FF',
  },
  ARTIST_PRIDE: {
    id: 'ARTIST_PRIDE',
    number: 4,
    name: '예술가의 자존심',
    honorific: '타협 없는 그리드 수호자',
    headlineTemplate: (day) => `당신은 ${day}일 동안 단 1px의 타협도 허락하지 않았습니다.`,
    description:
      '클라이언트의 표정은 싸늘하게 식었지만, 타이포그래피와 여백의 비례만큼은 현대미술관에 걸려도 손색없는 걸작이 탄생했습니다. 디자인 커뮤니티에서 조용히 박수가 쏟아집니다.',
    unlockHint: '5일 생존 · 프로젝트 완성도 68 이상 · 클라이언트 만족도 55 미만으로 완주',
    accentHex: '#141416',
  },
  RESIGNATION: {
    id: 'RESIGNATION',
    number: 5,
    name: '퇴사 엔딩',
    honorific: '자유를 찾은 퇴사자',
    headlineTemplate: (day) => `당신은 ${day}일 차에 퇴사했습니다.`,
    description:
      '바탕화면의 퇴사신청서.txt가 마침내 프린터로 출력되었습니다. 사옥 문을 나서는 순간 미세먼지 가득한 공기가 알프스 산맥처럼 상쾌하게 느껴집니다.',
    unlockHint: '멘탈 HP가 0이 되거나 퇴사신청서 실행 선택지 선택',
    accentHex: '#E11D48',
  },
  FREELANCER_INDEPENDENCE: {
    id: 'FREELANCER_INDEPENDENCE',
    number: 6,
    name: '프리랜서 독립 엔딩',
    honorific: '1인 스튜디오 대표 (선입금 필수)',
    headlineTemplate: (day) => `당신은 ${day}일 차에 사원증을 내려놓고 독립했습니다.`,
    description:
      '무리한 무료 수정과 5분 컷 요구에 단호하게 선을 긋다 보니 깨달았습니다. “차라리 내 이름으로 계약서 쓰고 수정 횟수 당 추가금을 받자!” 오늘부터 수정은 2회까지만 무료입니다.',
    unlockHint: '5일 생존 · 단호한 원칙 고수/거절 선택 4회 이상 · 멘탈 45 이상 유지',
    accentHex: '#0D9488',
  },
  AI_HANDOVER: {
    id: 'AI_HANDOVER',
    number: 7,
    name: 'AI에게 업무 인계 엔딩',
    honorific: '프롬프트 연금술사',
    headlineTemplate: (day) => `당신은 ${day}일 차에 모든 실무를 자동화 스크립트에 넘겼습니다.`,
    description:
      '귀찮은 시안 생성과 배경 합성을 전부 매크로와 생성형 툴에 떠넘겼습니다. 포스터 구석의 캐릭터 손가락이 7개지만 클라이언트는 “오, 요즘 트렌드인가 봐요!”라며 대만족했습니다.',
    unlockHint: '5일 생존 · 자동화/AI 떠넘기기 관련 선택 3회 이상 선택',
    accentHex: '#7C3AED',
  },
  LEGENDARY_FINAL_FILE: {
    id: 'LEGENDARY_FINAL_FILE',
    number: 8,
    name: '전설의 FINAL 파일 엔딩',
    honorific: '진짜_최종_최최종_v37 수호자',
    headlineTemplate: (day) => `당신은 ${day}일 만에 최종 파일 37개를 연성했습니다.`,
    description:
      'PROJECT_FINAL_진짜최종_이거인쇄_수정4_다시_최최종.psd... 이제 본인도 어떤 파일이 진짜 최종본인지 알 수 없습니다. 하드디스크 용량이 비명을 지릅니다.',
    unlockHint: '5일 생존 · 최종 파일 개수 25개 이상 누적',
    accentHex: '#D97706',
  },
};

export function evaluateEnding(state: SavedRunState): EndingId {
  // 1. Immediate resignation / mental zero
  if (state.resignTriggered || state.mental <= 0) {
    return 'RESIGNATION';
  }

  // 2. AI / Macro reliance specialist
  if (state.aiRelianceCount >= 4) {
    return 'AI_HANDOVER';
  }

  // 3. Legendary FINAL file hoarder (dedicated file-versioning choices)
  if (state.finalFileCount >= 36) {
    return 'LEGENDARY_FINAL_FILE';
  }

  // 4. Revision Collector (extreme yes-man: high client satisfaction, sacrificed poster craft)
  if (state.satisfaction >= 70 && state.completion <= 58) {
    return 'REVISION_COLLECTOR';
  }

  // 5. Artist's Pride (high craft, sacrificed client satisfaction)
  if (state.completion >= 70 && state.satisfaction <= 54) {
    return 'ARTIST_PRIDE';
  }

  // 6. Freelancer Independence (high boundary-setting + solid mental)
  if (state.rebellionCount >= 6 && state.mental >= 48) {
    return 'FREELANCER_INDEPENDENCE';
  }

  // 7. Legendary Designer (balanced excellence across all 3 pillars)
  if (state.mental >= 36 && state.satisfaction >= 64 && state.completion >= 64) {
    return 'LEGENDARY_DESIGNER';
  }

  // 8. Caffeine Lifeform (low mental or heavy caffeine/all-nighters)
  if (state.mental <= 30 || state.caffeineCount >= 4) {
    return 'CAFFEINE_LIFEFORM';
  }

  // Deterministic tie-breakers across playstyles
  if (state.finalFileCount >= 31) return 'LEGENDARY_FINAL_FILE';
  if (state.aiRelianceCount >= 3) return 'AI_HANDOVER';
  if (state.satisfaction >= state.completion + 12) return 'REVISION_COLLECTOR';
  if (state.completion >= state.satisfaction + 12) return 'ARTIST_PRIDE';
  if (state.rebellionCount >= 4 && state.mental >= 45) return 'FREELANCER_INDEPENDENCE';
  if (state.mental <= 42 || state.caffeineCount >= 3) return 'CAFFEINE_LIFEFORM';
  return 'LEGENDARY_DESIGNER';
}

// 12x12 pixel art icon grids for each ending (used in both SVG UI & Canvas PNG generator)
// Legend: '.' = transparent, 'K' = #141416 (black), 'W' = #FFFFFF, 'B' = #0038FF (cobalt),
// 'G' = #16EF62 (neon green), 'R' = #EF233C (red), 'Y' = #FACC15 (gold), 'C' = #92400E (coffee), 'P' = #8B5CF6 (purple), 'S' = #CBD5E1 (silver)
export const ENDING_PIXEL_GRIDS: Record<EndingId, string[]> = {
  LEGENDARY_DESIGNER: [
    '...KKKKKK...',
    '..KYYYYYYK..',
    '.KYYBYYBYYK.',
    '.KYYYYYYYYK.',
    '..KKYYYYKK..',
    '....KKKK....',
    '....KYYK....',
    '...KKYYKK...',
    '..KBBBBBBK..',
    '..KBWWWWBK..',
    '..KKKKKKKK..',
    '............',
  ],
  CAFFEINE_LIFEFORM: [
    '....K..K....',
    '...K..K.....',
    '....K..K....',
    '..KKKKKKKK..',
    '..KWWWWWWKK.',
    '..KCCCCCCK.K',
    '..KCCCCCCK.K',
    '..KCCCCCCKK.',
    '..KWWWWWWK..',
    '...KKKKKK...',
    '.KKKKKKKKKK.',
    '............',
  ],
  REVISION_COLLECTOR: [
    '..KKKKKKKK..',
    '.KWWWWWWWWK.',
    '.KWBBBBBBWK.',
    '.KWWWWWWWWK.',
    '.KWGGGGGGWK.',
    '.KWWWWWWWWK.',
    '..KKKKKKWWK.',
    '.......KWWK.',
    '.......KKKK.',
    '..KK..KK....',
    '..KK..KK....',
    '............',
  ],
  ARTIST_PRIDE: [
    '.......KKK..',
    '......KBBBK.',
    '.....KBBBBK.',
    '....KYYYYK..',
    '...KYYYYK...',
    '..KYYYYK....',
    '.KSSSSK.....',
    '.KSSSK......',
    'KKKK........',
    'KRRK........',
    'KK..........',
    '............',
  ],
  RESIGNATION: [
    '..KKKKKKKK..',
    '..KWWWWWWK..',
    '..KWRRRRWK..',
    '..KWWWWWWK..',
    '..KWKKKKWK..',
    '..KWWWWWWK..',
    '..KWKKKKWK..',
    '..KWWWWWWK..',
    '..KKKKGGGGK.',
    '.....KGGGGK.',
    '......KKKK..',
    '............',
  ],
  FREELANCER_INDEPENDENCE: [
    '...KKKKKK...',
    '..KBBBBBBK..',
    '.KBBWWWWBBK.',
    '.KBWKKKKWBK.',
    '.KBBWWWWBBK.',
    '..KBBBBBBK..',
    '...KKYYKK...',
    '..KKKKKKKK..',
    '.KGGGGGGGGK.',
    '.KGWWWWWWGK.',
    '.KKKKKKKKKK.',
    '............',
  ],
  AI_HANDOVER: [
    '.....KK.....',
    '.....YY.....',
    '..KKKKKKKK..',
    '.KPPPPPPPPK.',
    '.KPWWPPWWPK.',
    '.KPGKPPKGPK.',
    '.KPPPPPPPPK.',
    '.KPPKKKKPPK.',
    '..KKKKKKKK..',
    '...KK..KK...',
    '..KKK..KKK..',
    '............',
  ],
  LEGENDARY_FINAL_FILE: [
    '.KKKKKK.....',
    '.KYYYYKKKKK.',
    '.KWWWWYYYYK.',
    '..KKKKWWWWKK',
    '...KYYYYYYYY',
    '...KWWWWWWWW',
    '....KKKKYYYY',
    '....KRRRRRRR',
    '....KRWWWWWR',
    '....KRRRRRRR',
    '....KKKKKKKK',
    '............',
  ],
};

export const PIXEL_PALETTE: Record<string, string> = {
  K: '#141416',
  W: '#FFFFFF',
  B: '#0038FF',
  G: '#16A34A',
  R: '#E11D48',
  Y: '#F59E0B',
  C: '#78350F',
  P: '#7C3AED',
  S: '#94A3B8',
};
