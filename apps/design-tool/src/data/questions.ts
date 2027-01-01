import { QuizQuestion, ToolId } from '../types/quiz';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    code: 'SCENE_01 · MESSENGER',
    situation: '아찔한 카톡 오발송 사건',
    question:
      '단톡방에 보내려던 살짝 민망한 멘트나 치명적인 오타를 전송해 버렸다. 0.5초 뒤 나의 반응은?',
    options: [
      {
        id: 'A',
        text: '빛의 속도로 삭제 버튼을 누르며 "제발 아무도 알림 미리보기로 못 봤기를" 30분째 후회한다.',
        primaryTool: 'undo',
        secondaryTool: 'save',
      },
      {
        id: 'B',
        text: '센스 있는 밈 이모티콘을 바로 덧붙여서 자연스럽게 웃고 넘기는 분위기로 부드럽게 뭉갠다.',
        primaryTool: 'blur',
        secondaryTool: 'eyedropper',
      },
      {
        id: 'C',
        text: '"오타요." 딱 세 글자만 깔끔하게 정정하고 더 이상 미련 없이 폰을 덮어버린다.',
        primaryTool: 'crop',
        secondaryTool: 'magic_wand',
      },
      {
        id: 'D',
        text: '어떻게 수습할지 변명 버전 3개를 메모장에 써보느라 정작 답장 타이밍을 놓친다.',
        primaryTool: 'duplicate',
        secondaryTool: 'pen',
      },
    ],
  },
  {
    id: 2,
    code: 'SCENE_02 · PACKING',
    situation: '3박 4일 여행 전날 밤',
    question:
      '기다리던 여행 출발 하루 전! 방바닥에 캐리어를 펼쳐놓은 지금 내 모습은?',
    options: [
      {
        id: 'A',
        text: '"혹시 비 오면? 추우면? 사진 찍을 땐?" 온갖 상황을 가정하다 옷이 벌써 7벌째 쌓여간다.',
        primaryTool: 'duplicate',
        secondaryTool: 'blur',
      },
      {
        id: 'B',
        text: '체크리스트 엑셀을 보며 보조배터리 2개, 상비약, 여권 사본까지 빈틈없이 백업해 둔다.',
        primaryTool: 'save',
        secondaryTool: 'pen',
      },
      {
        id: 'C',
        text: '무거운 건 딱 질색! 정말 입을 핵심 착장과 카드, 충전기만 남겨 기내용 가방 하나로 끝낸다.',
        primaryTool: 'crop',
        secondaryTool: 'undo',
      },
      {
        id: 'D',
        text: '대충 속옷이랑 겉옷만 10분 만에 쑤셔 넣고 "부족하면 현지 편의점에서 사지 뭐!" 외친다.',
        primaryTool: 'magic_wand',
        secondaryTool: 'eyedropper',
      },
    ],
  },
  {
    id: 3,
    code: 'SCENE_03 · TEAM_WORK',
    situation: '팀플 / 협업 프로젝트 첫 회의',
    question:
      '새로운 프로젝트 팀에 합류했다. 첫 회의를 시작할 때 내가 자연스럽게 맡게 되는 포지션은?',
    options: [
      {
        id: 'A',
        text: '결과물 퀄리티가 거슬려서 결국 남들이 만든 자료의 폰트, 여백, 줄 간격까지 밤새 다듬는다.',
        primaryTool: 'pen',
        secondaryTool: 'crop',
      },
      {
        id: 'B',
        text: '팀원들 성향과 요즘 잘 먹히는 레퍼런스를 10분 만에 스캔해 딱 맞는 콘셉트를 제안한다.',
        primaryTool: 'eyedropper',
        secondaryTool: 'save',
      },
      {
        id: 'C',
        text: '"일단 큰 틀부터 오늘 안에 초안 뽑죠!" 지지부진한 회의를 끊고 빠르게 실행 판을 깐다.',
        primaryTool: 'magic_wand',
        secondaryTool: 'duplicate',
      },
      {
        id: 'D',
        text: '의견이 갈려 어색해진 팀원들 사이에서 양쪽 장점을 절묘하게 섞어 합의를 이끌어낸다.',
        primaryTool: 'blur',
        secondaryTool: 'undo',
      },
    ],
  },
  {
    id: 4,
    code: 'SCENE_04 · PLAN_B',
    situation: '완벽했던 계획이 갑자기 틀어졌을 때',
    question:
      '오래전부터 기대하던 맛집이 갑자기 임시 휴무고, 밖에는 소나기까지 쏟아진다. 이때 나의 즉각적인 대처는?',
    options: [
      {
        id: 'A',
        text: '"이럴 줄 알고 근처 후보 2곳 더 저장해 뒀지." 미리 짜둔 플랜 B 지도를 여유롭게 펼친다.',
        primaryTool: 'save',
        secondaryTool: 'crop',
      },
      {
        id: 'B',
        text: '"오히려 좋아!" 바로 눈앞에 보이는 분위기 괜찮은 가게로 쿨하게 들어가 버린다.',
        primaryTool: 'magic_wand',
        secondaryTool: 'blur',
      },
      {
        id: 'C',
        text: '"출발 전에 영업시간 한 번만 더 전화해 볼걸..." 머릿속으로 1시간 전으로 시간을 되감는다.',
        primaryTool: 'undo',
        secondaryTool: 'pen',
      },
      {
        id: 'D',
        text: '주변 사람들 동선과 SNS 실시간 태그를 1분 만에 스캔해 지금 제일 핫한 대안 스팟을 찾아낸다.',
        primaryTool: 'eyedropper',
        secondaryTool: 'duplicate',
      },
    ],
  },
  {
    id: 5,
    code: 'SCENE_05 · DESKTOP',
    situation: '내 노트북 바탕화면 & 머릿속 구조',
    question:
      '누군가 내 컴퓨터 바탕화면이나 스마트폰 앨범, 머릿속 폴더를 열어본다면 가장 먼저 보게 될 광경은?',
    options: [
      {
        id: 'A',
        text: '`최종_진짜최종_v4` 파일과 언젠가 볼 것 같은 스크린샷 3,000장이 층층이 쌓여 있다.',
        primaryTool: 'duplicate',
        secondaryTool: 'undo',
      },
      {
        id: 'B',
        text: '아이콘 간격부터 폴더 네이밍 규칙까지 내만의 완벽한 기준에 맞춰 칼각으로 정렬되어 있다.',
        primaryTool: 'pen',
        secondaryTool: 'save',
      },
      {
        id: 'C',
        text: '쓰지 않는 앱과 오래된 사진은 주기적으로 싹 비워둬서 바탕화면 배경이 훤히 다 보인다.',
        primaryTool: 'crop',
        secondaryTool: 'eyedropper',
      },
      {
        id: 'D',
        text: '중요 자료는 클라우드·외장하드·카톡 나에게 보내기까지 3중 백업 폴더로 안전하게 보관 중이다.',
        primaryTool: 'save',
        secondaryTool: 'magic_wand',
      },
    ],
  },
  {
    id: 6,
    code: 'SCENE_06 · TREND_SCAN',
    situation: '요즘 핫한 트렌드·밈 흡수 방식',
    question:
      '새로 뜬 카페, 패션, 밈(Meme)이 유행하기 시작했다. 내가 트렌드를 내 것으로 소화하는 방식은?',
    options: [
      {
        id: 'A',
        text: '핵심 포인트와 무드만 귀신같이 뽑아내어 나한테 찰떡같이 어울리는 스타일로 바로 응용한다.',
        primaryTool: 'eyedropper',
        secondaryTool: 'magic_wand',
      },
      {
        id: 'B',
        text: '유행의 시초와 디테일한 맥락까지 끝까지 파고들어 "원래 이건 이런 구조거든" 하고 분석한다.',
        primaryTool: 'pen',
        secondaryTool: 'duplicate',
      },
      {
        id: 'C',
        text: '누구와 대화하든 어색하지 않게 적당히 알아두고, 상대 취향에 맞춰 자연스럽게 맞장구쳐 준다.',
        primaryTool: 'blur',
        secondaryTool: 'crop',
      },
      {
        id: 'D',
        text: '따라 해볼까 말까 장바구니에 담았다 뺐다 고민하다가, 막상 결심할 때쯤 다음 유행이 와 있다.',
        primaryTool: 'undo',
        secondaryTool: 'blur',
      },
    ],
  },
  {
    id: 7,
    code: 'SCENE_07 · CONFLICT',
    situation: '관계에서 사소한 서운함이 생겼을 때',
    question:
      '친한 친구나 동료의 별뜻 없는 한마디가 은근히 마음에 걸린다. 이 껄끄러운 감정을 다루는 나의 방식은?',
    options: [
      {
        id: 'A',
        text: '"내가 아까 너무 예민하게 굴었나?" 그 대화 장면을 밤새 머릿속으로 되감으며 혼자 복기한다.',
        primaryTool: 'undo',
        secondaryTool: 'magic_wand',
      },
      {
        id: 'B',
        text: '계속 스트레스받을 바엔 차라리 핵심만 짧고 분명하게 말하거나, 안 맞으면 조용히 거리를 둔다.',
        primaryTool: 'crop',
        secondaryTool: 'save',
      },
      {
        id: 'C',
        text: '직접 부딪혀 분위기 깨지는 건 싫어서, 며칠 지나면 웃으며 넘길 수 있게 감정을 둥글게 녹인다.',
        primaryTool: 'blur',
        secondaryTool: 'duplicate',
      },
      {
        id: 'D',
        text: '상대의 평소 말투와 오늘 컨디션을 빠르게 스캔해 "아, 피곤해서 저렇게 말했구나" 하고 맥락을 읽는다.',
        primaryTool: 'eyedropper',
        secondaryTool: 'pen',
      },
    ],
  },
  {
    id: 8,
    code: 'SCENE_08 · DEADLINE',
    situation: '마감 10분 전, 최종 제출 직전',
    question:
      '중요한 발표 자료나 개인 작업물을 드디어 제출할 시간! 마지막 10분 동안 내가 하고 있는 행동은?',
    options: [
      {
        id: 'A',
        text: '남들은 절대 못 찾을 0.5pt 폰트 크기와 문장 어미 하나가 마음에 안 들어 끝까지 깎고 있다.',
        primaryTool: 'pen',
        secondaryTool: 'undo',
      },
      {
        id: 'B',
        text: '파일 깨짐은 없는지 PDF 변환, 메일 첨부 확인, 사본 저장까지 세 번 더블체크해야 안심된다.',
        primaryTool: 'save',
        secondaryTool: 'blur',
      },
      {
        id: 'C',
        text: '"전체 흐름 좋고 핵심 다 들어갔네! 제출!" 쿨하게 전송 버튼을 누르고 바로 퇴근 모드로 전환한다.',
        primaryTool: 'magic_wand',
        secondaryTool: 'crop',
      },
      {
        id: 'D',
        text: '아까워 못 버린 보너스 슬라이드와 참고 아이디어를 부록에라도 꽉꽉 끼워 넣어 제출한다.',
        primaryTool: 'duplicate',
        secondaryTool: 'eyedropper',
      },
    ],
  },
];

export function calculateToolResult(answers: Record<number, 'A' | 'B' | 'C' | 'D'>): ToolId {
  const scores: Record<ToolId, number> = {
    undo: 0,
    pen: 0,
    eyedropper: 0,
    duplicate: 0,
    magic_wand: 0,
    save: 0,
    crop: 0,
    blur: 0,
  };

  const primaryHits: Record<ToolId, number> = {
    undo: 0,
    pen: 0,
    eyedropper: 0,
    duplicate: 0,
    magic_wand: 0,
    save: 0,
    crop: 0,
    blur: 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const chosenId = answers[question.id];
    const option = question.options.find((opt) => opt.id === chosenId);
    if (!option) continue;

    scores[option.primaryTool] += 3;
    primaryHits[option.primaryTool] += 1;
    scores[option.secondaryTool] += 1;
  }

  const allTools = Object.keys(scores) as ToolId[];
  allTools.sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    if (primaryHits[b] !== primaryHits[a]) return primaryHits[b] - primaryHits[a];
    return a.localeCompare(b);
  });

  return allTools[0];
}
