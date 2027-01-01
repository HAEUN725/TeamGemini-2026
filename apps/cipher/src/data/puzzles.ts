import type { PuzzleId, PuzzleMeta } from '../types/game';

export interface GlyphCoord {
  /** Number of straight edges on outer geometric frame (1..6) */
  edges: 1 | 2 | 3 | 4 | 5 | 6;
  /** Dot position on 5-node reticle: 1=Top, 2=Right, 3=Bottom, 4=Left, 5=Center */
  pos: 1 | 2 | 3 | 4 | 5;
}

export interface File01Data {
  calibrationRows: Array<{ id: string; signal: string; reading: string }>;
  targetChannels: Array<{ id: string; signal: string }>;
  footnote: string;
}

export interface File02Data {
  documentRef: string;
  sentences: string[];
  auditStamp: string;
  footnote: string;
}

export interface File03Data {
  stations: Array<{ name: string; offsetLabel: string; note?: boolean }>;
  patchNote: string;
  logs: Array<{ id: string; station: string; localTimestamp: string; event: string }>;
  extractionRule: string;
}

export interface File04Data {
  examples: Array<{ word: string; glyphs: GlyphCoord[] }>;
  targetGlyphs: GlyphCoord[];
  footnote: string;
}

export interface File05Data {
  rules: string[];
  suspects: Array<{
    name: string;
    role: string;
    statements: [string, string];
  }>;
}

export interface File06Data {
  ciphertext: string[];
  tracks: Array<{
    code: string;
    sourceFile: string;
    directive: string;
  }>;
  calibrationSample: {
    cipherLetter: string;
    cipherValue: number;
    entries: Array<{ label: string; example: string; value: number }>;
    totalShift: number;
    resultCalc: string;
  };
}

export interface File07Chamber {
  id: 'Y' | 'U' | 'N' | 'A';
  label: string;
  mode: 'glyph' | 'text';
  glyphs?: GlyphCoord[];
  letters?: string[];
  protocol: string;
}

export interface File07Data {
  orderingDirective: string;
  arithmeticLegend: string;
  chambers: File07Chamber[];
}

export function letterToGlyphCoord(char: string): GlyphCoord {
  const code = char.toUpperCase().charCodeAt(0) - 64;
  if (code < 1 || code > 26) {
    throw new Error(`Invalid glyph letter: ${char}`);
  }
  const edges = (Math.floor((code - 1) / 5) + 1) as GlyphCoord['edges'];
  const pos = (((code - 1) % 5) + 1) as GlyphCoord['pos'];
  return { edges, pos };
}

export function wordToGlyphCoords(word: string): GlyphCoord[] {
  return word.split('').map(letterToGlyphCoord);
}

export const PUZZLE_METAS: Record<PuzzleId, PuzzleMeta> = {
  1: {
    id: 1,
    fileCode: 'FILE 01',
    docNumber: 'DOC-01 · OPTIC-7',
    classification: 'LEVEL I · RESTRICTED',
    title: '거짓된 규칙',
    subtitle: '숫자의 값을 계산하려 드는 순간, 이미 함정에 빠졌다.',
    difficulty: '★★★☆☆',
    inputFormatHint: '6자리 숫자 코드',
    placeholder: '6자리 숫자 입력 (예: 000000)',
    vaultTag: '6-DIGIT CODE',
    hints: [
      {
        level: 1,
        label: '힌트 1 · 관찰 포인트',
        text: '숫자의 크기나 사칙연산은 모두 버리세요. 화면의 디지털 표시기에 각 숫자가 어떤 형태로 그려져 있는지 물리적인 구조를 관찰하세요.',
      },
      {
        level: 2,
        label: '힌트 2 · 핵심 규칙 암시',
        text: '모든 숫자는 최대 7개의 막대(세그먼트)로 표시됩니다. 왜 400이 147보다 훨씬 큰 전류(16mA)를 소모했는지 막대의 개수로 비교해 보세요.',
      },
      {
        level: 3,
        label: '힌트 3 · 해독 방법',
        text: '세 자리 숫자에서 불이 켜진 막대의 총합이 오른쪽 측정값(mA)입니다(예: 1은 2개, 7은 3개, 8은 7개). 아래 CH-A, CH-B, CH-C 각각의 점등 막대 합(2자리씩)을 구해 순서대로 이어 붙이세요.',
      },
    ],
  },
  2: {
    id: 2,
    fileCode: 'FILE 02',
    docNumber: 'DOC-02 · AUDIT-26',
    classification: 'LEVEL II · CONFIDENTIAL',
    title: '사라진 문장',
    subtitle: '평범한 감사 보고서 속에 원문이 감춰져 있다.',
    difficulty: '★★★★☆',
    inputFormatHint: '6글자 영어 단어',
    placeholder: '영어 단어 입력',
    vaultTag: '6-LETTER WORD',
    hints: [
      {
        level: 1,
        label: '힌트 1 · 관찰 포인트',
        text: '문장의 내용이나 비유를 해석할 필요는 없습니다. 문서 하단의 감사 기록(CLAUSES: 06, MAX WORD SPAN: 26)이 가리키는 수치에 주목하세요.',
      },
      {
        level: 2,
        label: '힌트 2 · 핵심 규칙 암시',
        text: '문서는 정확히 6개의 문장으로 구성되어 있으며, 모든 문장은 26단어 이하입니다. 영어 알파벳의 개수(26)와 각 문장의 길이를 연결해 보세요.',
      },
      {
        level: 3,
        label: '힌트 3 · 해독 방법',
        text: '1번부터 6번까지 각 문장에 포함된 단어의 총 개수를 정확히 세어 보세요. 그 숫자를 알파벳 순서(A=1, B=2, …, Z=26)로 치환하면 6글자 영어 단어가 드러납니다.',
      },
    ],
  },
  3: {
    id: 3,
    fileCode: 'FILE 03',
    docNumber: 'DOC-03 · CHRONO-402',
    classification: 'LEVEL III · SECRET',
    title: '두 개의 시간',
    subtitle: '시계가 고장 난 것이 아니라, 서 있던 기준이 달랐다.',
    difficulty: '★★★★☆',
    inputFormatHint: '6자리 숫자 코드',
    placeholder: '6자리 숫자 입력',
    vaultTag: '6-DIGIT INTERVAL',
    hints: [
      {
        level: 1,
        label: '힌트 1 · 관찰 포인트',
        text: '로그에 찍힌 시각을 그대로 비교하면 선후관계가 완전히 뒤섞입니다. 각 관측소의 표준시 테이블과 TOKYO-B 하단의 패치 주석(*)을 반드시 확인하세요.',
      },
      {
        level: 2,
        label: '힌트 2 · 핵심 규칙 암시',
        text: '모든 기록을 단일 기준(UTC)으로 환산해야 합니다. SEOUL은 9시간을 빼고, NEW YORK과 설정 오류가 난 TOKYO-B는 모두 5시간을 더해야 합니다. 자정 전후 날짜 변경에 유의하세요.',
      },
      {
        level: 3,
        label: '힌트 3 · 해독 방법',
        text: '7개 로그를 UTC로 변환하면 11월 14일 23:12 UTC부터 11월 15일 01:43 UTC 사이에 정렬됩니다. 정렬된 1번→2번, 3번→5번, 6번→7번 사이의 시간 차이(분, 2자리씩)를 순서대로 결합하세요.',
      },
    ],
  },
  4: {
    id: 4,
    fileCode: 'FILE 04',
    docNumber: 'DOC-04 · LEXICON-X',
    classification: 'LEVEL IV · TOP SECRET',
    title: '존재하지 않는 알파벳',
    subtitle: '임의의 낙서가 아니다. 구조를 갖춘 하나의 문자 체계다.',
    difficulty: '★★★★★',
    inputFormatHint: '6글자 영어 단어',
    placeholder: '영어 단어 입력',
    vaultTag: '6-LETTER GLYPH KEY',
    hints: [
      {
        level: 1,
        label: '힌트 1 · 관찰 포인트',
        text: '문제에 제시된 6개 기호는 예시에 한 번도 나오지 않은 알파벳으로만 이루어져 있습니다. 단순 암기가 아니라 각 기호를 "외곽 도형"과 "내부 점의 위치"로 분해해 관찰하세요.',
      },
      {
        level: 2,
        label: '힌트 2 · 핵심 규칙 암시',
        text: '알파벳 A~Z를 5글자씩 묶어 보세요(A~E, F~J, K~O, P~T, U~Y, Z). 외곽 도형을 이루는 선(변)의 개수가 1개에서 6개까지 늘어날수록 묶음이 이동합니다.',
      },
      {
        level: 3,
        label: '힌트 3 · 해독 방법',
        text: '외곽 변이 k개일 때 기본값은 (k−1)×5입니다(1선=0, 2선=5, 삼각형=10, 사각형=15, 오각형=20, 육각형=25). 여기에 내부 점 위치(위=1, 오른쪽=2, 아래=3, 왼쪽=4, 중앙=5)를 더해 A=1..Z=26으로 해독하세요.',
      },
    ],
  },
  5: {
    id: 5,
    fileCode: 'FILE 05',
    docNumber: 'DOC-05 · TRIBUNAL-05',
    classification: 'LEVEL V · TOP SECRET',
    title: '모순된 증언',
    subtitle: '다섯 명의 진술 중 거짓은 정확히 둘. 그러나 편견을 버려라.',
    difficulty: '★★★★★',
    inputFormatHint: '인물 영문명-4자리 코드 (예: NAME-0000)',
    placeholder: 'NAME-0000 형식 입력',
    vaultTag: 'SUSPECT & CODE',
    hints: [
      {
        level: 1,
        label: '힌트 1 · 관찰 포인트',
        text: '먼저 4자리 코드는 보류하고, 5명의 첫 번째 증언(①)만으로 진실 화자 3명과 거짓말쟁이 2명을 가려내야 합니다. KAI의 "MIN은 거짓말쟁이이다"를 참/거짓으로 나누어 가정해 보세요.',
      },
      {
        level: 2,
        label: '힌트 2 · 핵심 규칙 암시',
        text: 'MIN이 거짓말쟁이라고 가정하면 곧바로 모순이 생깁니다. 따라서 MIN은 진실 화자, KAI는 거짓말쟁이입니다. 또한 거짓말쟁이의 두 번째 증언(②)을 반대로 뒤집으면 유효한 코드 조건이 됩니다.',
      },
      {
        level: 3,
        label: '힌트 3 · 해독 방법',
        text: '진실(MIN·YUNA·JIN)과 거짓(SORA·KAI)을 확정하면, SORA의 ①이 거짓이므로 범인은 진실 화자 중 1명으로 좁혀집니다. 이후 MIN·YUNA·JIN의 ②와 SORA(합 ≥ 21)·KAI(셋째 자리 < 2)의 반대 조건을 모두 만족하는 서로 다른 4자리 숫자를 찾으세요.',
      },
    ],
  },
  6: {
    id: 6,
    fileCode: 'FILE 06',
    docNumber: 'DOC-06 · INVERSE-06',
    classification: 'LEVEL VI · BLACK VAULT',
    title: '해독된 문서의 함정',
    subtitle: '지금까지 통과하며 입력한 답에는 또 다른 얼굴이 숨어 있다.',
    difficulty: '★★★★★',
    inputFormatHint: '6글자 영어 단어',
    placeholder: '영어 단어 입력',
    vaultTag: 'INVERSE KEYWORD',
    hints: [
      {
        level: 1,
        label: '힌트 1 · 관찰 포인트',
        text: '단서 보관함에 기록된 FILE 01~04의 정답을 모두 꺼내어 1열부터 6열까지 세로로 나란히 적어 보세요. 네 개의 해독 키 모두 정확히 6자리(또는 6글자)입니다.',
      },
      {
        level: 2,
        label: '힌트 2 · 핵심 규칙 암시',
        text: '각 파일의 규칙을 정반대로 적용해 6개 숫자를 추출합니다. F01은 꺼진 막대 수(7−점등), F02는 역순 알파벳(Z=1..A=26), F03은 6자리 역순 배열, F04는 기호의 외곽 변 개수(1~6)입니다.',
      },
      {
        level: 3,
        label: '힌트 3 · 해독 방법',
        text: '각 열(1~6)마다 추출한 4개의 숫자를 모두 더해 SHIFT를 구한 뒤, 암호문 L J O H J T(12, 10, 15, 8, 10, 20)에서 각각 빼세요. 결과가 0 이하이면 1~26이 될 때까지 26을 더해 알파벳으로 읽으세요.',
      },
    ],
  },
  7: {
    id: 7,
    fileCode: 'FILE 07',
    docNumber: 'DOC-07 · OMEGA-FINAL',
    classification: 'OMEGA · FINAL LOCK',
    title: '최종 암호',
    subtitle: '여섯 개의 열쇠가 하나의 문장으로 수렴한다.',
    difficulty: '★★★★★+',
    inputFormatHint: '4단어 영문 문장 (공백 구분)',
    placeholder: '영문 문장 입력 (예: WORD WORD WORD WORD)',
    vaultTag: 'FINAL PASSPHRASE',
    hints: [
      {
        level: 1,
        label: '힌트 1 · 관찰 포인트',
        text: '4개의 체임버(Y, U, N, A)는 섞여 있습니다. FILE 05의 정답에서 인물의 영문 이름 4글자와 4자리 숫자를 1:1로 대응시켜 문장의 올바른 어순을 먼저 찾으세요.',
      },
      {
        level: 2,
        label: '힌트 2 · 핵심 규칙 암시',
        text: '체임버 N과 Y의 기호는 먼저 FILE 04 문법으로 알파벳 번호(1~26)로 읽은 뒤, 각각 FILE 01과 FILE 03의 6자리 코드를 2자리씩 3쌍으로 나누어 빼세요. 체임버 U와 A는 각 글자를 A=1..Z=26으로 변환해 해당 파일 키로 연산합니다.',
      },
      {
        level: 3,
        label: '힌트 3 · 해독 방법',
        text: '순서는 N(1) → U(4) → Y(8) → A(9)입니다. N은 기호 3글자에서 FILE 01 세 쌍을 빼고, U는 RITOYR에서 FILE 04를 빼며, Y는 기호 3글자에서 FILE 03 세 쌍을 뺍니다(0 이하는 +26 반복). A는 ONMMKT에서 FILE 02를 빼고 FILE 06을 더해 4단어 문장을 완성하세요.',
      },
    ],
  },
};

export const FILE_01_DATA: File01Data = {
  calibrationRows: [
    { id: 'CAL-01', signal: '147', reading: '09' },
    { id: 'CAL-02', signal: '801', reading: '15' },
    { id: 'CAL-03', signal: '244', reading: '13' },
    { id: 'CAL-04', signal: '708', reading: '16' },
    { id: 'CAL-05', signal: '128', reading: '14' },
    { id: 'CAL-06', signal: '400', reading: '16' },
  ],
  targetChannels: [
    { id: 'CH-A', signal: '953' },
    { id: 'CH-B', signal: '613' },
    { id: 'CH-C', signal: '895' },
  ],
  footnote:
    '계측 메모: 본 광학 계수기는 수치 크기가 아닌 7분할 표시 소자의 활성 부하(mA)를 합산한다. CH-A, CH-B, CH-C의 측정값(각 2자리)을 순서대로 결합하라.',
};

export const FILE_02_DATA: File02Data = {
  documentRef: 'INTERCEPTED ARCHIVE MEMO · SECTOR 02',
  sentences: [
    'Throughout the winter audit our clerks reviewed every sealed ledger inside the lower vault without finding any altered ink.',
    'Most margins appeared completely ordinary under bright tungsten lamps.',
    'Reviewers checked initial letters across paragraphs yet uncovered nothing beyond random noise.',
    'Facts seemed routine and plain.',
    'Keepers never realized the author had weighed each sentence before sealing the final sheet.',
    'Beneath the surface prose an exact numerical cadence remained hidden inside every single line waiting quietly for one patient reader.',
  ],
  auditStamp: 'AUDIT SUMMARY · CLAUSES: 06 · MAX WORD SPAN: 26 · ACROSTIC TEST: NEGATIVE',
  footnote:
    '분석 메모: 문장의 첫 글자 배열 및 본문 내용에서는 특이점이 발견되지 않았다. 단, 작성자는 모든 문장을 26단어 이내로 엄격히 통제했다.',
};

export const FILE_03_DATA: File03Data = {
  stations: [
    { name: 'SEOUL', offsetLabel: 'UTC+09:00 (KST)' },
    { name: 'LONDON', offsetLabel: 'UTC+00:00 (GMT)' },
    { name: 'NEW YORK', offsetLabel: 'UTC-05:00 (EST)' },
    { name: 'TOKYO-B', offsetLabel: 'UTC+09:00 (JST) *', note: true },
  ],
  patchNote:
    '* INCIDENT PATCH 402: 2026-11-14 00:00 UTC에 배포된 설정 오류로 인해 백업 노드 TOKYO-B는 표기상 JST로 등록되어 있으나 실제로는 NEW YORK(UTC-05:00) 시간대 기준으로 시각을 기록했다. 모든 노드의 날짜는 해당 노드의 로컬 자정(00:00)을 넘길 때 +1일 증가한다.',
  logs: [
    { id: 'LOG-01', station: 'NEW YORK', localTimestamp: '2026-11-14 19:18', event: 'RELAY HANDSHAKE' },
    { id: 'LOG-02', station: 'SEOUL', localTimestamp: '2026-11-15 09:46', event: 'VAULT SEAL CHECK' },
    { id: 'LOG-03', station: 'TOKYO-B', localTimestamp: '2026-11-14 20:05', event: 'BACKUP MIRROR' },
    { id: 'LOG-04', station: 'LONDON', localTimestamp: '2026-11-14 23:54', event: 'ARCHIVE ACCESS' },
    { id: 'LOG-05', station: 'TOKYO-B', localTimestamp: '2026-11-14 18:39', event: 'BUFFER FLUSH' },
    { id: 'LOG-06', station: 'LONDON', localTimestamp: '2026-11-15 01:43', event: 'SIGNAL TERMINATED' },
    { id: 'LOG-07', station: 'SEOUL', localTimestamp: '2026-11-15 08:12', event: 'GATE INITIALIZED' },
  ],
  extractionRule:
    '모든 사건을 UTC 기준 시간순(1번째~7번째)으로 정렬한 뒤, [1번째→2번째], [3번째→5번째], [6번째→7번째] 구간의 시간 차이(분, 각 2자리)를 순서대로 결합하여 6자리 코드를 입력하라.',
};

export const FILE_04_DATA: File04Data = {
  examples: [
    { word: 'ECHO', glyphs: wordToGlyphCoords('ECHO') },
    { word: 'BLIND', glyphs: wordToGlyphCoords('BLIND') },
    { word: 'GLYPH', glyphs: wordToGlyphCoords('GLYPH') },
    { word: 'KNIFE', glyphs: wordToGlyphCoords('KNIFE') },
    { word: 'SNOWY', glyphs: wordToGlyphCoords('SNOWY') },
  ],
  // Encoded purely as structural geometric coordinates (edges, reticle position)
  targetGlyphs: [
    { edges: 4, pos: 2 },
    { edges: 5, pos: 1 },
    { edges: 1, pos: 1 },
    { edges: 4, pos: 3 },
    { edges: 4, pos: 5 },
    { edges: 6, pos: 1 },
  ],
  footnote:
    '연구 메모: 미확인 석판의 26자 체계는 임의 치환이 아니라 외곽선과 내부 좌표의 조합 문법을 따른다. 표본 5개로부터 규칙을 도출하여 하단 6글자 원문을 복원하라.',
};

export const FILE_05_DATA: File05Data = {
  rules: [
    '5명 중 정확히 1명이 기밀 금고를 연 범인이다.',
    '5명 중 정확히 2명은 거짓말쟁이(증언 2개 모두 거짓), 나머지 3명은 진실 화자(증언 2개 모두 참)이다.',
    '범인은 거짓말쟁이일 수도, 진실 화자일 수도 있다.',
    '금고 접근 코드는 0~9 중 서로 다른 4개의 숫자로 구성된다.',
    '정답은 "범인 이름-4자리 코드" 형식으로 입력하라. (예: NAME-0000)',
  ],
  suspects: [
    {
      name: 'MIN',
      role: '보안 관리자',
      statements: [
        'SORA와 KAI 중 적어도 한 명은 거짓말을 하고 있으며, 나는 범인이 아니다.',
        '4자리 코드의 첫째 자리는 둘째 자리의 정확히 2배다.',
      ],
    },
    {
      name: 'SORA',
      role: '데이터 분석관',
      statements: [
        '범인은 거짓말쟁이 2명 중 한 명이다.',
        '4자리 코드의 각 자리 숫자를 모두 더한 합은 20 이하이다.',
      ],
    },
    {
      name: 'KAI',
      role: '하드웨어 기사',
      statements: [
        'MIN은 거짓말쟁이이다.',
        '4자리 코드의 셋째 자리는 2 이상이다.',
      ],
    },
    {
      name: 'YUNA',
      role: '암호 설계자',
      statements: [
        'JIN은 진실을 말하고 있으며, SORA는 범인이 아니다.',
        '넷째 자리는 첫째 자리보다 1 크며, 셋째 자리는 네 자리 중 가장 작은 숫자다.',
      ],
    },
    {
      name: 'JIN',
      role: '외부 감찰관',
      statements: [
        'KAI는 거짓말쟁이이며, MIN과 나는 둘 다 범인이 아니다.',
        '4자리 코드의 각 자리 숫자를 모두 더한 합은 짝수이다.',
      ],
    },
  ],
};

export const FILE_06_DATA: File06Data = {
  ciphertext: ['L', 'J', 'O', 'H', 'J', 'T'],
  tracks: [
    {
      code: 'α · DARK',
      sourceFile: 'FILE 01',
      directive: '빛이 켜진 막대가 아니라, 꺼져 있던 막대의 수를 각 자리에서 추출하라.',
    },
    {
      code: 'β · MIRROR',
      sourceFile: 'FILE 02',
      directive: '알파벳의 방향을 뒤집어 수치화하라. (Z=1, Y=2, …, A=26)',
    },
    {
      code: 'γ · REWIND',
      sourceFile: 'FILE 03',
      directive: '시간의 흐름을 거꾸로 되돌려 6자리 코드를 역순으로 배열하라.',
    },
    {
      code: 'δ · FRAME',
      sourceFile: 'FILE 04',
      directive: '내부 점의 위치는 버려라. 각 문자의 외곽 도형이 가진 변의 개수만 남겨라.',
    },
  ],
  calibrationSample: {
    cipherLetter: 'W',
    cipherValue: 23,
    entries: [
      { label: 'α · DARK', example: "숫자 '4'", value: 3 },
      { label: 'β · MIRROR', example: "문자 'X'", value: 3 },
      { label: 'γ · REWIND', example: "숫자 '5'", value: 5 },
      { label: 'δ · FRAME', example: "기호 'L'", value: 3 },
    ],
    totalShift: 14,
    resultCalc: '23 − 14 = 9 → I  (A=1..Z=26, 결과가 0 이하이면 26을 순환 가산)',
  },
};

export const FILE_07_DATA: File07Data = {
  orderingDirective:
    '4개의 체임버 식별자 [Y, U, N, A]는 FILE 05의 인물 이름이며, 4자리 코드의 각 자리 숫자와 순서대로 일대일 대응한다. 대응 숫자가 작은 체임버부터 오름차순으로 4개의 단어를 연결해 영문 문장을 완성하라.',
  arithmeticLegend:
    '모든 문자 연산은 A=1 … Z=26 기준이며, 1~26 범위를 벗어나면 26을 더하거나 빼서 순환(CYCLE 26)한다.',
  chambers: [
    {
      id: 'Y',
      label: 'CHAMBER Y',
      mode: 'glyph',
      // X(5,4), A(1,1), E(1,5)
      glyphs: [
        { edges: 5, pos: 4 },
        { edges: 1, pos: 1 },
        { edges: 1, pos: 5 },
      ],
      protocol: 'GLYPH − FILE 03 [2자리씩 3쌍]',
    },
    {
      id: 'U',
      label: 'CHAMBER U',
      mode: 'text',
      letters: ['R', 'I', 'T', 'O', 'Y', 'R'],
      protocol: 'CIPHER − FILE 04 [6글자]',
    },
    {
      id: 'N',
      label: 'CHAMBER N',
      mode: 'glyph',
      // J(2,5), U(5,1), W(5,3)
      glyphs: [
        { edges: 2, pos: 5 },
        { edges: 5, pos: 1 },
        { edges: 5, pos: 3 },
      ],
      protocol: 'GLYPH − FILE 01 [2자리씩 3쌍]',
    },
    {
      id: 'A',
      label: 'CHAMBER A',
      mode: 'text',
      letters: ['O', 'N', 'M', 'M', 'K', 'T'],
      protocol: 'CIPHER − FILE 02 [6글자] + FILE 06 [6글자]',
    },
  ],
};

export const ALL_PUZZLE_IDS: PuzzleId[] = [1, 2, 3, 4, 5, 6, 7];
