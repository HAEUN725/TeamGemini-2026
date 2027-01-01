import { FontArchetypeId } from './fontArchetypes';

export interface QuizOption {
  id: string;
  label: string;
  primary: FontArchetypeId;
  secondary: FontArchetypeId;
}

export interface QuizQuestion {
  id: number;
  pointSize: string;
  category: string;
  question: string;
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
}

export const POINT_SIZE_SCALE = [
  '12pt',
  '18pt',
  '24pt',
  '36pt',
  '48pt',
  '64pt',
  '72pt',
  '96pt',
] as const;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    pointSize: '12pt',
    category: '단톡방 말투',
    question: '단톡방에서 4명이 약속 시간과 장소를 못 정하고 빙빙 돌 때, 나의 카톡 스타일은?',
    options: [
      {
        id: 'q1-a',
        label: '“정리해 볼게요. 토요일 2시 성수역 3번 출구 가능하신 분 투표 부탁드려요.”',
        primary: 'helvetica',
        secondary: 'monospace',
      },
      {
        id: 'q1-b',
        label: '“다 필요 없고 내가 제일 맛있는 데 예약해 놨어. 토요일 6시 여기로 집합!”',
        primary: 'impact',
        secondary: 'gungseo',
      },
      {
        id: 'q1-c',
        label: '“이러다 올해 안에 못 만날 듯ㅋㅋㅋ 사다리 타기 돌린다 딱 대” + 킹받는 짤 투하',
        primary: 'playful',
        secondary: 'script',
      },
      {
        id: 'q1-d',
        label: '“난 다 좋은데, 그날 비 온다니까 분위기 조용하고 창문 큰 카페 쪽은 어때?”',
        primary: 'serif',
        secondary: 'pixel',
      },
    ],
  },
  {
    id: 2,
    pointSize: '18pt',
    category: '첫인상 관상',
    question: '처음 만난 사람들이 나와 친해진 뒤 가장 많이 하는 말은?',
    options: [
      {
        id: 'q2-a',
        label: '“처음엔 말 걸기 좀 어려울 정도로 진지하고 카리스마 있어 보였어.”',
        primary: 'gungseo',
        secondary: 'serif',
      },
      {
        id: 'q2-b',
        label: '“엄청 이성적이고 깔끔한 사람인 줄 알았는데, 알고 보니 생각보다 더 칼같더라.”',
        primary: 'monospace',
        secondary: 'helvetica',
      },
      {
        id: 'q2-c',
        label: '“너랑 얘기하면 벽이 금방 허물어져. 어디로 튈지 몰라서 같이 있으면 재밌어!”',
        primary: 'script',
        secondary: 'playful',
      },
      {
        id: 'q2-d',
        label: '“귀엽고 순한 줄만 알았는데, 자기 분야 얘기할 때 눈빛 바뀌는 거 보고 소름 돋았어.”',
        primary: 'pixel',
        secondary: 'impact',
      },
    ],
  },
  {
    id: 3,
    pointSize: '24pt',
    category: '정리 및 작업 습관',
    question: '중요한 프로젝트나 2박 3일 여행 계획을 노트에 정리할 때 나의 방식은?',
    options: [
      {
        id: 'q3-a',
        label: '시간대별 동선, 예산, 플랜 B까지 표와 번호를 매겨 오차 없이 완벽 구조화한다.',
        primary: 'monospace',
        secondary: 'pixel',
      },
      {
        id: 'q3-b',
        label: '누가 봐도 한눈에 파악되도록 핵심 일정만 군더더기 없이 깔끔한 리스트로 뽑는다.',
        primary: 'helvetica',
        secondary: 'impact',
      },
      {
        id: 'q3-c',
        label: '가고 싶은 공간의 무드와 거기서 들을 플레이리스트, 기대되는 장면을 문장으로 적어둔다.',
        primary: 'serif',
        secondary: 'gungseo',
      },
      {
        id: 'q3-d',
        label: '큰 뼈대만 대충 낙서하듯 적어두고, 현장에서 그날 기분과 끌림에 따라 즉흥 결정한다.',
        primary: 'script',
        secondary: 'playful',
      },
    ],
  },
  {
    id: 4,
    pointSize: '36pt',
    category: '갈등 & 분노 스타일',
    question: '선 넘은 무례함에 진짜 극대노했을 때, 나의 반응은?',
    options: [
      {
        id: 'q4-a',
        label: '돌려 말하면 속 터진다. 그 자리에서 바로 “방금 그 말씀은 아니죠” 직구로 꽂는다.',
        primary: 'impact',
        secondary: 'script',
      },
      {
        id: 'q4-b',
        label: '웃음기가 싹 사라지고 목소리 톤이 한 옥타브 낮아진다. 조용한 한 마디로 공기를 얼린다.',
        primary: 'gungseo',
        secondary: 'monospace',
      },
      {
        id: 'q4-c',
        label: '겉으론 침착하게 넘기지만, 머릿속에 당시 상황과 발언을 캡처해 두고 치밀하게 손절각을 잰다.',
        primary: 'pixel',
        secondary: 'helvetica',
      },
      {
        id: 'q4-d',
        label: '“와 이걸 이렇게 말씀하시네~ 대단하시다” 특유의 뼈 있는 유머로 상대방 머쓱하게 만든다.',
        primary: 'playful',
        secondary: 'serif',
      },
    ],
  },
  {
    id: 5,
    pointSize: '48pt',
    category: '미적 취향',
    question: '주말 오후, 혼자 들어간 카페에서 내 시선을 단번에 사로잡는 공간은?',
    options: [
      {
        id: 'q5-a',
        label: '햇빛이 비스듬히 들어오는 우드 테이블, 낡은 책장과 잔잔한 재즈가 흐르는 자리.',
        primary: 'serif',
        secondary: 'helvetica',
      },
      {
        id: 'q5-b',
        label: '구석진 콘센트 명당에 빈티지 모니터나 키치한 소품이 오밀조밀 숨어 있는 아지트 같은 자리.',
        primary: 'pixel',
        secondary: 'monospace',
      },
      {
        id: 'q5-c',
        label: '천고가 높고 원색 포스터나 강렬한 오브제가 시선을 압도하는 힙하고 시원한 자리.',
        primary: 'impact',
        secondary: 'playful',
      },
      {
        id: 'q5-d',
        label: '유행 타지 않는 묵직한 석재나 한옥 기둥처럼 세월의 깊이와 고요함이 느껴지는 자리.',
        primary: 'gungseo',
        secondary: 'script',
      },
    ],
  },
  {
    id: 6,
    pointSize: '64pt',
    category: '사회적 에너지',
    question: '쉬는 날 침대에 누워 있는데 친구가 “지금 10분 뒤에 잠깐 나올래?”라고 연락 온다면?',
    options: [
      {
        id: 'q6-a',
        label: '“오 마침 심심했는데! 모자만 쓰고 바로 튀어 나간다~” 즉흥 번개에 오히려 도파민 폭발.',
        primary: 'script',
        secondary: 'impact',
      },
      {
        id: 'q6-b',
        label: '“지금 내 몰골 감당 가능? 맛있는 거 사주면 5분 컷으로 출동함” 장난치며 슬리퍼 끌고 나간다.',
        primary: 'playful',
        secondary: 'helvetica',
      },
      {
        id: 'q6-c',
        label: '“예정된 일정이 없어서 어렵네. 다음 주 목요일 저녁은 가능해.” 정중하고 깔끔하게 거절.',
        primary: 'monospace',
        secondary: 'serif',
      },
      {
        id: 'q6-d',
        label: '혼자 쉬는 중이라 귀찮지만, 친구 목소리가 심상치 않으면 “무슨 일 있느냐”며 묵직하게 나간다.',
        primary: 'gungseo',
        secondary: 'pixel',
      },
    ],
  },
  {
    id: 7,
    pointSize: '72pt',
    category: '공감 & 소통 방식',
    question: '친구가 밤늦게 진지한 고민을 털어놓았을 때, 나의 핵심 리액션은?',
    options: [
      {
        id: 'q7-a',
        label: '충분히 다 들어준 뒤, 상대가 부담 느끼지 않게 담백하고 균형 잡힌 위로를 건넨다.',
        primary: 'helvetica',
        secondary: 'serif',
      },
      {
        id: 'q7-b',
        label: '“잠깐, 핵심 쟁점이 두 가지네.” 엉킨 상황을 객관적으로 분리해서 현실적인 해결책을 짚어준다.',
        primary: 'monospace',
        secondary: 'gungseo',
      },
      {
        id: 'q7-c',
        label: '“야 진짜 힘들었겠다ㅠㅠ 당장 맛있는 거 먹으러 가자!” 같이 분노하고 온몸으로 편들어 준다.',
        primary: 'script',
        secondary: 'pixel',
      },
      {
        id: 'q7-d',
        label: '“고민할 가치도 없어! 네가 잘못한 거 1도 없으니까 그냥 당당하게 밀고 나가!” 사이다 처방.',
        primary: 'impact',
        secondary: 'playful',
      },
    ],
  },
  {
    id: 8,
    pointSize: '96pt',
    category: '자기표현 디테일',
    question: '인스타 스토리나 발표 슬라이드를 하나 만들 때, 내가 유독 집착하는 마지막 디테일은?',
    options: [
      {
        id: 'q8-a',
        label: '남들은 눈치 못 채도 나만 아는 1px 간격, 작은 스티커 위치, 숨겨둔 이스터에그 디테일.',
        primary: 'pixel',
        secondary: 'gungseo',
      },
      {
        id: 'q8-b',
        label: '전체 여백 비율과 줄맞춤. 딱 떨어지는 정돈된 레이아웃이 완성돼야 비로소 업로드한다.',
        primary: 'helvetica',
        secondary: 'monospace',
      },
      {
        id: 'q8-c',
        label: '예쁘기만 하면 재미없지! 보는 사람이 피식 웃고 넘어갈 수 있는 엉뚱한 한 줄 드립.',
        primary: 'playful',
        secondary: 'script',
      },
      {
        id: 'q8-d',
        label: '사진의 색감과 딱 어울리는 짧은 문장 하나. 여운이 길게 남는 시적인 한 컷의 분위기.',
        primary: 'serif',
        secondary: 'impact',
      },
    ],
  },
];
