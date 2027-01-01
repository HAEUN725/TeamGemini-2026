export type FontArchetypeId =
  | 'helvetica'
  | 'gungseo'
  | 'pixel'
  | 'serif'
  | 'impact'
  | 'script'
  | 'monospace'
  | 'playful';

export interface TypographicMetric {
  label: string;
  enLabel: string;
  value: number; // 0-100
  displayValue: string;
}

export interface PhysiognomyPoint {
  tag: string;
  text: string;
}

export interface FontArchetype {
  id: FontArchetypeId;
  specimenNo: string;
  classification: string;
  koreanName: string;
  englishName: string;
  catchphrase: string;
  shortDescription: string;
  fontClass: string;
  specimenSampleLatin: string;
  specimenSampleKorean: string;
  specimenSizeClass: string;
  specimenSpecs: {
    weight: string;
    tracking: string;
    leading: string;
  };
  accentHex: string;
  accentTextHex: string;
  metrics: [TypographicMetric, TypographicMetric, TypographicMetric];
  physiognomy: [PhysiognomyPoint, PhysiognomyPoint, PhysiognomyPoint];
  bestPairing: {
    id: FontArchetypeId;
    reason: string;
  };
  worstPairing: {
    id: FontArchetypeId;
    reason: string;
  };
  shareHashtags: string[];
}

export const FONT_ARCHETYPES: Record<FontArchetypeId, FontArchetype> = {
  helvetica: {
    id: 'helvetica',
    specimenNo: '01',
    classification: 'NEO-GROTESQUE',
    koreanName: '헬베티카',
    englishName: 'Helvetica / Neo-Grotesque',
    catchphrase: '군더더기 0%, 어디든 완벽히 녹아드는 사회생활 만렙형',
    shortDescription: '감정 기복 없이 깔끔하고 신뢰감을 주는 표준의 정석.',
    fontClass: 'typeface-helvetica',
    specimenSampleLatin: 'Aa',
    specimenSampleKorean: '가나다',
    specimenSizeClass: 'text-[48px] sm:text-[52px] font-bold tracking-[-0.03em]',
    specimenSpecs: {
      weight: '700 Bold',
      tracking: '-20',
      leading: '1.15',
    },
    accentHex: '#FF3B30',
    accentTextHex: '#FAF9F6',
    metrics: [
      { label: '가독성', enLabel: 'Social Readability', value: 98, displayValue: '98%' },
      { label: '자간 거리감', enLabel: 'Personal Space', value: 72, displayValue: '+18em' },
      { label: '무게감', enLabel: 'Charisma Weight', value: 68, displayValue: '600 Semi' },
    ],
    physiognomy: [
      {
        tag: '말투 · 카톡',
        text: '이모티콘 남발 없이 필요한 말만 깔끔하게 정리해서 보냄. "확인했습니다 :)" 한 줄로 모든 회의 공기를 안정시키는 능력자.',
      },
      {
        tag: '첫인상 · 본캐',
        text: '어느 모임에 데려다 놔도 10분 만에 원래 멤버처럼 녹아듦. 다만 겉으론 평온해도 머릿속엔 이미 퇴근 각도 계산 완료.',
      },
      {
        tag: '숨겨진 관상',
        text: '모난 데 없어 보이지만 사실 기준이 꽤 깐깐함. 남의 오타나 삐뚤어진 정렬을 보면 말은 안 해도 내적 스크래치가 깊게 남음.',
      },
    ],
    bestPairing: {
      id: 'serif',
      reason: '이성적인 정리력에 감성 서사가 더해져 잡지 화보 같은 완벽한 밸런스 완성.',
    },
    worstPairing: {
      id: 'playful',
      reason: '겨우 맞춰둔 그리드와 진지한 회의를 0.5초 만에 개그 판으로 붕괴시킴.',
    },
    shareHashtags: ['서체관상테스트', '헬베티카상', '사회생활만렙'],
  },
  gungseo: {
    id: 'gungseo',
    specimenNo: '02',
    classification: 'TRADITIONAL BRUSH',
    koreanName: '궁서체',
    englishName: 'Gungseo / Traditional Brush',
    catchphrase: '평소엔 묵직한 진지충, 한 번 꽂히면 돌이킬 수 없는 낭만파',
    shortDescription: '말 한마디에 무게감이 실려 있고 자기만의 철학이 확고한 카리스마형.',
    fontClass: 'typeface-gungseo',
    specimenSampleLatin: 'Aa',
    specimenSampleKorean: '가나다',
    specimenSizeClass: 'text-[48px] sm:text-[54px] font-normal tracking-[0.04em]',
    specimenSpecs: {
      weight: '700 Heavy Brush',
      tracking: '+30',
      leading: '1.25',
    },
    accentHex: '#111111',
    accentTextHex: '#D4FF00',
    metrics: [
      { label: '가독성', enLabel: 'Social Readability', value: 74, displayValue: '74%' },
      { label: '자간 거리감', enLabel: 'Personal Space', value: 86, displayValue: '+42em' },
      { label: '무게감', enLabel: 'Charisma Weight', value: 96, displayValue: '900 Black' },
    ],
    physiognomy: [
      {
        tag: '말투 · 카톡',
        text: '농담을 던져도 왠지 비장하게 들리는 마법의 말투. 마침표 하나만 찍어도 상대방이 "나 뭐 잘못했나?" 하고 자수하게 만듦.',
      },
      {
        tag: '첫인상 · 본캐',
        text: '처음엔 다가가기 어려운 선비·장군 관상이지만, 내 사람으로 인정하면 의리와 낭만으로 끝까지 챙겨주는 순정파.',
      },
      {
        tag: '숨겨진 관상',
        text: '가벼운 유행엔 콧방귀를 뀌다가도 취향 하나에 꽂히면 논문 쓸 기세로 파고듦. "나는 지금 궁서체다"가 인생 모토.',
      },
    ],
    bestPairing: {
      id: 'script',
      reason: '묵직한 진지함에 자유로운 에너지를 끼얹어 주면 의외의 찐텐 웃음이 터짐.',
    },
    worstPairing: {
      id: 'impact',
      reason: '둘 다 자기 주장이 너무 세서 대화가 토론 배틀로 변질되기 십상.',
    },
    shareHashtags: ['서체관상테스트', '궁서체상', '진지낭만파'],
  },
  pixel: {
    id: 'pixel',
    specimenNo: '03',
    classification: 'RETRO BITMAP',
    koreanName: '둥근모꼴',
    englishName: 'Pixel / Bitmap Font',
    catchphrase: '겉보기엔 레트로하고 귀여운데 속은 누구보다 치밀한 반전 매력형',
    shortDescription: '1px 단위로 계산된 디테일과 덕후 기질을 숨긴 키치한 전략가.',
    fontClass: 'typeface-pixel',
    specimenSampleLatin: 'Aa',
    specimenSampleKorean: '가나다',
    specimenSizeClass: 'text-[44px] sm:text-[48px] font-normal tracking-[0.02em]',
    specimenSpecs: {
      weight: '16px Grid',
      tracking: '+10',
      leading: '1.20',
    },
    accentHex: '#0055FF',
    accentTextHex: '#FAF9F6',
    metrics: [
      { label: '가독성', enLabel: 'Social Readability', value: 82, displayValue: '82%' },
      { label: '자간 거리감', enLabel: 'Personal Space', value: 64, displayValue: '+16px' },
      { label: '무게감', enLabel: 'Charisma Weight', value: 78, displayValue: '8-Bit Crisp' },
    ],
    physiognomy: [
      {
        tag: '말투 · 카톡',
        text: '귀여운 짤이나 레트로 밈을 적재적소에 투하하는 센스쟁이. 하지만 본론으로 들어가면 체크리스트와 링크로 정확히 핵심을 찌름.',
      },
      {
        tag: '첫인상 · 본캐',
        text: '말랑하고 친근한 아기자기한 인상인데, 막상 같이 일하면 1px 오차도 용납 못 하는 디테일 장인 면모에 다들 놀람.',
      },
      {
        tag: '숨겨진 관상',
        text: '남들이 모르는 숨은 맛집·음악·툴 아카이브를 몰래 수집해 둠. 취향 질문 하나 받으면 눈이 반짝이며 도감 브리핑 시작.',
      },
    ],
    bestPairing: {
      id: 'monospace',
      reason: '1px 디테일 감각과 논리적 구조력이 만나면 밤새도 즐거운 최강 덕업일치 콤비.',
    },
    worstPairing: {
      id: 'script',
      reason: '기껏 1px 단위로 맞춰둔 픽셀 그리드를 즉흥적인 붓질 한 번에 다 뭉개버림.',
    },
    shareHashtags: ['서체관상테스트', '둥근모꼴상', '반전디테일장인'],
  },
  serif: {
    id: 'serif',
    specimenNo: '04',
    classification: 'EDITORIAL SERIF',
    koreanName: '나눔명조 / 바탕체',
    englishName: 'Editorial Serif',
    catchphrase: '문장 하나에도 서사가 담긴 감성 과몰입 스토리텔러',
    shortDescription: '여백과 분위기를 읽을 줄 아는 섬세한 관찰자.',
    fontClass: 'typeface-serif',
    specimenSampleLatin: 'Aa',
    specimenSampleKorean: '가나다',
    specimenSizeClass: 'text-[48px] sm:text-[52px] font-bold tracking-[-0.02em]',
    specimenSpecs: {
      weight: '600 Book',
      tracking: '-10',
      leading: '1.35',
    },
    accentHex: '#FF3B30',
    accentTextHex: '#FAF9F6',
    metrics: [
      { label: '가독성', enLabel: 'Social Readability', value: 91, displayValue: '91%' },
      { label: '자간 거리감', enLabel: 'Personal Space', value: 79, displayValue: '+24em' },
      { label: '무게감', enLabel: 'Charisma Weight', value: 76, displayValue: '500 Medium' },
    ],
    physiognomy: [
      {
        tag: '말투 · 카톡',
        text: '짧게 답장하려다 결국 장문 에세이가 되어버리는 편. 문장의 온도나 쉼표 위치까지 신경 써서 고쳐 쓰고 전송 버튼을 누름.',
      },
      {
        tag: '첫인상 · 본캐',
        text: '차분하고 분위기 있는 인문학 감성 보유자. 대화할 때 상대의 말 이면에 숨은 감정선과 여백까지 귀신같이 읽어냄.',
      },
      {
        tag: '숨겨진 관상',
        text: '비 오는 날 창가, 오래된 서점, 새벽 플레이리스트에 진심. 겉으론 조용해 보여도 속으론 매일 영화 한 편씩 찍는 중.',
      },
    ],
    bestPairing: {
      id: 'helvetica',
      reason: '감성이 너무 멀리 날아가려 할 때 깔끔한 팩트와 현실 감각으로 중심을 잡아줌.',
    },
    worstPairing: {
      id: 'monospace',
      reason: '서사 가득한 고민을 털어놨더니 "그래서 결론은 A안?" 한 줄로 여운을 뚝 끊음.',
    },
    shareHashtags: ['서체관상테스트', '명조체상', '감성스토리텔러'],
  },
  impact: {
    id: 'impact',
    specimenNo: '05',
    classification: 'HEAVY DISPLAY',
    koreanName: '임팩트 / 헤드라인 볼드',
    englishName: 'Heavy Display',
    catchphrase: '등장만으로 시선 강탈하는 존재감 폭발 직진형',
    shortDescription: '돌려 말하기 싫어하고 본론부터 꽂아 넣는 화끈한 에너지의 소유자.',
    fontClass: 'typeface-impact',
    specimenSampleLatin: 'Aa',
    specimenSampleKorean: '가나다',
    specimenSizeClass: 'text-[48px] sm:text-[54px] font-normal tracking-[-0.02em]',
    specimenSpecs: {
      weight: '900 Ultra',
      tracking: '-25',
      leading: '1.05',
    },
    accentHex: '#FF3B30',
    accentTextHex: '#FAF9F6',
    metrics: [
      { label: '가독성', enLabel: 'Social Readability', value: 88, displayValue: '88%' },
      { label: '자간 거리감', enLabel: 'Personal Space', value: 32, displayValue: '-25em' },
      { label: '무게감', enLabel: 'Charisma Weight', value: 99, displayValue: '950 Ultra' },
    ],
    physiognomy: [
      {
        tag: '말투 · 카톡',
        text: '서론 생략, 결론부터 굵은 볼드체로 꽂아 넣는 시원시원한 화법. 답답한 우유부단함을 보면 "그냥 내가 정할게, 여기로 와!" 시전.',
      },
      {
        tag: '첫인상 · 본캐',
        text: '문 열고 들어오는 순간 방 안의 시선을 자동으로 끌어당기는 포스터 헤드라인 재질. 추진력 하나만큼은 팀 내 최강.',
      },
      {
        tag: '숨겨진 관상',
        text: '쎄 보인다는 말을 자주 듣지만 의외로 뒤끝 0%. 할 말 딱 하고 나면 5분 뒤에 제일 먼저 밥 먹으러 가자고 챙기는 스타일.',
      },
    ],
    bestPairing: {
      id: 'helvetica',
      reason: '거침없는 헤드라인 추진력을 깔끔한 본문 실행력으로 받쳐주는 완벽한 포스터 조합.',
    },
    worstPairing: {
      id: 'gungseo',
      reason: '둘 다 화면을 꽉 채우는 900 웨이트라 한 공간에 있으면 여백이 증발함.',
    },
    shareHashtags: ['서체관상테스트', '임팩트체상', '존재감폭발'],
  },
  script: {
    id: 'script',
    specimenNo: '06',
    classification: 'HANDWRITTEN SCRIPT',
    koreanName: '손글씨 / 캘리그라피',
    englishName: 'Handwritten Script',
    catchphrase: '규칙과 틀을 거부하는 자유로운 영혼의 분위기 메이커',
    shortDescription: '예측 불가한 매력으로 주변 사람을 무장해제시키는 인간 비타민.',
    fontClass: 'typeface-script',
    specimenSampleLatin: 'Aa',
    specimenSampleKorean: '가나다',
    specimenSizeClass: 'text-[56px] sm:text-[62px] font-bold tracking-[0.01em]',
    specimenSpecs: {
      weight: 'Variable Flow',
      tracking: 'Free',
      leading: '1.15',
    },
    accentHex: '#0055FF',
    accentTextHex: '#FAF9F6',
    metrics: [
      { label: '가독성', enLabel: 'Social Readability', value: 76, displayValue: '76%' },
      { label: '자간 거리감', enLabel: 'Personal Space', value: 28, displayValue: 'Overlap' },
      { label: '무게감', enLabel: 'Charisma Weight', value: 62, displayValue: '400 Fluid' },
    ],
    physiognomy: [
      {
        tag: '말투 · 카톡',
        text: '물결(~), 느낌표(!), 의성어가 살아 숨 쉬는 입체적인 말투. 텍스트만 읽어도 육성 톤과 손짓이 자동 재생되는 신기한 재능.',
      },
      {
        tag: '첫인상 · 본캐',
        text: '어색한 공기를 3초 만에 녹여버리는 무장해제 매력. 정해진 매뉴얼대로 하면 금방 지루해지고, 즉흥적인 변주에서 포텐이 터짐.',
      },
      {
        tag: '숨겨진 관상',
        text: '기분파처럼 보이지만 사실 사람의 진심을 누구보다 예민하게 감지함. 억지 텐션은 못 버티고 진심으로 통하는 사람 옆에서 빛남.',
      },
    ],
    bestPairing: {
      id: 'gungseo',
      reason: '진지한 궁서체의 단단한 뼈대 위에서 가장 자유롭고 멋지게 춤출 수 있는 조합.',
    },
    worstPairing: {
      id: 'monospace',
      reason: '자유로운 필기체 감성에 "규격 위반, 들여쓰기 오류" 경고를 계속 띄워서 기 빨림.',
    },
    shareHashtags: ['서체관상테스트', '손글씨상', '자유로운영혼'],
  },
  monospace: {
    id: 'monospace',
    specimenNo: '07',
    classification: 'MONOSPACE SYSTEM',
    koreanName: '모노스페이스 / 코딩체',
    englishName: 'Monospace / Fixed-Width',
    catchphrase: '모든 행동에 논리와 근거가 필요한 냉철한 시스템 설계자',
    shortDescription: '감정보다 효율과 규칙이 우선인 속 편한 이성파.',
    fontClass: 'typeface-monospace',
    specimenSampleLatin: 'Aa',
    specimenSampleKorean: '가나다',
    specimenSizeClass: 'text-[44px] sm:text-[48px] font-bold tracking-[-0.02em]',
    specimenSpecs: {
      weight: '500 Fixed',
      tracking: '0.00ch',
      leading: '1.25',
    },
    accentHex: '#111111',
    accentTextHex: '#D4FF00',
    metrics: [
      { label: '가독성', enLabel: 'Social Readability', value: 89, displayValue: '89%' },
      { label: '자간 거리감', enLabel: 'Personal Space', value: 94, displayValue: '1.00ch' },
      { label: '무게감', enLabel: 'Charisma Weight', value: 81, displayValue: '500 Mono' },
    ],
    physiognomy: [
      {
        tag: '말투 · 카톡',
        text: '번호 매기기(1. 2. 3.)와 괄호 정리의 달인. 감정적 호소보다는 "원인 → 해결책 → 일정" 순서로 브리핑해야 직성이 풀림.',
      },
      {
        tag: '첫인상 · 본캐',
        text: '차가워 보인다는 오해를 받지만, 사실 누구에게나 똑같은 간격(고정폭)으로 공정하게 대하는 뒤탈 없는 쿨한 성격.',
      },
      {
        tag: '숨겨진 관상',
        text: '비효율적인 동선이나 불분명한 규칙을 보면 본능적으로 리팩토링하고 싶어짐. 믿고 맡기면 마감 2시간 전에 완벽 제출.',
      },
    ],
    bestPairing: {
      id: 'pixel',
      reason: '격자(Grid)를 사랑하는 영혼끼리 통하는 정밀함. 말 안 해도 척척 맞는 환상의 호흡.',
    },
    worstPairing: {
      id: 'script',
      reason: '예측 불가한 즉흥 변수와 감정 곡선에 시스템 CPU 과부하 발생.',
    },
    shareHashtags: ['서체관상테스트', '모노스페이스상', '논리설계자'],
  },
  playful: {
    id: 'playful',
    specimenNo: '08',
    classification: 'PLAYFUL ROUNDED',
    koreanName: '코믹 산스 / 굴림체',
    englishName: 'Playful Rounded',
    catchphrase: '진지한 분위기 1초 만에 깨버리는 B급 감성 치트키',
    shortDescription: '남들 시선 신경 안 쓰고 자기만의 유머 코드로 세상을 사는 힙스터.',
    fontClass: 'typeface-playful',
    specimenSampleLatin: 'Aa',
    specimenSampleKorean: '가나다',
    specimenSizeClass: 'text-[48px] sm:text-[54px] font-bold tracking-[0.01em]',
    specimenSpecs: {
      weight: '700 Round',
      tracking: '+15',
      leading: '1.20',
    },
    accentHex: '#D4FF00',
    accentTextHex: '#111111',
    metrics: [
      { label: '가독성', enLabel: 'Social Readability', value: 84, displayValue: '84%' },
      { label: '자간 거리감', enLabel: 'Personal Space', value: 38, displayValue: '+8px' },
      { label: '무게감', enLabel: 'Charisma Weight', value: 45, displayValue: '300 Bouncy' },
    ],
    physiognomy: [
      {
        tag: '말투 · 카톡',
        text: '진지한 공지사항에도 뜬금없는 드립이나 킹받는 이모티콘 하나를 얹어 웃음바다로 만듦. 단톡방 지분율 부동의 1위.',
      },
      {
        tag: '첫인상 · 본캐',
        text: '디자이너들이 기피한다며 놀려도 "어쩌라고, 내가 편하면 장땡!"이라며 당당히 마이웨이를 걷는 멘탈 최강자.',
      },
      {
        tag: '숨겨진 관상',
        text: '허술하고 장난기 많아 보이지만 실은 눈치가 엄청 빠름. 어색하거나 무거운 분위기를 일부러 망가지며 살려내는 천재적 센스.',
      },
    ],
    bestPairing: {
      id: 'impact',
      reason: '화끈한 직진 에너지에 B급 유머를 더하면 어디서든 터지는 바이럴 밈 듀오 탄생.',
    },
    worstPairing: {
      id: 'helvetica',
      reason: '완벽한 스위스 미니멀리즘 옆에 둥글둥글한 유머를 얹었다가 미적 충돌 발발.',
    },
    shareHashtags: ['서체관상테스트', '코믹산스상', 'B급감성치트키'],
  },
};

export const ARCHETYPE_ORDER: FontArchetypeId[] = [
  'helvetica',
  'gungseo',
  'pixel',
  'serif',
  'impact',
  'script',
  'monospace',
  'playful',
];
