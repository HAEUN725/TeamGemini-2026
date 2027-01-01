import { Question } from '../types/designTest';

/**
 * 12 visual design questions × 4 options = 48 unique design specimens.
 * Composite weights reflect real cross-era design affinities.
 * Every era appears as primary 5–6 times and scoring normalizes by each era's max achievable score,
 * ensuring all 9 eras are genuinely reachable and balanced.
 */
export const QUESTIONS: Question[] = [
  {
    id: 1,
    category: '01 · Poster Design',
    title: '포스터 디자인',
    brief: '동일한 음악 페스티벌 〈SEOUL SOUND WAVE 26〉의 포스터 4종입니다. 가장 시선이 머무는 포스터를 선택하세요.',
    options: [
      {
        id: 'q1-a',
        primaryEra: '1965',
        ariaLabel: '포스터 시안 A — 레드와 블랙 그리드 중심의 타이포그래피 포스터',
        weights: { '1965': 4, '2018': 2, '2024': 1 },
      },
      {
        id: 'q1-b',
        primaryEra: '1986',
        ariaLabel: '포스터 시안 B — 강렬한 원색과 기하학 패턴의 그래픽 포스터',
        weights: { '1986': 4, '1978': 2, '2003': 1 },
      },
      {
        id: 'q1-c',
        primaryEra: '1995',
        ariaLabel: '포스터 시안 C — 거친 복사 질감과 해체된 타이포 포스터',
        weights: { '1995': 4, '2024': 2, '1986': 1 },
      },
      {
        id: 'q1-d',
        primaryEra: '2035',
        ariaLabel: '포스터 시안 D — 다크 스페이스와 발광하는 파라메트릭 웨이브 포스터',
        weights: { '2035': 4, '2003': 2, '1995': 1 },
      },
    ],
  },
  {
    id: 2,
    category: '02 · Typography',
    title: '타이포그래피',
    brief: '동일한 문구 “FORM FOLLOWS FEELING”을 서로 다른 서체와 조형 언어로 표현했습니다. 가장 마음에 드는 조판을 고르세요.',
    options: [
      {
        id: 'q2-a',
        primaryEra: '2018',
        ariaLabel: '타이포그래피 시안 A — 넓은 여백과 절제된 산세리프 조판',
        weights: { '2018': 4, '1965': 2, '2012': 1 },
      },
      {
        id: 'q2-b',
        primaryEra: '1978',
        ariaLabel: '타이포그래피 시안 B — 따뜻한 색감과 곡선형 빈티지 세리프 조판',
        weights: { '1978': 4, '2012': 2, '1986': 1 },
      },
      {
        id: 'q2-c',
        primaryEra: '2003',
        ariaLabel: '타이포그래피 시안 C — 크롬 광택과 픽셀 디테일이 결합된 조판',
        weights: { '2003': 4, '2035': 2, '1986': 1 },
      },
      {
        id: 'q2-d',
        primaryEra: '2024',
        ariaLabel: '타이포그래피 시안 D — 강한 대비와 굵은 압축 산세리프 에디토리얼 조판',
        weights: { '2024': 4, '1995': 2, '1965': 1 },
      },
    ],
  },
  {
    id: 3,
    category: '03 · Color Palette',
    title: '컬러 팔레트',
    brief: '새 프로젝트의 메인 컬러 시스템을 정해야 합니다. 본능적으로 손이 가는 색채 조합을 선택하세요.',
    options: [
      {
        id: 'q3-a',
        primaryEra: '1978',
        ariaLabel: '컬러 팔레트 시안 A — 번트 시에나, 머스터드, 올리브, 웜 크림 조합',
        weights: { '1978': 4, '2012': 2, '1965': 1 },
      },
      {
        id: 'q3-b',
        primaryEra: '1986',
        ariaLabel: '컬러 팔레트 시안 B — 핫 핑크, 시안, 카나리아 옐로우, 잉크 블랙 조합',
        weights: { '1986': 4, '2024': 2, '2003': 1 },
      },
      {
        id: 'q3-c',
        primaryEra: '2018',
        ariaLabel: '컬러 팔레트 시안 C — 초크 화이트, 웜 포그, 스톤 그레이, 차콜 조합',
        weights: { '2018': 4, '1965': 2, '2012': 1 },
      },
      {
        id: 'q3-d',
        primaryEra: '2035',
        ariaLabel: '컬러 팔레트 시안 D — 옵시디언 블랙, 바이오 민트, 울트라바이올렛, 리퀴드 실버 조합',
        weights: { '2035': 4, '2003': 2, '1995': 1 },
      },
    ],
  },
  {
    id: 4,
    category: '04 · Album Cover',
    title: '앨범 커버',
    brief: '가상 뮤지션 NORA K.의 정규 앨범 〈MIDNIGHT ECHOES〉 커버 시안 4종입니다. 소장하고 싶은 커버를 고르세요.',
    options: [
      {
        id: 'q4-a',
        primaryEra: '1965',
        ariaLabel: '앨범 커버 시안 A — 모더니스트 기하학 원형과 절제된 그리드 LP 슬리브',
        weights: { '1965': 4, '2018': 2, '1978': 1 },
      },
      {
        id: 'q4-b',
        primaryEra: '2012',
        ariaLabel: '앨범 커버 시안 B — 35mm 필름 색감과 아날로그 폴라로이드 감성 슬리브',
        weights: { '2012': 4, '1978': 2, '2018': 1 },
      },
      {
        id: 'q4-c',
        primaryEra: '2003',
        ariaLabel: '앨범 커버 시안 C — 홀로그램 CD와 메탈릭 스타버스트 주얼 케이스',
        weights: { '2003': 4, '2035': 2, '1986': 1 },
      },
      {
        id: 'q4-d',
        primaryEra: '1995',
        ariaLabel: '앨범 커버 시안 D — 흑백 제록스 콜라주와 찢긴 테이프 감성 커버',
        weights: { '1995': 4, '2024': 2, '2012': 1 },
      },
    ],
  },
  {
    id: 5,
    category: '05 · Exhibition Key Visual',
    title: '전시 키비주얼',
    brief: '현대 디자인 아카이브 특별전의 대표 키비주얼 포스터 4종입니다. 전시장 입구에서 가장 시선이 머무는 포스터를 선택하세요.',
    options: [
      {
        id: 'q5-a',
        primaryEra: '2003',
        ariaLabel: '전시 키비주얼 시안 A — 메탈릭 광택과 반투명 디지털 조형의 사이버 포스터',
        weights: { '2003': 4, '1986': 2, '2012': 1 },
      },
      {
        id: 'q5-b',
        primaryEra: '2012',
        ariaLabel: '전시 키비주얼 시안 B — 따뜻한 아날로그 물성과 필름 톤의 크래프트 포스터',
        weights: { '2012': 4, '1978': 2, '2003': 1 },
      },
      {
        id: 'q5-c',
        primaryEra: '2018',
        ariaLabel: '전시 키비주얼 시안 C — 여백과 절제된 건축 조형이 돋보이는 미니멀 포스터',
        weights: { '2018': 4, '1965': 2, '2035': 1 },
      },
      {
        id: 'q5-d',
        primaryEra: '2024',
        ariaLabel: '전시 키비주얼 시안 D — 강렬한 대비와 산업 소재가 충돌하는 동시대 에디토리얼 포스터',
        weights: { '2024': 4, '1995': 2, '1986': 1 },
      },
    ],
  },
  {
    id: 6,
    category: '06 · Brand Art Direction',
    title: '브랜드 아트 디렉션',
    brief: '크리에이티브 스튜디오 〈AURA LAB〉의 정체성을 대표할 메인 포스터 4종입니다. 가장 완성도 있게 느껴지는 조형 언어를 고르세요.',
    options: [
      {
        id: 'q6-a',
        primaryEra: '1965',
        ariaLabel: '아트 디렉션 시안 A — 수학적 비례와 엄격한 기하학 질서의 모더니스트 포스터',
        weights: { '1965': 4, '2018': 2, '2024': 1 },
      },
      {
        id: 'q6-b',
        primaryEra: '1978',
        ariaLabel: '아트 디렉션 시안 B — 따뜻한 어스 톤과 유기적 곡선이 어우러진 레트로 모던 포스터',
        weights: { '1978': 4, '2012': 2, '1986': 1 },
      },
      {
        id: 'q6-c',
        primaryEra: '2003',
        ariaLabel: '아트 디렉션 시안 C — 액체 크롬과 반투명 아크릴 감성의 Y2K 사이버 포스터',
        weights: { '2003': 4, '2035': 2, '1995': 1 },
      },
      {
        id: 'q6-d',
        primaryEra: '2035',
        ariaLabel: '아트 디렉션 시안 D — 홀로그래픽 광학과 파라메트릭 조형의 미래지향 포스터',
        weights: { '2035': 4, '2024': 2, '2018': 1 },
      },
    ],
  },
  {
    id: 7,
    category: '07 · Object & Materiality',
    title: '오브제와 물성',
    brief: '서로 다른 소재와 색채 언어로 연출된 아트 포스터 4종입니다. 본능적으로 가장 먼저 시선이 가는 물성을 선택하세요.',
    options: [
      {
        id: 'q7-a',
        primaryEra: '1978',
        ariaLabel: '물성 시안 A — 따뜻한 세라믹, 호박 유리와 아날로그 인쇄 질감의 포스터',
        weights: { '1978': 4, '2012': 2, '1965': 1 },
      },
      {
        id: 'q7-b',
        primaryEra: '1986',
        ariaLabel: '물성 시안 B — 강렬한 원색, 기하학 패턴과 테라조 조형의 팝 포스터',
        weights: { '1986': 4, '2003': 2, '1995': 1 },
      },
      {
        id: 'q7-c',
        primaryEra: '2018',
        ariaLabel: '물성 시안 C — 순백의 석재, 무광 세라믹과 종이 형압의 고요한 포스터',
        weights: { '2018': 4, '1965': 2, '2035': 1 },
      },
      {
        id: 'q7-d',
        primaryEra: '2024',
        ariaLabel: '물성 시안 D — 콘크리트, 금속, 형광 아크릴이 맞붙은 대담한 컨템포러리 포스터',
        weights: { '2024': 4, '1995': 2, '1986': 1 },
      },
    ],
  },
  {
    id: 8,
    category: '08 · Composition & Space',
    title: '구도와 공간감',
    brief: '시선의 흐름과 화면 분할 방식이 서로 다른 전시 포스터입니다. 가장 균형 잡히고 매력적인 화면 구성을 고르세요.',
    options: [
      {
        id: 'q8-a',
        primaryEra: '1965',
        ariaLabel: '구도 시안 A — 정교한 대각선과 모듈 그리드가 지배하는 스위스 포스터',
        weights: { '1965': 4, '2018': 2, '2024': 1 },
      },
      {
        id: 'q8-b',
        primaryEra: '1995',
        ariaLabel: '구도 시안 B — 찢긴 레이어와 거친 복사 질감이 교차하는 해체주의 포스터',
        weights: { '1995': 4, '2024': 2, '1986': 1 },
      },
      {
        id: 'q8-c',
        primaryEra: '2012',
        ariaLabel: '구도 시안 C — 차분한 아날로그 정물과 35mm 필름 여운이 담긴 포스터',
        weights: { '2012': 4, '1978': 2, '2018': 1 },
      },
      {
        id: 'q8-d',
        primaryEra: '2024',
        ariaLabel: '구도 시안 D — 화면 끝까지 밀어붙인 고대비 조형과 컬러 블록의 동시대 포스터',
        weights: { '2024': 4, '1965': 2, '2035': 1 },
      },
    ],
  },
  {
    id: 9,
    category: '09 · Graphic Rhythm',
    title: '그래픽 리듬',
    brief: '반복되는 조형 패턴과 시각적 리듬을 담은 포스터 4종입니다. 가장 끌리는 리듬과 에너지의 작품을 선택하세요.',
    options: [
      {
        id: 'q9-a',
        primaryEra: '1986',
        ariaLabel: '리듬 시안 A — 스퀴글, 지그재그, 경쾌한 색면이 춤추는 포스트모던 포스터',
        weights: { '1986': 4, '2024': 2, '1978': 1 },
      },
      {
        id: 'q9-b',
        primaryEra: '2003',
        ariaLabel: '리듬 시안 B — 빛나는 벡터 곡선, 크롬 와이어프레임과 디지털 버블 포스터',
        weights: { '2003': 4, '1995': 2, '2035': 1 },
      },
      {
        id: 'q9-c',
        primaryEra: '1978',
        ariaLabel: '리듬 시안 C — 따뜻한 어스 톤의 동심원 아치와 보태니컬 패턴 포스터',
        weights: { '1978': 4, '2012': 2, '1986': 1 },
      },
      {
        id: 'q9-d',
        primaryEra: '2035',
        ariaLabel: '리듬 시안 D — 부유하는 광학 입자와 유동적 공간 웨이브의 미래형 포스터',
        weights: { '2035': 4, '2018': 2, '2003': 1 },
      },
    ],
  },
  {
    id: 10,
    category: '10 · Light & Texture',
    title: '빛과 텍스처',
    brief: '서로 다른 조명 감도와 표면 질감으로 완성된 포스터 4종입니다. 매일 마주하고 싶은 빛과 온도를 선택하세요.',
    options: [
      {
        id: 'q10-a',
        primaryEra: '2012',
        ariaLabel: '빛과 텍스처 시안 A — 황금빛 자연광과 가죽·원목·필름 입자의 아날로그 포스터',
        weights: { '2012': 4, '2003': 2, '1978': 1 },
      },
      {
        id: 'q10-b',
        primaryEra: '2018',
        ariaLabel: '빛과 텍스처 시안 B — 고요한 미술관 확산광과 정갈한 무광 표면의 미니멀 포스터',
        weights: { '2018': 4, '1965': 2, '2012': 1 },
      },
      {
        id: 'q10-c',
        primaryEra: '2024',
        ariaLabel: '빛과 텍스처 시안 C — 강렬한 스트로브 플래시와 날카로운 그림자의 에디토리얼 포스터',
        weights: { '2024': 4, '1986': 2, '1995': 1 },
      },
      {
        id: 'q10-d',
        primaryEra: '2035',
        ariaLabel: '빛과 텍스처 시안 D — 어두운 공간 속 발광하는 프리즘과 볼류메트릭 광선 포스터',
        weights: { '2035': 4, '2003': 2, '2024': 1 },
      },
    ],
  },
  {
    id: 11,
    category: '11 · Editorial Mood',
    title: '에디토리얼 무드',
    brief: '디자인 모노그래프 특별호의 커버 아트워크 시안 4종입니다. 내 취향과 가장 결이 맞는 무드를 선택하세요.',
    options: [
      {
        id: 'q11-a',
        primaryEra: '1965',
        ariaLabel: '에디토리얼 시안 A — 절제된 색면과 건축적 종이 부조의 스위스 모더니즘 포스터',
        weights: { '1965': 4, '2024': 2, '2018': 1 },
      },
      {
        id: 'q11-b',
        primaryEra: '1995',
        ariaLabel: '에디토리얼 시안 B — 거친 암실 필름, 스크래치와 언더그라운드 콜라주 포스터',
        weights: { '1995': 4, '1986': 2, '2024': 1 },
      },
      {
        id: 'q11-c',
        primaryEra: '2012',
        ariaLabel: '에디토리얼 시안 C — 서정적인 아날로그 공예와 따뜻한 감성 정물 포스터',
        weights: { '2012': 4, '1978': 2, '1965': 1 },
      },
      {
        id: 'q11-d',
        primaryEra: '2018',
        ariaLabel: '에디토리얼 시안 D — 여백의 미와 정교한 톤온톤 절제가 빛나는 미니멀 포스터',
        weights: { '2018': 4, '2035': 2, '1965': 1 },
      },
    ],
  },
  {
    id: 12,
    category: '12 · Signature Poster',
    title: '나의 시그니처 포스터',
    brief: '마지막 문항입니다. 올해 나의 작업실 벽면에 걸 단 한 장의 아트워크 포스터로 가장 나다운 작품을 선택하세요.',
    options: [
      {
        id: 'q12-a',
        primaryEra: '1965',
        ariaLabel: '시그니처 시안 A — 명쾌한 기하학 질서와 인쇄 완성도의 스위스 모더니즘 포스터',
        weights: { '1965': 4, '2018': 2, '2012': 1 },
      },
      {
        id: 'q12-b',
        primaryEra: '1986',
        ariaLabel: '시그니처 시안 B — 유쾌한 팝 컬러와 포스트모던 조형미의 멤피스 포스터',
        weights: { '1986': 4, '1978': 2, '2003': 1 },
      },
      {
        id: 'q12-c',
        primaryEra: '1995',
        ariaLabel: '시그니처 시안 C — 거친 아날로그 노이즈와 반항적 에너지의 인디 진 포스터',
        weights: { '1995': 4, '2024': 2, '2012': 1 },
      },
      {
        id: 'q12-d',
        primaryEra: '2035',
        ariaLabel: '시그니처 시안 D — 시대를 앞선 광학 조형과 공간적 상상력의 미래 포스터',
        weights: { '2035': 4, '2003': 2, '2024': 1 },
      },
    ],
  },
];
