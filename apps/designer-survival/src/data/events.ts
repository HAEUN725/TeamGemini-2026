import {
  GameEvent,
  PosterMutation,
  PosterState,
  SenderRole,
  SpecialPopupEvent,
} from '../types/game';

export const INITIAL_POSTER_STATE: PosterState = {
  logoScale: 1,
  logoFullScreen: false,
  gradientLevel: 0,
  textSlant: false,
  fontMood: 'modern',
  colorScheme: 'cobalt',
  textScale: 1,
  marginMode: 'normal',
  clutter: [],
  fileName: 'PROJECT_v1.0.pxd',
};

export function applyPosterMutation(
  prev: PosterState,
  mutation?: PosterMutation
): PosterState {
  if (!mutation) return prev;
  if (mutation.resetToInitial) {
    return {
      ...INITIAL_POSTER_STATE,
      fileName: mutation.fileSuffix
        ? `PROJECT_${mutation.fileSuffix}.pxd`
        : 'PROJECT_v1_복구최종.pxd',
    };
  }

  const nextClutter = [...prev.clutter];
  if (mutation.addClutter) {
    for (const item of mutation.addClutter) {
      if (!nextClutter.includes(item)) {
        nextClutter.push(item);
      }
    }
  }

  const baseFile = prev.fileName.replace(/\.pxd$|\.psd$|\.pptx$/i, '');
  const nextFileName = mutation.fileSuffix
    ? `${baseFile}_${mutation.fileSuffix}`
    : prev.fileName;

  return {
    logoScale: Math.max(0.6, Math.min(3.4, prev.logoScale + (mutation.logoScaleDelta ?? 0))),
    logoFullScreen: mutation.setLogoFullScreen ?? prev.logoFullScreen,
    gradientLevel: Math.max(0, Math.min(3, prev.gradientLevel + (mutation.gradientLevelDelta ?? 0))),
    textSlant: mutation.toggleSlant ? !prev.textSlant : prev.textSlant,
    fontMood: mutation.fontMood ?? prev.fontMood,
    colorScheme: mutation.colorScheme ?? prev.colorScheme,
    textScale: Math.max(0.8, Math.min(1.75, prev.textScale + (mutation.textScaleDelta ?? 0))),
    marginMode: mutation.marginMode ?? prev.marginMode,
    clutter: nextClutter,
    fileName: nextFileName.endsWith('.pptx') || nextFileName.endsWith('.psd') || nextFileName.endsWith('.pxd')
      ? nextFileName
      : `${nextFileName}.psd`,
  };
}

export const ALL_EVENTS: GameEvent[] = [
  // ================= DAY 1 SIGNATURE & POOL =================
  {
    id: 'day1_logo_bigger',
    dayHint: 1,
    isSignature: true,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오전 09:42',
    message: '디자이너님 첫 시안 잘 봤어요! 깔끔한데... 우리 회사 로고가 좀 더 컸으면 좋겠어요. 한눈에 확 띄게!',
    subContext: '현재 로고 비율: 상단 그리드 기준 12% 황금비율 배치 완료',
    choices: [
      {
        label: 'A. 로고를 200% 확대한다.',
        tag: '순응형 수정',
        clientReply: '오~ 이제야 좀 보이네요! 근데 메인 타이틀이랑 살짝 부딪히는 것 같기도 하고? 일단 좋아요ㅎㅎ',
        designerThought: '그리드 시스템이 조용히 눈물을 흘렸지만 대표님 광대는 승천했다.',
        delta: { mental: -10, satisfaction: +14, completion: -8, hours: -3, finalFiles: 2 },
        posterMutation: { logoScaleDelta: 1.1, fileSuffix: '로고확대' },
      },
      {
        label: 'B. 현재 크기가 적절한 이유를 설명한다.',
        tag: '논리적 설득',
        clientReply: '음... 시각적 위계? 여백의 미? 무슨 말씀인지는 알겠는데 그래도 15%만 키워주시면 안 될까요?',
        designerThought: 'A4 반 페이지 분량으로 타이포 위계를 설명했더니 기가 빨린다.',
        delta: { mental: -8, satisfaction: -5, completion: +12, hours: -4, rebellion: 1 },
      },
      {
        label: 'C. 로고를 화면 전체에 깔아버린다.',
        tag: '광기의 도발',
        clientReply: '헉ㅋㅋㅋ 이 정도로 과감하게 가자고요?! 아니 잠깐만요, 보다 보니까 웅장한 것 같기도 하고...?',
        designerThought: '포스터가 아니라 간판이 되었지만 내 안의 도파민은 폭발했다.',
        delta: { mental: +8, satisfaction: +6, completion: -16, hours: -2, finalFiles: 3 },
        posterMutation: { setLogoFullScreen: true, logoScaleDelta: 1.8, fileSuffix: '로고왕크게' },
      },
    ],
  },
  {
    id: 'pool_emotional_font',
    dayHint: 1,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 01:15',
    message: '고딕체도 깔끔하긴 한데, 글씨가 좀 더 감성적이었으면 좋겠어요. 새벽 세 시에 비 오는 창밖을 보는 느낌?',
    subContext: '프로젝트 주제: IT 디자인 컨퍼런스 홍보 포스터',
    choices: [
      {
        label: 'A. 아련한 명조체와 손글씨 느낌으로 바꾼다.',
        tag: '감성 주입',
        clientReply: '어머, 갑자기 독립영화 포스터 같아졌네요! IT 행사인 건 잘 안 보이지만 감성은 합격이에요!',
        designerThought: '테크 컨퍼런스 포스터에서 시집 냄새가 나기 시작했다.',
        delta: { mental: -9, satisfaction: +13, completion: -7, hours: -4, finalFiles: 2 },
        posterMutation: { fontMood: 'emotional', fileSuffix: '감성폰트' },
      },
      {
        label: 'B. 행사 성격상 모던 산세리프가 맞다고 설득한다.',
        tag: '컨셉 사수',
        clientReply: '아하... 가독성 때문이군요. 알겠어요, 디자이너님 고집이 있으시네~',
        designerThought: '고집이 아니라 기본입니다 대표님...',
        delta: { mental: -6, satisfaction: -6, completion: +11, hours: -3, rebellion: 1 },
      },
      {
        label: 'C. 폰트 추천 AI 플러그인으로 10종을 자동 생성한다.',
        tag: '자동화 실험',
        clientReply: '와 시안을 벌써 열 개나 주셨어요? 7번 외계어 같은 폰트 은근 느낌 있네요!',
        designerThought: '글자가 반쯤 깨졌는데 저걸 고르시다니 세상은 넓다.',
        delta: { mental: +4, satisfaction: +7, completion: -9, hours: -1, aiReliance: 1, finalFiles: 3 },
        posterMutation: { fontMood: 'emotional', addClutter: ['ai_glitch'], fileSuffix: 'AI폰트10종' },
      },
    ],
  },
  {
    id: 'pool_5min_job',
    dayHint: 1,
    senderName: '이준호 대리',
    senderTitle: '마케팅팀 담당자',
    senderRole: SenderRole.MARKETER,
    timeLabel: '오후 04:50',
    message: '디자이너님~ 포스터 중앙 오브젝트 구도만 입체적으로 살짝 비틀어주실 수 있나요? 이거 전문가시니까 5분이면 되는 거 아닌가요? ㅎㅎ',
    subContext: '2D 그래픽을 3D 입체 각도로 새로 그려야 하는 작업',
    choices: [
      {
        label: 'A. “네...” 하고 3시간 동안 다시 그린다.',
        tag: '영혼 갈기',
        clientReply: '역시 금손이시네요! 5분 만에 뚝딱 하실 줄 알았어요~ 감사합니다!',
        designerThought: '내 3시간이 저 사람 머릿속에선 진짜 5분으로 저장되었다.',
        delta: { mental: -16, satisfaction: +12, completion: +8, hours: -6, caffeine: 1, finalFiles: 2 },
      },
      {
        label: 'B. 작업 공정과 예상 소요 시간(4시간)을 공지한다.',
        tag: '팩트 폭격',
        clientReply: '헉 그 정도나 걸려요? 포토샵에 회전 버튼 누르면 되는 줄 알았지... 그럼 살짝만 해주세요.',
        designerThought: '포토샵에 ‘입체로 돌리기’ 버튼이 있으면 나도 사고 싶다.',
        delta: { mental: -4, satisfaction: -7, completion: +6, hours: -3, rebellion: 1 },
      },
      {
        label: 'C. 진짜로 딱 5분 동안만 왜곡 필터를 먹여서 보낸다.',
        tag: '말 그대로 5분컷',
        clientReply: '어... 뭔가 찌그러진 호떡 같긴 한데 정말 5분 만에 주셨네요ㅋㅋ 빠르다!',
        designerThought: '5분 퀄리티를 원하셨으니 정확한 정량 제공입니다.',
        delta: { mental: +7, satisfaction: +4, completion: -12, hours: -1, finalFiles: 1 },
        posterMutation: { toggleSlant: true, fileSuffix: '5분컷' },
      },
    ],
  },
  {
    id: 'pool_hwp_logo',
    dayHint: 1,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 02:30',
    message: '요청하신 회사 로고 AI 원본 파일 못 찾아서요~ 대신 한글(.hwp) 문서 표 안에 캡처해서 넣은 파일 보내드렸어요!',
    subContext: '첨부파일: 회사소개서_2014년_최종.hwp (해상도 72dpi 추정)',
    choices: [
      {
        label: 'A. 펜툴로 로고 곡선을 한 땀 한 땀 다시 딴다.',
        tag: '장인 정신',
        clientReply: '어머 로고가 왜 이렇게 선명해졌죠? 역시 프로는 다르시네요!',
        designerThought: '베지어 곡선 핸들을 당기다 내 손목 인대도 같이 당겨졌다.',
        delta: { mental: -14, satisfaction: +11, completion: +14, hours: -5, caffeine: 1 },
      },
      {
        label: 'B. 깨진 로고를 그대로 확대해서 시안에 얹어 보여준다.',
        tag: '현실 직시',
        clientReply: '앗 로고가 마인크래프트처럼 깨지네요?! 홍보팀 뒤져서 원본 찾아볼게요;;',
        designerThought: '백 마디 말보다 깍두기 픽셀 한 번 보여주는 게 빠르다.',
        delta: { mental: +5, satisfaction: -6, completion: +4, hours: -2, rebellion: 1 },
        posterMutation: { addClutter: ['low_res_cutout'], fileSuffix: '화질확인용' },
      },
      {
        label: 'C. 자동 벡터 트레이싱을 돌리고 뭉개진 모서리는 모른 척한다.',
        tag: '자동 트레이싱',
        clientReply: '음 로고 끝이 살짝 녹은 초콜릿 같긴 한데 멀리서 보면 괜찮네요!',
        designerThought: '멀리서 보면 인생도 희극이고 로고도 벡터다.',
        delta: { mental: +3, satisfaction: +5, completion: -8, hours: -1, aiReliance: 1, finalFiles: 1 },
      },
    ],
  },
  {
    id: 'pool_free_font_cost',
    dayHint: 1,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 05:40',
    message: '견적서에 유료 서체 라이선스 항목이 있던데, 요즘 인터넷에 무료 폰트 많잖아요~ 무료 폰트 쓰는데 왜 디자인 비용이 들어가나요?',
    subContext: '상업용 인쇄 및 옥외광고 라이선스 검토 필요',
    choices: [
      {
        label: 'A. 저작권법 위반 사례와 합의금 내역을 친절히 링크해 준다.',
        tag: '법무팀 빙의',
        clientReply: '헉 법무법인 내용증명이요?! 쿨럭... 그냥 안전하게 라이선스 있는 걸로 가시죠!',
        designerThought: '합의금 세 글자만큼 설득력 있는 디자인 용어는 없다.',
        delta: { mental: -3, satisfaction: +5, completion: +10, hours: -3, rebellion: 1 },
      },
      {
        label: 'B. 검증된 상업용 무료 오픈폰트로 전면 교체 작업한다.',
        tag: '전면 재조판',
        clientReply: '역시 찾아보면 공짜가 다 있다니까요ㅎㅎ 예산 아껴주셔서 고마워요!',
        designerThought: '자간과 행간 세팅을 처음부터 다시 맞췄지만 생색은 0원이다.',
        delta: { mental: -12, satisfaction: +12, completion: +4, hours: -5, finalFiles: 2 },
      },
      {
        label: 'C. 기본 시스템 굴림/돋움 계열 느낌으로 바꿔서 보여준다.',
        tag: '극단적 무료체험',
        clientReply: '어... 구청 민원실 안내문 같아졌네요;; 아까 그 세련된 글씨체로 다시 해주세요!',
        designerThought: '좋은 타이포그래피의 가치는 잃어봐야 비로소 보인다.',
        delta: { mental: +6, satisfaction: -9, completion: -6, hours: -2, rebellion: 1 },
        posterMutation: { fontMood: 'ppt', fileSuffix: '기본폰트테스트' },
      },
    ],
  },
  {
    id: 'pool_prof_soul',
    dayHint: 1,
    senderName: '최엄격 자문교수',
    senderTitle: '디자인 자문위원 · 미대 교수',
    senderRole: SenderRole.PROFESSOR,
    timeLabel: '오후 06:15',
    message: '음, 손은 빠른 것 같은데... 이 포스터에는 디자이너의 ‘영혼’이 안 보여요. 본질적인 조형 언어가 뭡니까?',
    subContext: '산학협력 자문 미팅 중 갑작스러운 학부 크리틱 타임 발생',
    choices: [
      {
        label: 'A. 바우하우스와 해체주의를 섞어 즉석에서 철학적 의미를 부여한다.',
        tag: '현란한 언변',
        clientReply: '오호... 도시의 파편화된 리듬을 역설적으로 시각화했다? 자네 제법이군.',
        designerThought: '사실 어제 야식 먹다가 대충 그은 선인데 교수님이 감동하셨다.',
        delta: { mental: -8, satisfaction: +10, completion: +8, hours: -3 },
      },
      {
        label: 'B. 빨간 펜 지적 사항을 받아 적어 시안 구성을 뜯어고친다.',
        tag: '수능형 모범생',
        clientReply: '그래, 조형적 긴장감이 조금 살아났어. 다음 주까지 20안 더 뽑아 오게.',
        designerThought: '교수님 저 졸업한 지가 언젠데 아직도 과제 지옥인가요...',
        delta: { mental: -17, satisfaction: +8, completion: +15, hours: -6, caffeine: 1, finalFiles: 3 },
        posterMutation: { addClutter: ['red_pen'], fileSuffix: '교수님피드백' },
      },
      {
        label: 'C. “상업 포스터의 본질은 전환율입니다”라고 정면 반박한다.',
        tag: '자본주의 선언',
        clientReply: '크흠! 요즘 젊은 디자이너들은 너무 실리적이야... (언짢은 표정으로 퇴장)',
        designerThought: '교수님 뒷모습은 서늘했지만 마케팅 대리님이 몰래 엄지를 치켜세웠다.',
        delta: { mental: +7, satisfaction: -8, completion: +5, hours: -2, rebellion: 1 },
      },
    ],
  },

  // ================= DAY 2 SIGNATURE & POOL =================
  {
    id: 'day2_hip_mz',
    dayHint: 2,
    isSignature: true,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오전 10:12',
    message: '어제 시안 팀원들이랑 봤는데요, 너무 정직해요! 요즘 성수동 팝업처럼 좀 더 힙하고 MZ스럽게 해주세요.',
    subContext: '주의: 대표님이 생각하는 MZ의 정의는 아무도 모름',
    choices: [
      {
        label: 'A. 그라디언트를 7개 추가한다.',
        tag: '무지개 과다투여',
        clientReply: '음... 제가 생각한 힙함이랑은 조금 다르네요. 그래도 화려해서 눈에는 확 띄어요!',
        designerThought: '오로라와 형광펜 7색을 부었더니 모니터가 눈부셔서 선글라스가 필요하다.',
        delta: { mental: -12, satisfaction: +11, completion: -11, hours: -4, finalFiles: 3 },
        posterMutation: { gradientLevelDelta: 2, colorScheme: 'neon', fileSuffix: 'MZ그라디언트7단' },
      },
      {
        label: 'B. 구체적인 레퍼런스를 요청한다.',
        tag: '레퍼런스 심문',
        clientReply: '음... 제가 생각한 힙함이랑은 조금 다르네요. 레퍼런스는 딱히 없고 그냥 보면 “오 힙하다!” 싶은 거 있잖아요~',
        designerThought: '결국 스무고개 12턴을 돌고 나서야 Y2K 스티커 느낌이라는 걸 알아냈다.',
        delta: { mental: -11, satisfaction: +4, completion: +10, hours: -5, rebellion: 1 },
      },
      {
        label: 'C. 일단 모든 글자를 기울인다.',
        tag: '속도감 이탤릭',
        clientReply: '음... 제가 생각한 힙함이랑은 조금 다르네요. 글자들이 바람 맞아서 쓰러질 것 같아요ㅋㅋ',
        designerThought: '기울기 -14도면 없던 힙함도 생기는 줄 알았는데 멀미만 생겼다.',
        delta: { mental: +4, satisfaction: -6, completion: -8, hours: -2, finalFiles: 2 },
        posterMutation: { toggleSlant: true, addClutter: ['sparkles'], fileSuffix: '힙하게기울임' },
      },
    ],
  },
  {
    id: 'pool_nephew_designs',
    dayHint: 2,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 01:40',
    message: '제 조카도 디자인과 준비하는데요, 어제 보더니 색감이 너무 심심하대요. 조카가 추천해 준 쨍한 파스텔톤이랑 별 모양 넣어볼까요?',
    subContext: '새로운 아트디렉터 등장: 고3 미대 입시생 조카',
    choices: [
      {
        label: 'A. 조카의 디렉팅대로 파스텔 배색과 반짝이 스티커를 얹는다.',
        tag: '조카님 모시기',
        clientReply: '오~ 우리 조카 눈썰미가 진짜 있네! 아기자기하고 귀엽다고 난리예요ㅎㅎ',
        designerThought: '내 4년제 학위와 실무 경력이 고3 조카의 말 한마디에 무릎을 꿇었다.',
        delta: { mental: -18, satisfaction: +15, completion: -14, hours: -4, finalFiles: 2 },
        posterMutation: { colorScheme: 'pastel_chaos', fontMood: 'comic', addClutter: ['sparkles'], fileSuffix: '조카님픽' },
      },
      {
        label: 'B. 타깃 연령층 데이터와 브랜드 컬러 가이드를 제시하며 방어한다.',
        tag: '데이터 방패',
        clientReply: '아~ 브랜드 가이드라인이 있었죠 참! 조카한테는 그냥 참고했다고 할게요ㅋㅋ',
        designerThought: '휴... 조카님이 다음엔 로고도 그려오실까 봐 등골이 서늘했다.',
        delta: { mental: -7, satisfaction: +3, completion: +12, hours: -4, rebellion: 1 },
      },
      {
        label: 'C. “그럼 조카분께 외주 맡기시죠!”라는 말을 삼키고 시안을 2개로 나눈다.',
        tag: '영혼의 A/B안',
        clientReply: '두 개 다 비교해 보니까 확실히 디자이너님 원래 시안이 고급스럽긴 하네요!',
        designerThought: '비교용 희생양 시안을 하나 더 만드느라 손목만 아작났다.',
        delta: { mental: -13, satisfaction: +11, completion: +9, hours: -6, caffeine: 1, finalFiles: 3 },
      },
    ],
  },
  {
    id: 'pool_reference_copy',
    dayHint: 2,
    senderName: '이준호 대리',
    senderTitle: '마케팅팀 담당자',
    senderRole: SenderRole.MARKETER,
    timeLabel: '오후 03:20',
    message: '디자이너님, 해외 유명 페스티벌 포스터 하나 보내드려요! 표절 말고 ‘참고만’ 해주세요~ 대신 구도랑 폰트랑 색감은 똑같이 가주시면 됩니다!',
    subContext: '참고만 해달라면서 레이아웃 99% 일치를 요구하는 마법의 문장',
    choices: [
      {
        label: 'A. 무드만 재해석하여 독창적인 조형으로 새롭게 디자인한다.',
        tag: '윤리적 재해석',
        clientReply: '어... 보내드린 거랑 느낌이 꽤 다른데... 뭐 표절 시비 없는 게 낫긴 하죠!',
        designerThought: '디자이너의 양심은 지켰지만 설득하느라 진이 다 빠졌다.',
        delta: { mental: -10, satisfaction: -4, completion: +15, hours: -6, rebellion: 1 },
      },
      {
        label: 'B. 요청대로 레퍼런스 구도를 거의 그대로 베껴서 맞춘다.',
        tag: '영혼 가출 카피',
        clientReply: '와 바로 이거죠!! 제가 원하던 세련된 해외 감성이 딱 나왔어요!',
        designerThought: '디자인 커뮤니티에 박제될까 봐 포트폴리오에는 절대 못 넣는다.',
        delta: { mental: -16, satisfaction: +16, completion: -13, hours: -3, finalFiles: 2 },
        posterMutation: { addClutter: ['copycat_grid'], fileSuffix: '레퍼런스참고' },
      },
      {
        label: 'C. 생성형 스타일 변환 매크로로 레퍼런스와 섞어버린다.',
        tag: 'AI 믹서기',
        clientReply: '오묘하게 비슷한데 묘하게 기괴해서 오히려 독창적(?)이네요!',
        designerThought: '저작권과 오리지널리티 사이의 회색 지대에 깃발을 꽂았다.',
        delta: { mental: +2, satisfaction: +9, completion: -6, hours: -1, aiReliance: 1, finalFiles: 2 },
        posterMutation: { gradientLevelDelta: 1, addClutter: ['ai_glitch'], fileSuffix: '스타일믹스' },
      },
    ],
  },
  {
    id: 'pool_change_all_colors',
    dayHint: 2,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 05:05',
    message: '레이아웃이랑 디자인은 진짜 100점이에요! 너무 마음에 드는데, 색만 전부 다 바꿔주세요. 사모님이 금색이랑 빨간색이 재물운에 좋대요.',
    subContext: '현재 코발트블루 모던 컨셉 → 풍수지리 황금색 변경 위기',
    choices: [
      {
        label: 'A. 황금색 배경에 강렬한 적색 포인트로 전면 교체한다.',
        tag: '풍수지리 에디션',
        clientReply: '크으~ 보기만 해도 매출이 터질 것 같은 부자 색감이네요! 사모님도 대만족!',
        designerThought: '디자인 페스티벌 포스터가 순식간에 설날 한우 선물세트 전단지가 되었다.',
        delta: { mental: -15, satisfaction: +16, completion: -14, hours: -4, finalFiles: 2 },
        posterMutation: { colorScheme: 'gold', addClutter: ['urgent_stamp'], fileSuffix: '황금풍수버전' },
      },
      {
        label: 'B. 기존 코발트 톤을 유지하되 골드 포일(박) 후가공 포인트를 제안한다.',
        tag: '고급 타협안',
        clientReply: '오 금박 후가공이요?! 인쇄비는 좀 들겠지만 고급스럽고 재물운도 챙기겠네요!',
        designerThought: '사모님의 풍수지리와 나의 미감을 동시에 구원한 세기의 협상이었다.',
        delta: { mental: -9, satisfaction: +12, completion: +12, hours: -5 },
      },
      {
        label: 'C. 반전 단축키(Ctrl+I)만 눌러서 보색 시안을 던져준다.',
        tag: '1초 보색 반전',
        clientReply: '으악 눈 아파요!! 엑스레이 사진 같아요ㅋㅋ 그냥 조금만 수정할게요!',
        designerThought: '충격 요법이 의외로 잘 먹혔다.',
        delta: { mental: +6, satisfaction: -7, completion: -5, hours: -1, rebellion: 1, finalFiles: 1 },
        posterMutation: { colorScheme: 'inverted', fileSuffix: '컬러반전' },
      },
    ],
  },
  {
    id: 'pool_warm_cold_blue',
    dayHint: 2,
    senderName: '박지현 팀장',
    senderTitle: '디자인팀 팀장',
    senderRole: SenderRole.TEAM_LEAD,
    timeLabel: '오후 06:30',
    message: '클라이언트 피드백 정리해 왔어. “차가운 도시 느낌인데 따뜻하고 인간미 넘치는 블루”로 톤앤매너 잡아달래. 무슨 느낌인지 알지?',
    subContext: '뜨거운 아이스 아메리카노급 형용모순 미션 발생',
    choices: [
      {
        label: 'A. 채도를 낮춘 스틸 블루부터 웜 시안까지 컬러칩 12단계를 뽑아간다.',
        tag: '팬톤 인간화',
        clientReply: '역시 시안을 깔아줘야 대화가 된다니까. 7번 블루로 컨펌 났어! 고생했다.',
        designerThought: '결국 그냥 평범한 하늘색이었지만 과정은 고행길이었다.',
        delta: { mental: -13, satisfaction: +11, completion: +11, hours: -5, caffeine: 1, finalFiles: 3 },
      },
      {
        label: 'B. “차가운 블루와 따뜻한 블루는 물리적으로 공존 불가합니다”라고 말한다.',
        tag: '이과적 반항',
        clientReply: '야 나도 알아... 나도 전달하면서 현타 왔어. 그냥 보라색 한 방울만 섞어봐.',
        designerThought: '팀장님 눈밑 다크서클이 턱 끝까지 내려와 있어서 더 따지지 못했다.',
        delta: { mental: -5, satisfaction: -3, completion: +5, hours: -3, rebellion: 1 },
      },
      {
        label: 'C. 블루 위에 주황색 그라디언트를 반반씩 부어버린다.',
        tag: '물리적 냉온탕',
        clientReply: '오 위에는 차갑고 아래는 따뜻하네! 문자 그대로 해석했구나ㅋㅋ 의외로 통과!',
        designerThought: '냉탕과 온탕을 한 캔버스에 담았더니 찜질방 간판이 떠올랐다.',
        delta: { mental: +4, satisfaction: +8, completion: -7, hours: -2, finalFiles: 2 },
        posterMutation: { gradientLevelDelta: 1, fileSuffix: '따뜻한차단블루' },
      },
    ],
  },
  {
    id: 'pool_paradox_layout',
    dayHint: 2,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오전 11:25',
    message: '한 가지만 부탁드릴게요! 로고는 더 크게 해주시고요, 전체적으로 여백은 시원하게 넓히면서, 본문 글씨도 큼직큼직하게 키워주세요!',
    subContext: '유클리드 기하학과 물리 법칙을 거스르는 3대 요청',
    choices: [
      {
        label: 'A. 글씨와 로고를 전부 키우고 여백이 사라진 척 우긴다.',
        tag: '물리법칙 무시',
        clientReply: '글씨가 시원시원해서 돋보기 안 써도 되겠어요! 꽉 찬 느낌도 좋네요!',
        designerThought: '여백은 0px이 되었지만 클라이언트는 여백이 넓어졌다고 믿는다.',
        delta: { mental: -12, satisfaction: +14, completion: -12, hours: -3, finalFiles: 2 },
        posterMutation: {
          logoScaleDelta: 0.7,
          textScaleDelta: 0.45,
          marginMode: 'wide_paradox',
          fileSuffix: '크고여백넓게',
        },
      },
      {
        label: 'B. 캔버스 판형 자체를 A2에서 초대형 배너 비율로 바꾼다고 제안한다.',
        tag: '판형 확장술',
        clientReply: '아하 종이가 커지면 다 커질 수 있군요? 아 근데 인쇄 단가가 올라가네... 글씨만 조금 키우죠.',
        designerThought: '견적 추가 한마디에 욕망의 크기가 절반으로 줄어들었다.',
        delta: { mental: -4, satisfaction: +4, completion: +9, hours: -3, rebellion: 1 },
      },
      {
        label: 'C. 부수적인 설명 텍스트를 과감히 쳐내고 핵심 카피만 크게 남긴다.',
        tag: '편집의 미학',
        clientReply: '어? 우리 회사 연혁 문구가 빠졌는데... 뭐 깔끔하긴 엄청 깔끔하네요!',
        designerThought: '클라이언트 몰래 TMI 문장 세 줄을 지웠더니 숨통이 트인다.',
        delta: { mental: -6, satisfaction: -4, completion: +15, hours: -4, rebellion: 1 },
        posterMutation: { textScaleDelta: 0.2, marginMode: 'normal', fileSuffix: '카피압축' },
      },
    ],
  },

  // ================= DAY 3 SIGNATURE & POOL =================
  {
    id: 'day3_vague_feedback',
    dayHint: 3,
    isSignature: true,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오전 10:05',
    message: '디자이너님, 밤새 보면서 고민했는데요... 뭔가 2% 아쉬운데 정확히 뭐가 아쉬운지는 모르겠어요. 느낌 오시죠?',
    subContext: '디자이너 사망 원인 1위: “뭔가 아쉬운데 뭔지는 모르겠어요”',
    choices: [
      {
        label: 'A. 시안을 처음부터 다시 만든다.',
        tag: '전면 재작업',
        clientReply: '와 완전히 새로운 시안이네요! 근데 보니까 이전 시안에서 아쉬웠던 게 뭔지 알 것 같아요ㅋㅋ',
        designerThought: '내 8시간의 산고 끝에 탄생한 시안이 일회용 깨달음 도구로 쓰였다.',
        delta: { mental: -20, satisfaction: +13, completion: +10, hours: -8, caffeine: 1, finalFiles: 4 },
        posterMutation: { colorScheme: 'monochrome', fileSuffix: '전면재작업' },
      },
      {
        label: 'B. 어떤 부분이 아쉬운지 체크리스트로 구체적으로 질문한다.',
        tag: '소크라테스 문답',
        clientReply: '음... 색감? 아니 폰트? 아! 날짜 위치가 살짝 허전했나 봐요! 역시 대화를 해야 해~',
        designerThought: '스무고개 끝에 알아낸 2%의 정체는 하단 날짜 크기 2pt 차이였다.',
        delta: { mental: -9, satisfaction: +7, completion: +11, hours: -4, rebellion: 1 },
      },
      {
        label: 'C. 아무것도 안 바꾸고 파일명만 FINAL_최종_진짜최종.psd로 바꿔 보낸다.',
        tag: '플라시보 기법',
        clientReply: '어머!! 바로 이거예요!! 채도가 훨씬 안정적이고 2%가 딱 채워졌어요! 역시 전문가!',
        designerThought: '단 1픽셀도 건드리지 않았는데 극찬을 받았다. 인간의 뇌란 신비롭다.',
        delta: { mental: +10, satisfaction: +12, completion: 0, hours: -1, finalFiles: 5 },
        posterMutation: { fileSuffix: 'FINAL_최종_진짜최종' },
      },
    ],
  },
  {
    id: 'pool_marketing_qr_flood',
    dayHint: 3,
    senderName: '이준호 대리',
    senderTitle: '마케팅팀 담당자',
    senderRole: SenderRole.MARKETER,
    timeLabel: '오후 01:50',
    message: '디자이너님 긴급 추가요! 인스타 QR, 사전예약 QR, 카톡채널 QR 3개랑 후원사 로고 14개, 그리고 개인정보 약관 전문도 하단에 꼭 넣어주세요!',
    subContext: '포스터 하단 40%가 바코드 전시장으로 변할 위기',
    choices: [
      {
        label: 'A. 모든 QR코드와 약관을 빽빽하게 우겨 넣는다.',
        tag: '전단지 모드',
        clientReply: '완벽합니다! 이제 유관부서 아무도 불만 없겠어요~ 정보 전달력 최고!',
        designerThought: '포스터인지 약 봉투 뒷면 주의사항인지 구별할 수 없게 되었다.',
        delta: { mental: -14, satisfaction: +14, completion: -15, hours: -4, finalFiles: 2 },
        posterMutation: { addClutter: ['qr_codes'], marginMode: 'cramped', fileSuffix: 'QR3종추가' },
      },
      {
        label: 'B. 통합 링크트리 QR 하나로 합치고 약관은 웹페이지로 빼자고 역제안한다.',
        tag: 'UX 기획 제안',
        clientReply: '헐... QR 하나로 세 개를 다 연결할 수 있어요?! 대박, 기획자까지 겸업하시네!',
        designerThought: '포스터의 여백을 구하기 위해 즉석에서 랜딩페이지 기획까지 해버렸다.',
        delta: { mental: -10, satisfaction: +13, completion: +13, hours: -5 },
      },
      {
        label: 'C. 약관 글씨 크기를 3pt로 줄여서 현미경으로만 보이게 깔아준다.',
        tag: '개미 글씨체',
        clientReply: '음 인쇄하면 검은 줄처럼 보일 것 같긴 한데... 법무팀 통과했으니 오케이입니다!',
        designerThought: '시력 2.5 이상만 읽을 수 있는 비밀 주문을 새겨 넣었다.',
        delta: { mental: +3, satisfaction: +6, completion: -4, hours: -2, finalFiles: 2 },
      },
    ],
  },
  {
    id: 'pool_ppt_source',
    dayHint: 3,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 03:35',
    message: '디자이너님~ 나중에 저희 내부 직원들이 문구 조금씩 고쳐 쓰게, 작업하신 포스터 원본을 파워포인트(PPT) 파일로 주실 수 있나요?',
    subContext: '레이어 84개짜리 그래픽 아트워크를 PPT 도형으로 달라는 요청',
    choices: [
      {
        label: 'A. 배경은 통이미지로 굽고 텍스트 박스만 올린 PPT를 따로 만들어 준다.',
        tag: '실무형 우회로',
        clientReply: '오 글자 더블클릭하니까 진짜 고쳐지네요!! 센스 만점이십니다~',
        designerThought: '다음 달에 분명 굴림체로 바뀐 내 포스터를 길거리에서 마주치겠지...',
        delta: { mental: -13, satisfaction: +15, completion: -6, hours: -5, finalFiles: 3 },
        posterMutation: { fontMood: 'ppt', fileSuffix: '내부수정용.pptx' },
      },
      {
        label: 'B. 원본 파일 반출은 추가 계약 사항이며 PPT 호환이 불가하다고 안내한다.',
        tag: '계약서 방어',
        clientReply: '아... 원본은 별도 비용이군요. 그럼 그냥 문구 바뀔 때마다 디자이너님께 연락드릴게요!',
        designerThought: '원본은 지켰지만 평생 A/S 당첨 예감이 스쳐 지나간다.',
        delta: { mental: -5, satisfaction: -6, completion: +10, hours: -2, rebellion: 1 },
      },
      {
        label: 'C. 포스터 전체를 통짜 JPG 한 장으로 PPT 슬라이드에 얹어서 보낸다.',
        tag: '꼼수 PPT',
        clientReply: '어라? PPT는 맞는데 왜 글자가 안 잡히죠? 내 컴퓨터가 고장 났나...',
        designerThought: '분명 PPT 파일로 달라고만 하셨지 도형 분해해 달라고는 안 하셨으니까요.',
        delta: { mental: +6, satisfaction: -5, completion: +2, hours: -1, rebellion: 1, finalFiles: 1 },
      },
    ],
  },
  {
    id: 'pool_ai_fast',
    dayHint: 3,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 04:45',
    message: '제가 어제 유튜브에서 봤는데요, 요즘 AI로 딸깍 하면 포스터 10초 만에 나오던데 왜 시안 수정에 하루나 걸리나요?',
    subContext: '유튜브 알고리즘이 또 한 명의 클라이언트를 각성시켰습니다',
    choices: [
      {
        label: 'A. 인쇄 해상도, CMYK 분판, 상업 저작권 검수 과정을 차분히 브리핑한다.',
        tag: '전문가 브리핑',
        clientReply: '아하... 인쇄소 넘길 땐 그냥 그림 뽑는 거랑 다르군요. 역시 배운 분은 달라!',
        designerThought: '오늘도 디자이너 존재 이유를 증명하느라 성대가 마른다.',
        delta: { mental: -10, satisfaction: +6, completion: +10, hours: -3, rebellion: 1 },
      },
      {
        label: 'B. 진짜 자동 생성 매크로를 돌려서 기괴한 시안 5개를 10초 만에 폭격한다.',
        tag: '딸깍 폭격기',
        clientReply: '헉 손가락이 여섯 개인데 배경은 웅장하네요?! 이 맛에 자동화 쓰나 봐요ㅋㅋ',
        designerThought: '에라 모르겠다, 딸깍을 원하시면 딸깍의 맛을 보여드리지!',
        delta: { mental: +5, satisfaction: +10, completion: -14, hours: -1, aiReliance: 2, finalFiles: 5 },
        posterMutation: { addClutter: ['ai_glitch'], gradientLevelDelta: 1, fileSuffix: 'AI딸깍시안' },
      },
      {
        label: 'C. 속으로 눈물을 삼키며 묵묵히 디테일 리터칭 완성도를 끌어올린다.',
        tag: '묵언수행',
        clientReply: '말씀은 안 하셔도 결과물 보니까 확실히 손맛이 살아있긴 하네요~',
        designerThought: '칭찬은 고맙지만 방금 내 수명이 이틀쯤 단축된 기분이다.',
        delta: { mental: -15, satisfaction: +9, completion: +13, hours: -5, caffeine: 1 },
      },
    ],
  },
  {
    id: 'pool_empty_space_waste',
    dayHint: 3,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 05:50',
    message: '포스터 배경에 빈 공간이 너무 많아서 종이 값이 아까워요! 허전한 데다 귀여운 아이콘이랑 폭죽 일러스트 좀 꽉꽉 채워주세요.',
    subContext: '여백 공포증(Horror Vacui) 발동',
    choices: [
      {
        label: 'A. 빈틈마다 별, 폭죽, 말풍선 아이콘 30개를 뿌려준다.',
        tag: '여백 박멸',
        clientReply: '우와~ 이제야 본전 뽑는 느낌이 나네요! 축제 분위기 물씬 나요!',
        designerThought: '미니멀리즘의 무덤 위에 마트 오픈 전단지 꽃이 피었습니다.',
        delta: { mental: -14, satisfaction: +15, completion: -15, hours: -3, finalFiles: 2 },
        posterMutation: { addClutter: ['icon_flood', 'sparkles'], marginMode: 'cramped', fileSuffix: '아이콘가득' },
      },
      {
        label: 'B. 고급 명품 브랜드 광고 레퍼런스를 보여주며 ‘여백=고급감’ 공식을 설득한다.',
        tag: '명품 심리학',
        clientReply: '오~ 백화점 VIP 라운지 포스터들이 다 비어 있던 게 그런 이유였군요! 납득 완료!',
        designerThought: '‘명품처럼 보인다’는 마법의 주문은 백발백중이다.',
        delta: { mental: -6, satisfaction: +11, completion: +12, hours: -4 },
      },
      {
        label: 'C. 미세한 노이즈 텍스처와 그리드 라인만 얹어 밀도감을 높인다.',
        tag: '디자이너의 묘수',
        clientReply: '오 뭔지는 모르겠는데 안 비어 보이고 묵직해졌어요!',
        designerThought: '가짜 그리드 눈금 몇 개 그었을 뿐인데 밀도가 올라가 보이는 매직.',
        delta: { mental: -7, satisfaction: +8, completion: +14, hours: -4, finalFiles: 1 },
      },
    ],
  },
  {
    id: 'pool_lowres_hair_cutout',
    dayHint: 3,
    senderName: '이준호 대리',
    senderTitle: '마케팅팀 담당자',
    senderRole: SenderRole.MARKETER,
    timeLabel: '오후 02:10',
    message: '연사님 프로필 사진 카톡으로 전달받았어요! 배경 누끼 깔끔하게 따주시고 잔머리 한 올 한 올 자연스럽게 살려주세요~ (파일 용량: 38KB)',
    subContext: '확대하면 모자이크 아트가 되는 초저화질 썸네일 도착',
    choices: [
      {
        label: 'A. 브러시로 머리카락을 직접 그려 넣고 피부 질감까지 복원한다.',
        tag: '디지털 성형외과',
        clientReply: '와 대박!! 연사님이 실물보다 잘 나왔다고 프로필 사진으로 쓰시겠대요!',
        designerThought: '그래픽 디자이너로 입사했는데 초상화 복원 전문가가 되어간다.',
        delta: { mental: -16, satisfaction: +14, completion: +11, hours: -6, caffeine: 1, finalFiles: 2 },
      },
      {
        label: 'B. 원본 고해상도 사진 없이는 인쇄 불가하다고 단호히 반려한다.',
        tag: '인쇄 사고 예방',
        clientReply: '앗 그렇게 심각해요? 연사님 소속사에 전화해서 원본 다시 받아올게요!',
        designerThought: '가만히 놔뒀으면 인쇄 사고 독박은 내 차지였을 것이다.',
        delta: { mental: -4, satisfaction: -4, completion: +12, hours: -2, rebellion: 1 },
      },
      {
        label: 'C. 업스케일링 매크로를 돌리고 하프톤 망점 그래픽으로 뭉개버린다.',
        tag: '팝아트 위장술',
        clientReply: '오 화질 안 좋은 걸 팝아트 컨셉으로 승화시키셨네요?! 아이디어 좋다!',
        designerThought: '위기를 컨셉으로 포장하는 능력만 나날이 만렙을 찍고 있다.',
        delta: { mental: +4, satisfaction: +10, completion: +6, hours: -2, aiReliance: 1, finalFiles: 1 },
        posterMutation: { addClutter: ['low_res_cutout'], fileSuffix: '하프톤합성' },
      },
    ],
  },

  // ================= DAY 4 SIGNATURE & POOL =================
  {
    id: 'day4_overnight_simple',
    dayHint: 4,
    isSignature: true,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 06:58',
    message: '디자이너님 퇴근 전이시죠?ㅎㅎ 갑자기 행사 타이틀이랑 메인 컨셉이 바뀌어서요! 내일 아침 9시까지 가능하시죠? 간단한 수정이라서요~',
    subContext: '퇴근 2분 전 도착한 ‘간단한 수정’ (수정 항목 총 14줄)',
    choices: [
      {
        label: 'A. 아이스 아메리카노 샷 추가하고 밤을 새운다.',
        tag: '철야 크런치',
        clientReply: '역시 책임감 최고!! 아침 일찍 시안 받으니까 하루가 든든하네요ㅎㅎ',
        designerThought: '새벽 4시의 사무실 형광등 불빛... 내 영혼이 로그아웃 중이다.',
        delta: { mental: -22, satisfaction: +17, completion: +12, hours: -8, caffeine: 2, finalFiles: 4 },
        posterMutation: { addClutter: ['urgent_stamp'], fileSuffix: '새벽4시철야본' },
      },
      {
        label: 'B. 내일 오전까지는 핵심 타이틀만 반영하고 나머지는 일정을 조율한다.',
        tag: '일정 협상가',
        clientReply: '음 급하긴 한데... 알겠습니다! 내일 아침엔 타이틀 바뀐 것만 먼저 보고실에 올릴게요.',
        designerThought: '안 된다고 말할 용기가 내 저녁 식사와 수면 6시간을 지켰다.',
        delta: { mental: -7, satisfaction: +3, completion: +10, hours: -4, rebellion: 1 },
      },
      {
        label: 'C. 조용히 노트북을 덮고 알람을 끈 채 잠든다.',
        tag: '생존 본능',
        clientReply: '(부재중 전화 11통) 디자이너님?? 출근하시는 중이죠?? 제발 답장 좀 주세요!!',
        designerThought: '8시간 숙면으로 피부는 광채를 되찾았으나 단톡방은 불바다가 되었다.',
        delta: { mental: +18, satisfaction: -20, completion: -8, hours: -2, rebellion: 2 },
      },
    ],
  },
  {
    id: 'pool_one_last_thing',
    dayHint: 4,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 02:15',
    message: '아까 오전 거로 진짜 마지막 수정이라고 말씀드렸는데요! 딱 한 가지만 더요~ 상단 구도랑 하단 배치랑 색감만 살짝 뒤집어볼까요?',
    subContext: '거짓말 탐지기가 폭발하는 문장: “진짜 마지막으로 한 가지만 더”',
    choices: [
      {
        label: 'A. 군말 없이 세 가지 ‘한 가지 수정’을 전부 반영해 준다.',
        tag: '무한 수정 루프',
        clientReply: '감사합니다!! 아 그리고 보니까 오른쪽 여백도... (메시지 입력 중...)',
        designerThought: '한 번 열어준 무료 수정의 문은 절대 스스로 닫히지 않는다.',
        delta: { mental: -16, satisfaction: +14, completion: -5, hours: -5, finalFiles: 4 },
        posterMutation: { colorScheme: 'inverted', fileSuffix: '진짜마지막수정_추가' },
      },
      {
        label: 'B. 계약서상 무상 수정 횟수 초과임을 알리고 추가 비용 안내서를 보낸다.',
        tag: '유료화 방어막',
        clientReply: '엇 추가 비용이 발생하나요?! 아 그럼 지금 버전도 충분히 예쁘니까 그냥 갈게요!',
        designerThought: '유료 전환 안내만큼 클라이언트의 결단력을 높여주는 명약은 없다.',
        delta: { mental: +4, satisfaction: -5, completion: +9, hours: -2, rebellion: 1 },
      },
      {
        label: 'C. 레이어 순서만 랜덤으로 섞어주는 매크로를 돌려 3분 만에 던진다.',
        tag: '매크로 연성',
        clientReply: '오 전위적인 콜라주 느낌! 신선해서 오히려 젊은 층한테 먹히겠어요!',
        designerThought: '내 의도와 상관없이 현대미술의 영역으로 진입 중이다.',
        delta: { mental: +3, satisfaction: +8, completion: -10, hours: -1, aiReliance: 1, finalFiles: 3 },
        posterMutation: { toggleSlant: true, gradientLevelDelta: 1, fileSuffix: '콜라주최최종' },
      },
    ],
  },
  {
    id: 'pool_cmyk_emergency',
    dayHint: 4,
    senderName: '박지현 팀장',
    senderTitle: '디자인팀 팀장',
    senderRole: SenderRole.TEAM_LEAD,
    timeLabel: '오후 04:10',
    message: '비상이다!! 방금 인쇄소 기장님한테 전화 왔는데 작업 파일 컬러 모드가 RGB로 되어 있대! 형광 파랑이랑 네온 그린 다 죽는다고 난리 났어!',
    subContext: '모니터 속 영롱한 RGB 네온 컬러가 CMYK 인쇄 시 칙칙한 시금치색으로 변할 위기',
    choices: [
      {
        label: 'A. CMYK 프로파일로 수동 변환 후 칙칙해진 채도를 채널별로 일일이 보정한다.',
        tag: '인쇄 감리 장인',
        clientReply: '휴... 기장님이 이제 인쇄 걸어도 되겠대. 십년감수했다 진짜!',
        designerThought: 'RGB의 찬란했던 빛은 잃었지만 인쇄 사고 시말서는 면했다.',
        delta: { mental: -14, satisfaction: +9, completion: +15, hours: -5, caffeine: 1, finalFiles: 2 },
      },
      {
        label: 'B. 별색(팬톤 형광 잉크) 인쇄로 사양을 올리자고 클라이언트를 설득한다.',
        tag: '별색 영업왕',
        clientReply: '형광 별색 잉크요? 실물이 훨씬 쨍하게 나온다면 추가 인쇄비 결제하겠습니다!',
        designerThought: '실수를 프리미엄 옵션 업셀링으로 바꾼 기적의 화술!',
        delta: { mental: -6, satisfaction: +13, completion: +14, hours: -4 },
      },
      {
        label: 'C. “원래 빈티지 리소그래피 컨셉입니다”라고 우기며 그대로 넘긴다.',
        tag: '컨셉 우기기',
        clientReply: '음... 모니터보다 색이 차분해지긴 했는데 나름 레트로 감성이 있네요?',
        designerThought: '실수하면 빈티지라고 부르라는 선배의 가르침을 실천했다.',
        delta: { mental: +4, satisfaction: -4, completion: -9, hours: -1, rebellion: 1 },
      },
    ],
  },
  {
    id: 'pool_app_crash',
    dayHint: 4,
    senderName: 'PixelCanvas 시스템',
    senderTitle: '운영체제 치명적 경고',
    senderRole: SenderRole.SYSTEM,
    timeLabel: '오후 05:33',
    message: '치명적 오류: PixelCanvas 2003이(가) 예상치 못하게 종료되었습니다. (마지막 수동 저장: 2시간 40분 전)',
    subContext: '레이어 병합 직전 마우스 커서가 무지개 바람개비로 멈췄습니다',
    choices: [
      {
        label: 'A. 임시 폴더(Temp)를 샅샅이 뒤져 깨진 캐시 파일을 복구해 낸다.',
        tag: '데이터 네크로맨서',
        clientReply: '(팀장님) 오 복구 성공했어? 지금 당장 외장하드랑 클라우드에 삼중 백업해!',
        designerThought: '심장이 발끝까지 떨어졌다가 다시 붙었다. 지금부터 10초마다 Ctrl+S 누른다.',
        delta: { mental: -13, satisfaction: +4, completion: +10, hours: -4, finalFiles: 3 },
        posterMutation: { fileSuffix: '복구본_백업' },
      },
      {
        label: 'B. 기억을 더듬어 2시간 반 분량을 분노의 단축키 연타로 다시 만든다.',
        tag: '분노의 재작업',
        clientReply: '(팀장님) 어? 아까보다 레이아웃이 더 깔끔해졌는데? 전화위복이네!',
        designerThought: '한 번 해본 작업이라 속도는 2배였지만 눈에서 흐르는 건 땀이 아니다.',
        delta: { mental: -19, satisfaction: +6, completion: +13, hours: -6, caffeine: 1, finalFiles: 2 },
      },
      {
        label: 'C. 아까 메신저에 캡처해 뒀던 미리보기 이미지를 AI 업스케일러로 뻥튀기한다.',
        tag: '야매 복원술',
        clientReply: '(팀장님) 가까이서 보면 글자 테두리가 좀 뭉개진 것 같은데... 내 기분 탓인가?',
        designerThought: '원본 레이어는 영원히 별이 되었지만 아무도 눈치채지 못했다.',
        delta: { mental: +2, satisfaction: +3, completion: -12, hours: -1, aiReliance: 1, finalFiles: 1 },
        posterMutation: { addClutter: ['ai_glitch'], fileSuffix: '캡처복원' },
      },
    ],
  },
  {
    id: 'pool_minimal_maximal',
    dayHint: 4,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오전 11:40',
    message: '경쟁사 포스터 보니까 심플하고 미니멀한데, 동시에 엄청 꽉 차 보이고 화려하더라고요! 우리도 그렇게 ‘화려한 미니멀리즘’으로 가요!',
    subContext: '미니멀리즘과 맥시멀리즘의 이종격투기 매치 성사',
    choices: [
      {
        label: 'A. 구조는 극도로 단순화하고 초고채도 타이포 포인트 하나만 강렬하게 준다.',
        tag: '스위스 모더니즘',
        clientReply: '오오!! 단순한데 시선이 확 꽂혀요! 이게 바로 화려한 미니멀이군요!',
        designerThought: '찰떡같이 개떡 같은 말을 해석해 낸 나 자신에게 박수를 보낸다.',
        delta: { mental: -11, satisfaction: +14, completion: +15, hours: -5 },
        posterMutation: { colorScheme: 'cobalt', marginMode: 'normal', fileSuffix: '임팩트미니멀' },
      },
      {
        label: 'B. 배경엔 화려한 그라디언트를 깔고 반짝이 효과를 잔뜩 얹는다.',
        tag: '화려함 몰빵',
        clientReply: '화려한 건 합격인데 미니멀은 어디 갔죠?ㅋㅋ 뭐 예쁘니까 패스!',
        designerThought: '두 단어 중 앞 단어(‘화려한’)만 선택적 청취하기로 했다.',
        delta: { mental: -8, satisfaction: +11, completion: -10, hours: -3, finalFiles: 2 },
        posterMutation: { gradientLevelDelta: 1, addClutter: ['sparkles'], fileSuffix: '화려한미니멀' },
      },
      {
        label: 'C. 미니멀 안과 맥시멀 안 두 개는 양립할 수 없다고 정중히 선을 긋는다.',
        tag: '개념 정리',
        clientReply: '에이~ 요즘 트렌드는 원래 다 섞는 거라던데 디자이너님이 너무 FM이시네~',
        designerThought: 'FM이 아니라 국어사전 정의입니다 대표님...',
        delta: { mental: -6, satisfaction: -7, completion: +8, hours: -2, rebellion: 1 },
      },
    ],
  },
  {
    id: 'pool_cancel_revert_prev',
    dayHint: 4,
    senderName: '이준호 대리',
    senderTitle: '마케팅팀 담당자',
    senderRole: SenderRole.MARKETER,
    timeLabel: '오후 03:05',
    message: '디자이너님 죄송해요!! 방금 컨펌 회의했는데 오늘 오전 수정안 전부 취소고요, 어제 오후 4시 버전에서 폰트만 오늘 버전으로 섞어주실래요?',
    subContext: '버전 히스토리 미궁 속으로 타임머신 탑승',
    choices: [
      {
        label: 'A. 시간대별 백업 폴더에서 정확히 어제 4시 레이어를 발굴해 조합한다.',
        tag: '아카이브 장인',
        clientReply: '와 그걸 다 날짜별로 백업해 두셨어요?! 진짜 프로 중의 프로십니다!',
        designerThought: '파일이 20개를 넘어가면서 내 하드디스크도 혼돈에 빠졌다.',
        delta: { mental: -12, satisfaction: +14, completion: +8, hours: -4, finalFiles: 5 },
        posterMutation: { fileSuffix: '어제4시버전_폰트합체' },
      },
      {
        label: 'B. 버전 롤백 시 마감 시간을 맞추기 어렵다며 수정 항목을 1개로 제한한다.',
        tag: '범위 컷오프',
        clientReply: '아 마감 시간이 빠듯하긴 하죠... 그럼 컬러만 어제 걸로 되돌려주세요!',
        designerThought: '원칙을 세우지 않으면 금요일 밤까지 하이브리드 키메라를 만들 판이다.',
        delta: { mental: -5, satisfaction: -3, completion: +9, hours: -2, rebellion: 1 },
      },
      {
        label: 'C. 대충 기억나는 대로 눈대중 복원해서 보낸다.',
        tag: '기억력 의존',
        clientReply: '음 어제 4시 버전이랑 미묘하게 다른 것 같기도 한데... 저희도 헷갈리니 이대로 가죠!',
        designerThought: '클라이언트도 어제 버전을 정확히 기억 못 한다는 사실에 배팅해 승리했다.',
        delta: { mental: +4, satisfaction: +7, completion: -6, hours: -1, finalFiles: 2 },
      },
    ],
  },

  // ================= DAY 5 SIGNATURE & POOL =================
  {
    id: 'day5_first_draft_best',
    dayHint: 5,
    isSignature: true,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오전 11:10',
    message: '디자이너님 5일 동안 정말 고생 많으셨어요! 근데 다 같이 모아놓고 보니까요... 제일 처음 주셨던 1일 차 시안이 제일 좋았던 것 같아요ㅎㅎ',
    subContext: '디자이너 대단원의 클라이맥스: “돌고 돌아 1안 엔딩”',
    choices: [
      {
        label: 'A. 말없이 1일 차 처음 시안(v1.0)을 복구한다.',
        tag: '초기 시안 복구',
        clientReply: '역시 첫인상이 제일 정확하다니까요!! 깔끔하고 세련됐어요! 최종 컨펌합니다!!',
        designerThought: '지난 나흘간의 로고 확대와 무지개 그라디언트는 모두 이 순간을 위한 웅장한 빌드업이었다.',
        delta: { mental: -8, satisfaction: +18, completion: +18, hours: -2, finalFiles: 3 },
        posterMutation: { resetToInitial: true, fileSuffix: '최종_결국1안복구' },
      },
      {
        label: 'B. 지금까지의 수정 내역 히스토리 20여 개를 파노라마로 펼쳐 보여준다.',
        tag: '수정 연대기 공개',
        clientReply: '쿨럭... 저희가 이렇게 많이 바꿨었나요?! 중간에 황금색 버전은 지금 봐도 민망하네요;; 미안해서 보너스 챙겨드릴게요!',
        designerThought: '수정 변천사 병풍 앞에 클라이언트도 숙연해졌다.',
        delta: { mental: +8, satisfaction: +6, completion: +8, hours: -3, rebellion: 1, finalFiles: 2 },
      },
      {
        label: 'C. 바탕화면의 퇴사신청서.txt를 더블클릭하여 실행한다.',
        tag: '즉시 퇴사 실행',
        clientReply: '어? 디자이너님 갑자기 메신저 프로필이 ‘찾지 마세요’로 바뀌셨는데... 농담이시죠?!',
        designerThought: '안녕히 계세요 여러분! 저는 이 세상의 모든 레이어와 굴레를 벗어던지고 행복을 찾아 떠납니다!',
        delta: { mental: +30, satisfaction: -40, completion: 0, hours: 0, triggerResign: true },
      },
    ],
  },
  {
    id: 'pool_friday_550_meeting',
    dayHint: 5,
    senderName: '박지현 팀장',
    senderTitle: '디자인팀 팀장',
    senderRole: SenderRole.TEAM_LEAD,
    timeLabel: '오후 05:45',
    message: '미안하다... 금요일 퇴근 15분 전인데 클라이언트 임원진이 최종 인쇄 넘기기 전에 화상 미팅 한 번만 하자고 방 팠어. 들어올 수 있지?',
    subContext: '금요일 오후 5시 50분 미팅 = 주말 증발 경보',
    choices: [
      {
        label: 'A. 미팅에 참석해 화면 공유로 실시간 1px 수정을 방어하며 끝낸다.',
        tag: '실시간 라이브 수정',
        clientReply: '화면 보면서 바로바로 맞추니까 속이 다 시원하네요! 즐거운 주말 보내세요~',
        designerThought: '내 금요일 저녁 약속은 날아갔지만 주말 연락만큼은 원천 봉쇄했다.',
        delta: { mental: -14, satisfaction: +16, completion: +10, hours: -4, caffeine: 1, finalFiles: 3 },
      },
      {
        label: 'B. “딱 15분만 참석 가능하며 추가 수정은 월요일에 반영됩니다”라고 못 박는다.',
        tag: '칼퇴 수호자',
        clientReply: '아 시간 제한이 있으시군요! 그럼 핵심 오탈자만 딱 확인하고 10분 만에 끝내시죠!',
        designerThought: '데드라인을 걸어두니 1시간 걸릴 회의가 정말 10분 만에 끝났다!',
        delta: { mental: +4, satisfaction: +4, completion: +8, hours: -1, rebellion: 1 },
      },
      {
        label: 'C. 회의록 요약 봇과 자동 응답 아바타만 켜두고 마이크 고장 난 척한다.',
        tag: '고장 난 마이크',
        clientReply: '디자이너님 목소리가 로봇처럼 끊기네요?! 채팅으로 “네 알겠습니다”만 치시네ㅋㅋ',
        designerThought: '자동 매크로가 내 대신 고개를 끄덕이는 동안 짐을 다 쌌다.',
        delta: { mental: +7, satisfaction: -4, completion: -5, hours: -1, aiReliance: 1 },
      },
    ],
  },
  {
    id: 'pool_typo_after_print',
    dayHint: 5,
    senderName: '이준호 대리',
    senderTitle: '마케팅팀 담당자',
    senderRole: SenderRole.MARKETER,
    timeLabel: '오후 02:20',
    message: '디자이너님 큰일 났어요!! 저희가 드렸던 원고에 행사 날짜가 11월 31일로 적혀 있었네요?! 11월은 30일까지밖에 없는데 어떡하죠?!',
    subContext: '오탈자 책임 소재 공방전 + 인쇄 데이터 마감 직전',
    choices: [
      {
        label: 'A. 빛의 속도로 인쇄소에 전화해 윤전기를 멈추고 수정 파일을 재입고한다.',
        tag: '빛의 수습반',
        clientReply: '와 진짜 생명의 은인이십니다!! 하마터면 존재하지 않는 날짜에 행사 열 뻔했어요ㅠㅠ',
        designerThought: '원고는 저쪽이 줬는데 심폐소생술은 왜 늘 내 몫인가.',
        delta: { mental: -12, satisfaction: +17, completion: +12, hours: -3, finalFiles: 3 },
        posterMutation: { fileSuffix: '날짜긴급수정_인쇄직전' },
      },
      {
        label: 'B. 원고 전달 메일 캡처를 첨부해 재인쇄 비용 귀책사유를 명확히 문서화한다.',
        tag: '철벽 증거 확보',
        clientReply: '네네 저희 불찰 맞습니다ㅠㅠ 수정본만 바로 넘겨주시면 비용 처리는 저희 팀에서 할게요!',
        designerThought: '메일 기록을 남겨두길 천만다행이다. 증거 없는 친절은 독박이 된다.',
        delta: { mental: -3, satisfaction: +5, completion: +11, hours: -3, rebellion: 1, finalFiles: 2 },
      },
      {
        label: 'C. “11월 31일이라는 환상의 시간을 경험하세요”라는 세계관 카피를 덧붙인다.',
        tag: '기적의 세계관',
        clientReply: '네?! 아니 무슨 해리포터 9와 4분의 3 승강장도 아니고ㅋㅋㅋ 빨리 30일로 고쳐주세요!!',
        designerThought: '잠깐이나마 사무실에 웃음꽃이 피었으니 그걸로 됐다.',
        delta: { mental: +6, satisfaction: -8, completion: -6, hours: -2, finalFiles: 1 },
      },
    ],
  },
  {
    id: 'pool_kerning_truck',
    dayHint: 5,
    senderName: '최엄격 자문교수',
    senderTitle: '디자인 자문위원 · 미대 교수',
    senderRole: SenderRole.PROFESSOR,
    timeLabel: '오후 03:40',
    message: '최종 점검하러 들렀네. 다른 건 몰라도 메인 타이틀 자간 사이로 5톤 트럭이 지나가겠어! 영문 커닝(Kerning) 수동으로 다시 잡았나?',
    subContext: '일반인은 0.01%도 못 느끼지만 디자이너 눈에만 보이는 0.5px 자간의 세계',
    choices: [
      {
        label: 'A. 400% 확대해서 글자 한 쌍씩 광학 커닝을 소수점 단위로 조율한다.',
        tag: '커닝 장인',
        clientReply: '음! 이제야 조형적 밀도가 딱 맞아떨어지는군. 내 눈은 못 속이지.',
        designerThought: '클라이언트는 바뀐 줄도 모르지만 내 마음속 평화가 찾아왔다.',
        delta: { mental: -8, satisfaction: +4, completion: +16, hours: -3, finalFiles: 1 },
      },
      {
        label: 'B. 인쇄 번짐(Dot Gain)을 고려해 의도적으로 넉넉히 띄웠다고 설명한다.',
        tag: '인쇄공학 방어',
        clientReply: '오호, 용지 잉크 번짐까지 계산했다고? 실무 감각이 아주 훌륭하군!',
        designerThought: '학부 시절 인쇄학 개론 A+ 받은 보람이 오늘 폭발했다.',
        delta: { mental: -2, satisfaction: +9, completion: +12, hours: -2 },
      },
      {
        label: 'C. 자동 광학 자간 스크립트만 딸깍 누르고 다 고쳤다고 보고한다.',
        tag: '광학 자동화',
        clientReply: '그래, 아까보다 훨씬 낫구먼! 역시 수동으로 만져야 맛이 살지.',
        designerThought: '교수님 죄송합니다, 사실 알고리즘이 0.2초 만에 맞췄습니다.',
        delta: { mental: +5, satisfaction: +7, completion: +5, hours: -1, aiReliance: 1, finalFiles: 1 },
      },
    ],
  },
  {
    id: 'pool_monitor_dark_print',
    dayHint: 5,
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 04:20',
    message: '디자이너님! 방금 사무실 복합기로 테스트 출력해 봤는데 제 아이폰 화면으로 볼 때보다 왜 이렇게 어둡고 칙칙하죠? 더 쨍하게 빛나게 해주세요!',
    subContext: '백라이트 발광 디스플레이(모니터) vs 반사광(종이)의 영원한 숙명',
    choices: [
      {
        label: 'A. 모니터는 빛을 쏘는 장치이고 종이는 빛을 반사한다는 원리를 시연하며 설명한다.',
        tag: '광학 강연',
        clientReply: '아하!! 종이 뒤에서 손전등을 안 비추니까 당연히 덜 빛나는 거군요! 이해 쏙 됐어요!',
        designerThought: '이 설명만 올해 스물네 번째 하는 중이다. 녹음기를 하나 사야겠다.',
        delta: { mental: -7, satisfaction: +10, completion: +10, hours: -2, rebellion: 1 },
      },
      {
        label: 'B. 인쇄용 파일 명도와 채도를 전체적으로 +15% 끌어올려 보정본을 만든다.',
        tag: '인쇄 밝기 부스트',
        clientReply: '오 다시 뽑아보니까 확실히 화사해졌어요! 감각 좋으시다~',
        designerThought: '사무실 저가 토너 프린터 기준으로 맞추다간 본 인쇄 때 하얗게 날아갈 텐데...',
        delta: { mental: -10, satisfaction: +13, completion: -6, hours: -3, finalFiles: 2 },
        posterMutation: { colorScheme: 'neon', fileSuffix: '밝기업_출력용' },
      },
      {
        label: 'C. 고급 유광 코팅 용지로 인쇄 감리를 직접 나가겠다고 제안한다.',
        tag: '현장 감리',
        clientReply: '직접 충무로 인쇄소까지 가주신다고요?! 믿음직스러워서 마음이 놓이네요!',
        designerThought: '몸은 고되지만 내 작업물이 칙칙하게 나오는 건 내가 못 참는다.',
        delta: { mental: -12, satisfaction: +15, completion: +15, hours: -5, caffeine: 1 },
      },
    ],
  },

  // ================= GENERAL EXTRA EVENTS (FOR HIGH REPLAYABILITY: TOTAL 34 EVENTS) =================
  {
    id: 'extra_5_drafts_lightly',
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오전 10:50',
    message: '저희가 아직 방향을 못 정해서요~ 일단 서로 완전히 다른 스타일로 시안 5개만 ‘가볍게’ 먼저 보고 고를게요!',
    subContext: '디자이너에게 ‘가볍게 시안 5개’란 존재하지 않습니다',
    choices: [
      {
        label: 'A. 밤새도록 정말 5개의 서로 다른 컨셉 시안을 깎아 간다.',
        tag: '5종 풀코스',
        clientReply: '우와 백화점 쇼윈도 고르는 기분이네요! 그럼 1번 배경에 3번 폰트에 5번 로고를 섞어주세요!',
        designerThought: '프랑켄슈타인 키메라 시안이 탄생하는 순간을 목격했다.',
        delta: { mental: -20, satisfaction: +16, completion: -6, hours: -7, caffeine: 2, finalFiles: 5 },
        posterMutation: { gradientLevelDelta: 1, fontMood: 'emotional', fileSuffix: '1안3안5안합체' },
      },
      {
        label: 'B. 무드보드 단계에서 먼저 2개 방향을 좁힌 뒤 본 시안에 들어가자고 제안한다.',
        tag: '프로세스 정립',
        clientReply: '오 무드보드요? 미리 느낌부터 고르니까 서로 시간 낭비 안 하고 좋네요!',
        designerThought: '체계적인 프로세스가 디자이너의 수명을 연장한다.',
        delta: { mental: -5, satisfaction: +9, completion: +13, hours: -3, rebellion: 1 },
      },
      {
        label: 'C. 자동 배색 변주 기능으로 색만 바꾼 쌍둥이 시안 5개를 생성한다.',
        tag: '파워레인저 5색',
        clientReply: '빨주노초파 다섯 개네요ㅋㅋ 비교하기 쉬워서 파란색으로 바로 결정했습니다!',
        designerThought: '실질 작업 시간 12분으로 5시안 방어에 성공했다!',
        delta: { mental: +6, satisfaction: +8, completion: +2, hours: -1, aiReliance: 1, finalFiles: 5 },
      },
    ],
  },
  {
    id: 'extra_competitor_budget',
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 01:30',
    message: '방금 대기업 A사 글로벌 행사 포스터 봤는데 3D 홀로그램 그래픽이 장난 아니더라고요! 예산은 저희가 1/10이지만 퀄리티는 그 이상으로 부탁해요!',
    subContext: '아반떼 예산으로 페라리 승차감을 요구하는 상황',
    choices: [
      {
        label: 'A. 타이포그래피와 대담한 그래픽 대비로 저예산 고효율 임팩트를 뽑아낸다.',
        tag: '아이디어 승부',
        clientReply: '오 3D 없는데도 포스가 대기업 못지않네요!! 역시 아이디어의 힘!',
        designerThought: '돈이 없으면 디자이너의 뇌세포를 갈아서 밀도를 채우는 수밖에.',
        delta: { mental: -12, satisfaction: +14, completion: +15, hours: -5 },
      },
      {
        label: 'B. A사 프로젝트 추정 제작비 견적표를 공유하며 현재 스코프를 현실화한다.',
        tag: '예산 팩트체크',
        clientReply: '헉 저 포스터 한 장에 수천만 원이 들어갔다고요?! 조용히 현재 시안 다듬겠습니다ㅎㅎ',
        designerThought: '자본주의에는 자본주의 숫자로 대답하는 것이 가장 평화롭다.',
        delta: { mental: +3, satisfaction: -4, completion: +7, hours: -2, rebellion: 1 },
      },
      {
        label: 'C. 무료 3D 추상 에셋과 그라디언트 메쉬를 겹쳐 홀로그램 느낌만 흉내 낸다.',
        tag: '가성비 착시효과',
        clientReply: '우와 반짝반짝 미래지향적이에요! 가성비 최고!!',
        designerThought: '무료 소스 제작자분들께 동서남북으로 큰절을 올립니다.',
        delta: { mental: -4, satisfaction: +12, completion: -4, hours: -2, aiReliance: 1, finalFiles: 2 },
        posterMutation: { gradientLevelDelta: 2, fileSuffix: '가성비홀로그램' },
      },
    ],
  },
  {
    id: 'extra_english_vibe',
    senderName: '이준호 대리',
    senderTitle: '마케팅팀 담당자',
    senderRole: SenderRole.MARKETER,
    timeLabel: '오후 03:50',
    message: '한글 카피 오타는 없는데... 읽었을 때 어감이 덜 글로벌해요! 다 영어로 바꾸되 영어 모르는 분들도 직관적으로 무슨 뜻인지 바로 알게 해주세요!',
    subContext: '세종대왕님도 당황하실 ‘한국어 같은 직관적 순수 영어’ 요청',
    choices: [
      {
        label: 'A. 굵직한 영문 헤드라인과 정교한 국문 캡션 이중 위계로 디자인한다.',
        tag: '국영문 혼용 정석',
        clientReply: '오 영어로 멋도 챙기고 한글로 뜻도 다 들어오네요! 완벽해요!',
        designerThought: '영문과 국문 베이스라인 맞추느라 눈알이 빠질 뻔했지만 결과는 만족스럽다.',
        delta: { mental: -10, satisfaction: +13, completion: +14, hours: -4 },
      },
      {
        label: 'B. 중학교 1학년 필수 영단어(NEW, BIG, GOOD, NOW)로만 카피를 도배한다.',
        tag: '초등 영단어 전략',
        clientReply: '직관적이긴 한데 뭔가 동네 영어학원 모집 포스터 같아졌어요ㅋㅋ',
        designerThought: '전 국민 직관성 100%를 달성했으나 간지는 0%가 되었다.',
        delta: { mental: +5, satisfaction: -5, completion: -9, hours: -2, finalFiles: 1 },
        posterMutation: { textScaleDelta: 0.25, fontMood: 'comic', fileSuffix: 'BIG_GOOD_버전' },
      },
      {
        label: 'C. 카피라이팅은 기획팀 소관이라며 확정된 문구만 반영하겠다고 회신한다.',
        tag: '업무 분장 수호',
        clientReply: '앗 그렇죠... 저희 팀에서 문구 다시 정리해서 내일 오전까지 드릴게요!',
        designerThought: '디자이너가 카피라이터, 번역가, 교정교열까지 다 할 순 없다.',
        delta: { mental: +4, satisfaction: -4, completion: +6, hours: -1, rebellion: 1 },
      },
    ],
  },
  {
    id: 'extra_trust_your_sense',
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오전 09:20',
    message: '이번 파트는 제가 일절 터치 안 할게요! 전문가이신 디자이너님 감각 100% 믿고 알아서 예쁘게 맡길게요~ (30분 뒤 수정사항 18줄 도착)',
    subContext: '업계 최대 거짓말: “알아서 예쁘게 해주세요”',
    choices: [
      {
        label: 'A. 18줄의 수정사항을 엑셀 표로 정리해 하나씩 전부 체크하며 반영한다.',
        tag: '성실한 반영',
        clientReply: '제가 말한 18가지를 하나도 안 빼먹으셨네요! 역시 디자이너님 감각(?) 믿길 잘했어요!',
        designerThought: '내 감각이 아니라 대표님 아바타 조종 실력이 빛난 작업이었다.',
        delta: { mental: -15, satisfaction: +15, completion: -7, hours: -5, finalFiles: 3 },
        posterMutation: { addClutter: ['red_pen'], fileSuffix: '18줄반영완료' },
      },
      {
        label: 'B. 18줄 중 디자인 완성도를 해치는 12줄을 논리적으로 쳐내고 핵심 6개만 반영한다.',
        tag: '선별적 디렉팅',
        clientReply: '설명 듣고 보니 다 넣었으면 산으로 갈 뻔했네요! 정리해 주셔서 감사합니다.',
        designerThought: '클라이언트의 요청을 필터링하는 것까지가 진짜 디자이너의 일이다.',
        delta: { mental: -9, satisfaction: +10, completion: +14, hours: -4, rebellion: 1 },
      },
      {
        label: 'C. “맡겨주신다기에 제 아방가르드 예술혼을 불태웠습니다”라며 실험작을 투척한다.',
        tag: '예술혼 폭주',
        clientReply: '헉 너무 예술적이라 제가 이해하기엔 아직 이른가 봐요;; 적당히 대중적으로 가시죠!',
        designerThought: '기선 제압 성공! 이제 수정 요청이 절반으로 줄어들었다.',
        delta: { mental: +7, satisfaction: -7, completion: +9, hours: -3, rebellion: 1, finalFiles: 1 },
        posterMutation: { colorScheme: 'monochrome', toggleSlant: true, fileSuffix: '아방가르드실험' },
      },
    ],
  },
  {
    id: 'extra_team_lead_impact',
    senderName: '박지현 팀장',
    senderTitle: '디자인팀 팀장',
    senderRole: SenderRole.TEAM_LEAD,
    timeLabel: '오후 02:45',
    message: '시안 깔끔하고 정돈 잘 됐어. 근데... 뭔가 ‘한 방’이 없네? 보자마자 심장이 쿵 내려앉는 임팩트 있잖아. 조금만 더 엣지 있게 만져볼까?',
    subContext: '내부 컨펌 관문: 팀장님의 ‘한 방’과 ‘엣지’ 찾기',
    choices: [
      {
        label: 'A. 과감한 타이포 스케일 대비와 코발트-네온 그린 보색 악센트를 터뜨린다.',
        tag: '조형적 한 방',
        clientReply: '바로 이거야!! 썸네일 작게 봐도 시선이 확 꽂히네. 이대로 클라이언트한테 쏘자!',
        designerThought: '고민 끝에 찾은 비례 대비가 정확히 먹혀들어 쾌감이 짜릿하다.',
        delta: { mental: -10, satisfaction: +11, completion: +16, hours: -4, finalFiles: 2 },
        posterMutation: { textScaleDelta: 0.15, colorScheme: 'cobalt', fileSuffix: '임팩트강화' },
      },
      {
        label: 'B. 느낌표 세 개와 빨간색 ‘주목!’ 폭발 도장을 큼지막하게 박아 넣는다.',
        tag: '물리적 임팩트',
        clientReply: '야... 내가 말한 임팩트가 홈쇼핑 마감 임박 도장은 아니잖아ㅋㅋㅋ',
        designerThought: '팀장님이 헛웃음을 터뜨리며 그냥 원래 시안으로 가자고 하셨다. 작전 성공?',
        delta: { mental: +8, satisfaction: -3, completion: -8, hours: -1, finalFiles: 1 },
        posterMutation: { addClutter: ['urgent_stamp'], fileSuffix: '물리적임팩트' },
      },
      {
        label: 'C. 팀장님이 예전에 작업했던 포트폴리오 스타일을 은근슬쩍 오마주한다.',
        tag: '처세술 만렙',
        clientReply: '어라? 이 그리드 배분... 엄청 세련됐는데? 자네 보는 눈이 훌륭하구먼!',
        designerThought: '사회생활 100단 스킬로 내부 컨펌을 3분 만에 프리패스했다.',
        delta: { mental: -4, satisfaction: +12, completion: +8, hours: -2 },
      },
    ],
  },
  {
    id: 'extra_aspect_ratio_hell',
    senderName: '이준호 대리',
    senderTitle: '마케팅팀 담당자',
    senderRole: SenderRole.MARKETER,
    timeLabel: '오후 04:30',
    message: '디자이너님! 세로형 포스터 확정된 김에 인스타 정방형(1:1), 유튜브 썸네일(16:9), 웹 배너(970x90px) 베리에이션도 금방 뽑아주실 수 있죠?',
    subContext: '세로 포스터를 가로 띠배너로 욱여넣어야 하는 공간 왜곡 미션',
    choices: [
      {
        label: 'A. 모든 판형마다 그리드를 새로 짜서 완성도 높은 베리에이션 세트를 제작한다.',
        tag: '성실한 베리에이션',
        clientReply: '와 90px 띠배너까지 가독성이 미쳤어요!! 마케팅팀 전원 기립박수 중입니다!',
        designerThought: '단순 리사이징이라고 부르지 마라... 이건 4개의 새 디자인이다.',
        delta: { mental: -16, satisfaction: +16, completion: +13, hours: -6, caffeine: 1, finalFiles: 4 },
      },
      {
        label: 'B. 계약 범위는 포스터 원본 1종이며 배너 세트는 별도 발주 건임을 공지한다.',
        tag: '스코프 가드',
        clientReply: '아 맞다 계약서에 베리에이션은 별도였죠! 정식 추가 발주 품의 올릴게요!',
        designerThought: '계약서를 한 번 더 읽는 습관이 공짜 야근 6시간을 막아냈다.',
        delta: { mental: +5, satisfaction: -3, completion: +6, hours: -1, rebellion: 1 },
      },
      {
        label: 'C. 자동 리사이즈 확장 스크립트로 배경만 좌우로 쭉 늘려서 납품한다.',
        tag: '자동 늘리기',
        clientReply: '양옆 배경이 살짝 고무줄처럼 늘어난 것 같지만 빠르니까 대만족입니다!',
        designerThought: '내용 인식 채우기야 오늘도 내 저녁을 지켜줘서 고맙다.',
        delta: { mental: +4, satisfaction: +9, completion: -7, hours: -1, aiReliance: 1, finalFiles: 4 },
      },
    ],
  },
  {
    id: 'extra_urgent_typo_fix_chain',
    senderName: '김갑수 대표',
    senderTitle: '클라이언트 · (주)네오비전',
    senderRole: SenderRole.CLIENT,
    timeLabel: '오후 05:15',
    message: '디자이너님 부제목 끝에 마침표(.) 빼주세요! -> (5분 뒤) 아 다시 보니까 있는 게 낫네요 넣어주세요! -> (3분 뒤) 느낌표(!)로 갈까요?',
    subContext: '실시간 메신저 문장부호 탁구 랠리 시작',
    choices: [
      {
        label: 'A. 마침표 버전, 없는 버전, 느낌표 버전을 한 번에 구워서 전부 보내준다.',
        tag: '선제적 3종 세트',
        clientReply: '오 세 개 다 주시니까 바로 비교되네요! 물음표(?) 버전도 하나만 더 볼 수 있을까요?',
        designerThought: '호의가 계속되면 특수문자 전체 표를 만들게 된다...',
        delta: { mental: -13, satisfaction: +13, completion: +2, hours: -3, finalFiles: 4 },
        posterMutation: { fileSuffix: '느낌표버전_최최종' },
      },
      {
        label: 'B. “수정사항을 오후 6시까지 모두 취합해 한 번에 전달 부탁드립니다”라고 공지한다.',
        tag: '취합 요청',
        clientReply: '앗 제가 너무 찔끔찔끔 드렸죠ㅋㅋ 내부 정리 딱 끝내서 한 번에 드릴게요!',
        designerThought: '실시간 핑퐁을 끊어내는 것만으로도 멘탈 소모가 절반으로 줄어든다.',
        delta: { mental: +4, satisfaction: +4, completion: +8, hours: -2, rebellion: 1 },
      },
      {
        label: 'C. 타이포 조형상 문장부호 없이 끝내는 것이 가장 세련됐다며 마침표 제거로 종결짓는다.',
        tag: '디렉터의 결단',
        clientReply: '오 제목에는 원래 마침표 안 찍는 거군요! 전문가 말씀 따르겠습니다!',
        designerThought: '단호한 한마디로 마침표 전쟁에 종전을 선언했다.',
        delta: { mental: -2, satisfaction: +9, completion: +11, hours: -1 },
      },
    ],
  },
];

export const SPECIAL_POPUPS: SpecialPopupEvent[] = [
  {
    id: 'popup_247am_msg',
    windowTitle: 'CLIENT_CHAT.exe — 심야 알림',
    alertType: 'message',
    headline: '클라이언트가 새벽 2시 47분에 메시지를 보냈습니다.',
    description: '김갑수 대표: “디자이너님 혹시 안 주무시나요?ㅎㅎ 샤워하다가 갑자기 대박 아이디어가 떠올라서요!”',
    choices: [
      {
        label: '확인한다',
        outcomeText: '읽음 표시 ‘1’이 사라지자마자 음성메시지 4개가 연달아 도착했습니다. 멘탈은 갈렸지만 대표님은 감동했습니다.',
        delta: { mental: -14, satisfaction: +12, completion: 0, hours: -2, caffeine: 1 },
      },
      {
        label: '읽지 않은 척한다',
        outcomeText: '스마트폰을 뒤집어 놓고 숙면을 취했습니다. 아침 9시에 확인해도 지구는 멸망하지 않았습니다.',
        delta: { mental: +10, satisfaction: -6, completion: 0, hours: 0, rebellion: 1 },
      },
    ],
  },
  {
    id: 'popup_sudden_meeting',
    windowTitle: 'OFFICE_ALERT.exe — 긴급 호출',
    alertType: 'warning',
    headline: '팀장님이 갑자기 회의를 소집했습니다.',
    description: '박지현 팀장: “다들 하던 거 멈추고 제3회의실로 모여봐. 딱 5분만 브레인스토밍하자!” (예상 소요 시간: 90분)',
    choices: [
      {
        label: '참석한다',
        outcomeText: '역시나 1시간 반 동안 아무 결론 없는 아이디어 회의가 이어졌지만 팀워크 점수는 올랐습니다.',
        delta: { mental: -10, satisfaction: +6, completion: +5, hours: -4 },
      },
      {
        label: '화장실에 숨는다',
        outcomeText: '급체 핑계를 대고 20분간 대피해 마감 작업 시간을 사수했습니다! 다리가 조금 저립니다.',
        delta: { mental: +6, satisfaction: -4, completion: +4, hours: +2, rebellion: 1 },
      },
    ],
  },
  {
    id: 'popup_wrong_chat_room',
    windowTitle: 'DANGER_WARNING.exe — 대형 사고 위기',
    alertType: 'error',
    headline: '클라이언트 단톡방에 뒷담화를 잘못 보낼 뻔했습니다!',
    description: '입력창에 적힌 문구: “아 진짜 로고 또 키우래 미친 거 아님ㅋㅋㅋ” — 엔터키에서 손가락이 1mm 떨어져 있습니다!',
    choices: [
      {
        label: '빛의 속도로 백스페이스 연타',
        outcomeText: '0.03초 차이로 참사를 막아냈습니다! 식은땀이 등줄기를 타고 흘러내려 잠이 확 깼습니다.',
        delta: { mental: -6, satisfaction: 0, completion: +4, hours: 0 },
      },
      {
        label: '“로고 키우니까 훨씬 미친 존재감이네요!”로 수습 전송',
        outcomeText: '위기를 극찬으로 둔갑시켰습니다! 김갑수 대표님이 하트 이모티콘을 눌렀습니다.',
        delta: { mental: -8, satisfaction: +11, completion: -3, hours: 0 },
      },
    ],
  },
  {
    id: 'popup_font_missing',
    windowTitle: 'PixelCanvas 2003 — 서체 누락 오류',
    alertType: 'error',
    headline: '시스템 경고: 문서의 서체 6종을 찾을 수 없습니다.',
    description: '클라우드 폰트 동기화가 풀리면서 포스터의 모든 글자가 강제로 기본 명조체로 치환되려 합니다!',
    choices: [
      {
        label: '폰트 캐시를 초기화하고 재부팅한다',
        outcomeText: '15분을 날렸지만 서체가 무사히 돌아왔습니다. 타이포그래피 완성도를 지켰습니다.',
        delta: { mental: -5, satisfaction: 0, completion: +6, hours: -2 },
      },
      {
        label: '전체 텍스트를 윤곽선(Outline) 깨기로 박제한다',
        outcomeText: '글자는 지켰지만 이제 오타 수정이 불가능해졌습니다! 파일 사본이 2개 늘어났습니다.',
        delta: { mental: -4, satisfaction: +2, completion: -2, hours: 0, finalFiles: 2 },
      },
    ],
  },
  {
    id: 'popup_caffeine_drop',
    windowTitle: 'MENTAL_STATUS.exe — 저혈당/카페인 경보',
    alertType: 'warning',
    headline: '모니터 속 안내선이 구불구불 춤추기 시작합니다.',
    description: '당 수치가 바닥을 치며 마우스 클릭 정확도가 급감하고 있습니다.',
    choices: [
      {
        label: '초코바 + 헤이즐넛 아아 긴급 수혈',
        outcomeText: '혈관에 당분과 카페인이 돌며 작업 속도가 급상승했습니다!',
        delta: { mental: +8, satisfaction: 0, completion: +5, hours: +1, caffeine: 1 },
      },
      {
        label: '비상계단에서 15분간 멍때리기',
        outcomeText: '하늘을 한 번 올려다보니 멘탈이 한결 차분해졌습니다. 마감 시간은 조금 흘렀습니다.',
        delta: { mental: +12, satisfaction: 0, completion: 0, hours: -2 },
      },
    ],
  },
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a 15-event non-repeating playthrough deck (5 days x 3 events/day).
 * Each day starts or includes its iconic signature event + 2 varied events drawn without duplicates,
 * guaranteeing fresh combinations on every replay!
 */
export function buildRunDeck(): string[] {
  const used = new Set<string>();
  const deck: string[] = [];

  for (let day = 1; day <= 5; day++) {
    const dayEvents: GameEvent[] = [];

    // 1. Always include that day's iconic signature event if available
    const sig = ALL_EVENTS.find((e) => e.dayHint === day && e.isSignature && !used.has(e.id));
    if (sig) {
      dayEvents.push(sig);
      used.add(sig.id);
    }

    // 2. Candidate pool: mix day-hinted events and general events so replays vary widely
    const hintedCandidates = shuffleArray(
      ALL_EVENTS.filter((e) => !used.has(e.id) && (e.dayHint === day || !e.dayHint))
    );
    const fallbackCandidates = shuffleArray(ALL_EVENTS.filter((e) => !used.has(e.id)));

    const combined = [...hintedCandidates, ...fallbackCandidates];
    for (const candidate of combined) {
      if (dayEvents.length >= 3) break;
      if (!used.has(candidate.id)) {
        dayEvents.push(candidate);
        used.add(candidate.id);
      }
    }

    // On Day 5, place the iconic 'day5_first_draft_best' event as the dramatic 3rd (final) event of Day 5!
    if (day === 5) {
      const nonSig = dayEvents.filter((e) => e.id !== 'day5_first_draft_best');
      const finalSig = dayEvents.find((e) => e.id === 'day5_first_draft_best');
      const orderedDay5 = finalSig ? [...nonSig, finalSig] : dayEvents;
      deck.push(...orderedDay5.map((e) => e.id));
    } else {
      // Shuffle order within Days 1..4 except Day 1 starts with first day signature
      if (day === 1) {
        deck.push(...dayEvents.map((e) => e.id));
      } else {
        deck.push(...shuffleArray(dayEvents).map((e) => e.id));
      }
    }
  }

  return deck;
}
