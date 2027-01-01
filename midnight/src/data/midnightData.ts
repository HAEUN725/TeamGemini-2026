import rainWindow from '../assets/images/cd_cover_rain_window_1795702170921.jpg';
import hanRiver from '../assets/images/cd_cover_han_river_1795702172451.jpg';
import zeroGravity from '../assets/images/cd_cover_zero_gravity_1795702172986.jpg';
import emptyRunway from '../assets/images/cd_cover_empty_runway_1795702174848.jpg';

export type MoodAxis = 'warmth' | 'depth' | 'dream' | 'groove';

export interface QuestionOption {
  id: string;
  label: string;
  sublabel: string;
  weights: Record<MoodAxis, number>;
  promptCue: string;
}

export interface QuizQuestion {
  id: string;
  indexLabel: string;
  prompt: string;
  caption: string;
  options: QuestionOption[];
}

export type SynthCharacter = 'rhodes' | 'pad' | 'piano' | 'rnb';

export interface SynthProfile {
  bpm: number;
  character: SynthCharacter;
  chords: number[][]; // 4 chords in Hz
  bassRoots: number[]; // 4 bass notes in Hz
  hasRain: boolean;
  hasBeat: boolean;
  filterCutoff: number;
}

export interface TrackPrescription {
  id: string;
  number: string; // e.g. "01"
  frequency: string; // e.g. "98.4 MHz"
  title: string;
  subtitle: string;
  weatherTags: [string, string];
  bpm: number;
  moodSpec: string; // e.g. "78 BPM · Rainy Lo-fi · Warm Rhodes"
  comment: string;
  ritual: string;
  coverImage: string;
  accentHex: string;
  secondaryHex: string;
  baseLyriaPrompt: string;
  synth: SynthProfile;
  targetAxes: Record<MoodAxis, number>;
  preferredSoundIdx: number; // maps to Q4 (0..3)
  preferredDensityIdx: number; // maps to Q6 (0..3)
}

export const COVER_ART = { rainWindow, hanRiver, zeroGravity, emptyRunway } as const;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    indexLabel: '01 / 06',
    prompt: '지금 불 꺼진 방 안에서 가장 먼저 시선이 닿는 곳은?',
    caption: '어둠 속에서 가장 오래 머무는 빛의 결을 고르세요.',
    options: [
      {
        id: 'q1_streetlamp',
        label: '창밖 가로등 불빛',
        sublabel: '커튼 틈으로 번지는 희미한 잔광',
        weights: { warmth: 3, depth: 2, dream: 1, groove: 1 },
        promptCue: 'distant sodium streetlamp glow through a rainy window at 2 AM',
      },
      {
        id: 'q1_phone',
        label: '핸드폰 액정 빛',
        sublabel: '내려놓지 못한 푸른 잔상과 알림',
        weights: { warmth: 1, depth: 2, dream: 2, groove: 3 },
        promptCue: 'cool nocturnal screen glow in a quiet dark bedroom',
      },
      {
        id: 'q1_ceiling',
        label: '천장 어딘가',
        sublabel: '초점 없이 떠다니는 고요한 여백',
        weights: { warmth: 1, depth: 2, dream: 4, groove: 1 },
        promptCue: 'weightless drifting thoughts staring at a dark ceiling',
      },
      {
        id: 'q1_blanket',
        label: '이불 속',
        sublabel: '외부 소음이 차단된 가장 안전한 온도',
        weights: { warmth: 4, depth: 1, dream: 2, groove: 1 },
        promptCue: 'intimate muffled warmth under a soft blanket at late night',
      },
    ],
  },
  {
    id: 'q2',
    indexLabel: '02 / 06',
    prompt: '오늘 하루 내 머릿속을 가장 많이 차지했던 온도는?',
    caption: '지금 이 순간 가장 가깝게 느껴지는 생각의 체온.',
    options: [
      {
        id: 'q2_americano',
        label: '차갑게 식은 아메리카노',
        sublabel: '얼음만 남은 채 조금은 무덤덤한 잔여감',
        weights: { warmth: 1, depth: 4, dream: 1, groove: 2 },
        promptCue: 'cool bittersweet stillness, late-night urban chill',
      },
      {
        id: 'q2_lukewarm',
        label: '미지근한 미련',
        sublabel: '정리하지 못한 채 남아 있는 낮의 잔향',
        weights: { warmth: 3, depth: 3, dream: 1, groove: 1 },
        promptCue: 'nostalgic bittersweet warmth, gentle longing',
      },
      {
        id: 'q2_overheated',
        label: '과열된 생각 회로',
        sublabel: '잠시 전원을 내려야 할 것 같은 피로감',
        weights: { warmth: 2, depth: 2, dream: 2, groove: 3 },
        promptCue: 'soothing decompression from mental overload, calming pulse',
      },
      {
        id: 'q2_zerog',
        label: '텅 빈 무중력 상태',
        sublabel: '아무 말도 필요 없는 고요한 공백',
        weights: { warmth: 1, depth: 1, dream: 4, groove: 1 },
        promptCue: 'airy zero-gravity floating stillness, wide ethereal space',
      },
    ],
  },
  {
    id: 'q3',
    indexLabel: '03 / 06',
    prompt: '지금 당장 이어폰을 꽂고 걷는다면 어디로 가고 싶어?',
    caption: '오늘 밤 당신의 발걸음이 향하는 심야의 배경.',
    options: [
      {
        id: 'q3_hanriver',
        label: '새벽 2시 한강 다리 위',
        sublabel: '강바람에 흩어지는 도시의 먼 불빛',
        weights: { warmth: 1, depth: 3, dream: 2, groove: 3 },
        promptCue: 'midnight breeze across a quiet city bridge over dark water',
      },
      {
        id: 'q3_convstore',
        label: '비 내리는 편의점 앞',
        sublabel: '형광등 불빛과 아스팔트에 떨어지는 빗방울',
        weights: { warmth: 3, depth: 2, dream: 1, groove: 2 },
        promptCue: 'soft rainfall outside a glowing late-night convenience store',
      },
      {
        id: 'q3_runway',
        label: '아무도 없는 새벽 공항 활주로',
        sublabel: '안개 너머로 끝없이 이어지는 유도등',
        weights: { warmth: 1, depth: 2, dream: 4, groove: 1 },
        promptCue: 'cinematic empty airport runway lights fading into midnight fog',
      },
      {
        id: 'q3_bed',
        label: '그냥 이불 속 깊숙이',
        sublabel: '한 걸음도 움직이지 않는 완전한 정지',
        weights: { warmth: 4, depth: 1, dream: 2, groove: 1 },
        promptCue: 'cozy sanctuary indoors, slow gentle lullaby cadence',
      },
    ],
  },
  {
    id: 'q4',
    indexLabel: '04 / 06',
    prompt: '요즘 내 플레이리스트에 가장 손이 많이 가는 사운드는?',
    caption: '귀가 가장 먼저 안도하는 악기의 질감.',
    options: [
      {
        id: 'q4_lofi',
        label: '빗소리 섞인 로파이 비트',
        sublabel: '포근한 로즈 피아노와 은은한 테이프 노이즈',
        weights: { warmth: 3, depth: 1, dream: 1, groove: 3 },
        promptCue: 'warm Rhodes electric piano, dusty lo-fi hip-hop groove, soft rain ambience',
      },
      {
        id: 'q4_dreampop',
        label: '몽환적인 드림팝·신스',
        sublabel: '안개처럼 번지는 리버브와 유리빛 신스 패드',
        weights: { warmth: 1, depth: 2, dream: 4, groove: 1 },
        promptCue: 'shimmering dream-pop chorus guitar, lush analog synth pads, spacious reverb',
      },
      {
        id: 'q4_piano',
        label: '잔잔한 어쿠스틱 피아노',
        sublabel: '여백이 살아 있는 펠트 피아노와 현악 잔향',
        weights: { warmth: 3, depth: 3, dream: 2, groove: 0 },
        promptCue: 'intimate close-miked felt acoustic piano with delicate warm cello sustain',
      },
      {
        id: 'q4_rnb',
        label: '묵직한 알앤비 베이스',
        sublabel: '느린 템포 위로 깊게 깔리는 벨벳 저음',
        weights: { warmth: 2, depth: 4, dream: 1, groove: 4 },
        promptCue: 'velvety deep R&B sub bass, laid-back rimshot groove, moody electric keys',
      },
    ],
  },
  {
    id: 'q5',
    indexLabel: '05 / 06',
    prompt: '잠들기 직전, 내 마음을 가장 건드리는 문장은?',
    caption: '오늘 밤의 플레이리스트 라이너 노트에 남길 한 줄.',
    options: [
      {
        id: 'q5_goodjob',
        label: '“오늘도 수고했어”',
        sublabel: '애쓴 하루를 조용히 덮어주는 다정한 인정',
        weights: { warmth: 4, depth: 1, dream: 1, groove: 1 },
        promptCue: 'tender reassuring emotional resolution, gentle warmth',
      },
      {
        id: 'q5_nothoughts',
        label: '“아무 생각 안 해도 돼”',
        sublabel: '모든 긴장을 0으로 돌려놓는 무장 해제',
        weights: { warmth: 2, depth: 1, dream: 4, groove: 1 },
        promptCue: 'hypnotic serene detachment, soft slow breathing texture',
      },
      {
        id: 'q5_tomorrow',
        label: '“내일은 좀 다를 거야”',
        sublabel: '담백하게 다음 장을 여는 희미한 희망',
        weights: { warmth: 2, depth: 2, dream: 3, groove: 2 },
        promptCue: 'quietly hopeful nocturnal shimmer, subtle sunrise horizon chords',
      },
      {
        id: 'q5_forever',
        label: '“지금 이 순간이 영원했으면”',
        sublabel: '깊은 밤의 고요함에 조금 더 머물고 싶은 마음',
        weights: { warmth: 1, depth: 4, dream: 2, groove: 2 },
        promptCue: 'deeply immersive timeless midnight atmosphere, rich minor ninth harmony',
      },
    ],
  },
  {
    id: 'q6',
    indexLabel: '06 / 06',
    prompt: '오늘 밤 처방받고 싶은 사운드의 농도는?',
    caption: '마지막 다이얼을 맞추면 오늘 밤의 트랙이 현상됩니다.',
    options: [
      {
        id: 'q6_cozy',
        label: '몽글몽글한 위로',
        sublabel: '부드럽게 마음을 감싸 안는 포근한 온도',
        weights: { warmth: 4, depth: 1, dream: 1, groove: 2 },
        promptCue: 'cozy enveloping lo-fi warmth, soft rounded transients',
      },
      {
        id: 'q6_deep',
        label: '딥하게 가라앉는 새벽 감성',
        sublabel: '감정의 결을 온전히 마주하는 짙은 밤의 무드',
        weights: { warmth: 1, depth: 4, dream: 1, groove: 3 },
        promptCue: 'deep nocturnal introspection, slow dark velvety bass and sparse chords',
      },
      {
        id: 'q6_ambient',
        label: '잡생각 날리는 몽환적 앰비언트',
        sublabel: '소음 대신 우주적인 고요함으로 채우는 여백',
        weights: { warmth: 1, depth: 1, dream: 4, groove: 1 },
        promptCue: 'floating ambient soundscape, celestial shimmering synth harmonics, minimal percussion',
      },
      {
        id: 'q6_ending',
        label: '잔잔한 영화 엔딩크레딧 무드',
        sublabel: '오늘 하루를 담백한 여운으로 마무리하는 선율',
        weights: { warmth: 3, depth: 3, dream: 2, groove: 0 },
        promptCue: 'cinematic indie film end-credits score, poignant felt piano and misty strings',
      },
    ],
  },
];

export const TRACK_PRESCRIPTIONS: TrackPrescription[] = [
  {
    id: 'track-01',
    number: '01',
    frequency: '98.4 MHz',
    title: '02:30 AM, 미지근한 공기 속으로 (feat. Rain)',
    subtitle: 'Rainy Window Lo-fi Session',
    weatherTags: ['#새벽빗소리_84%', '#미지근한_위로'],
    bpm: 78,
    moodSpec: '78 BPM · Rainy Lo-fi · Warm Rhodes',
    comment:
      '하루 종일 바짝 긴장해 있던 어깨를 천천히 내려놓을 시간이에요. 굳이 오늘을 완벽하게 정리하지 않아도, 창밖 빗소리가 남은 소음들을 알아서 덮어줄 거예요.',
    ritual: '따뜻한 물 한 모금 마시고, 창문 틈으로 들어오는 새벽 공기 10초만 느끼기',
    coverImage: COVER_ART.rainWindow,
    accentHex: '#A78BFA',
    secondaryHex: '#38BDF8',
    baseLyriaPrompt:
      '78 BPM Korean indie midnight chill lo-fi instrumental, warm Fender Rhodes electric piano playing lush jazz seventh chords, gentle muffled rain on a windowpane, subtle dusty tape saturation, soft brushed boom-bap kick and whisper-quiet snare',
    synth: {
      bpm: 78,
      character: 'rhodes',
      // Fmaj9 - Em7 - Dm9 - Cmaj9
      chords: [
        [174.61, 220.0, 261.63, 329.63, 392.0],
        [164.81, 196.0, 246.94, 293.66, 392.0],
        [146.83, 174.61, 220.0, 261.63, 329.63],
        [130.81, 164.81, 196.0, 246.94, 293.66],
      ],
      bassRoots: [87.31, 82.41, 73.42, 65.41],
      hasRain: true,
      hasBeat: true,
      filterCutoff: 1150,
    },
    targetAxes: { warmth: 16, depth: 9, dream: 8, groove: 10 },
    preferredSoundIdx: 0,
    preferredDensityIdx: 0,
  },
  {
    id: 'track-02',
    number: '02',
    frequency: '101.2 MHz',
    title: '불 꺼진 방의 무중력 유영 (Dreaming Ver.)',
    subtitle: 'Zero-Gravity Glass Ambient',
    weatherTags: ['#무중력_92%', '#생각전원_OFF'],
    bpm: 68,
    moodSpec: '68 BPM · Ethereal Ambient · Glass Synth',
    comment:
      '아무 생각도 떠오르지 않는 텅 빈 상태가 사실은 뇌가 보내는 가장 솔직한 휴식 신호예요. 무언가를 채우려 애쓰지 말고, 지금의 가벼운 부유감에 몸을 맡겨보세요.',
    ritual: '화면 밝기를 최저로 낮추고, 숨을 4초 들이마시고 6초 내쉬기 세 번 반복하기',
    coverImage: COVER_ART.zeroGravity,
    accentHex: '#A78BFA',
    secondaryHex: '#38BDF8',
    baseLyriaPrompt:
      '68 BPM ethereal nocturnal ambient electronic instrumental, translucent glass synth pads slowly swelling with shimmering high harmonics, deep velvety sub drone, zero-gravity weightless bedroom atmosphere, ultra-soft sparse bell plucks',
    synth: {
      bpm: 68,
      character: 'pad',
      // EbMaj9 - Cm9 - AbMaj9 - Bb6/9
      chords: [
        [155.56, 196.0, 233.08, 293.66, 349.23],
        [130.81, 155.56, 196.0, 233.08, 293.66],
        [207.65, 261.63, 311.13, 392.0, 466.16],
        [116.54, 146.83, 196.0, 261.63, 349.23],
      ],
      bassRoots: [77.78, 65.41, 103.83, 58.27],
      hasRain: false,
      hasBeat: false,
      filterCutoff: 1300,
    },
    targetAxes: { warmth: 8, depth: 8, dream: 20, groove: 5 },
    preferredSoundIdx: 1,
    preferredDensityIdx: 2,
  },
  {
    id: 'track-03',
    number: '03',
    frequency: '94.7 MHz',
    title: '편의점 불빛 아래서 식어버린 생각들',
    subtitle: '24H Neon & Asphalt Tape',
    weatherTags: ['#새벽안개_78%', '#과부하_해제중'],
    bpm: 84,
    moodSpec: '84 BPM · Midnight Lo-fi · Dusty Tape Keys',
    comment:
      '차갑게 식은 커피처럼 머릿속에 맴도는 생각들을 굳이 다시 데우지 않아도 괜찮아요. 오늘 해결되지 않은 고민은 내일의 나에게 잠시 미뤄두고, 지금은 비트에만 기대어 보세요.',
    ritual: '메모장에 지금 떠오르는 단어 세 개만 적고 휴대폰 뒤집어 두기',
    coverImage: COVER_ART.rainWindow,
    accentHex: '#38BDF8',
    secondaryHex: '#A78BFA',
    baseLyriaPrompt:
      '84 BPM nocturnal Seoul lo-fi chillhop instrumental, dusty electric piano with gentle wow-and-flutter vinyl warp, crisp understated rimshot percussion, warm round bassline, subtle midnight street rain ambience',
    synth: {
      bpm: 84,
      character: 'rhodes',
      // Am9 - Fmaj7 - Dm9 - E7alt-ish
      chords: [
        [220.0, 261.63, 329.63, 392.0, 493.88],
        [174.61, 220.0, 261.63, 329.63, 392.0],
        [146.83, 174.61, 220.0, 261.63, 329.63],
        [164.81, 207.65, 246.94, 293.66, 392.0],
      ],
      bassRoots: [110.0, 87.31, 73.42, 82.41],
      hasRain: true,
      hasBeat: true,
      filterCutoff: 1050,
    },
    targetAxes: { warmth: 11, depth: 13, dream: 8, groove: 13 },
    preferredSoundIdx: 0,
    preferredDensityIdx: 1,
  },
  {
    id: 'track-04',
    number: '04',
    frequency: '104.8 MHz',
    title: '새벽 3시, 알고리즘이 데려다준 우주',
    subtitle: 'Midnight Feed Dream-Pop',
    weatherTags: ['#드림팝_유영중', '#도파민_디톡스'],
    bpm: 92,
    moodSpec: '92 BPM · Dream Pop · Lush Chorus Guitar',
    comment:
      '핸드폰 액정 너머를 헤매던 시선이 이제는 조금 지쳐 보여요. 끝없는 피드 대신 은은하게 번지는 신스 파동 속으로 주파수를 옮겨, 당신만의 조용한 궤도를 찾아보세요.',
    ritual: '이어폰 볼륨을 한 칸 줄이고 방해금지 모드를 켠 채 눈 감기',
    coverImage: COVER_ART.zeroGravity,
    accentHex: '#A78BFA',
    secondaryHex: '#38BDF8',
    baseLyriaPrompt:
      '92 BPM hazy Korean dream-pop and chillwave instrumental, airy chorus-drenched electric guitar arpeggios, glowing lavender analog synth pads, subtle soft electronic pulse, nostalgic late-night stargazing mood',
    synth: {
      bpm: 92,
      character: 'pad',
      // Dmaj9 - Bm9 - Gmaj9 - A6add9
      chords: [
        [146.83, 185.0, 220.0, 277.18, 329.63],
        [123.47, 146.83, 185.0, 220.0, 277.18],
        [196.0, 246.94, 293.66, 369.99, 440.0],
        [220.0, 277.18, 329.63, 369.99, 493.88],
      ],
      bassRoots: [73.42, 61.74, 98.0, 110.0],
      hasRain: false,
      hasBeat: true,
      filterCutoff: 1450,
    },
    targetAxes: { warmth: 8, depth: 10, dream: 16, groove: 12 },
    preferredSoundIdx: 1,
    preferredDensityIdx: 2,
  },
  {
    id: 'track-05',
    number: '05',
    frequency: '91.9 MHz',
    title: '강변북로 너머, 꺼지지 않는 다리 불빛',
    subtitle: 'Han River Bridge Nocturnal R&B',
    weatherTags: ['#한강미스트_81%', '#딥새벽_감성'],
    bpm: 74,
    moodSpec: '74 BPM · Nocturnal R&B · Deep Sub Bass',
    comment:
      '밤이 깊어질수록 선명해지는 감정들이 있죠. 억지로 밝아지려 하지 않아도 돼요. 묵직한 베이스가 바닥을 단단히 받쳐줄 테니, 오늘 밤만큼은 솔직한 온도로 가라앉아 보세요.',
    ritual: '방 불을 모두 끄고 간접등 하나만 남긴 채 3분간 아무것도 하지 않기',
    coverImage: COVER_ART.hanRiver,
    accentHex: '#38BDF8',
    secondaryHex: '#A78BFA',
    baseLyriaPrompt:
      '74 BPM moody alternative nocturnal R&B instrumental, deep smooth sub-bass glides, lush dark minor-ninth electric piano chords, crisp sparse finger-snap and soft kick groove, misty midnight river reflections aesthetic',
    synth: {
      bpm: 74,
      character: 'rnb',
      // Fm9 - DbMaj9 - Bbm9 - C7sus4
      chords: [
        [174.61, 207.65, 261.63, 311.13, 392.0],
        [138.59, 174.61, 207.65, 261.63, 311.13],
        [116.54, 138.59, 174.61, 207.65, 261.63],
        [130.81, 174.61, 196.0, 233.08, 293.66],
      ],
      bassRoots: [87.31, 69.3, 58.27, 65.41],
      hasRain: false,
      hasBeat: true,
      filterCutoff: 880,
    },
    targetAxes: { warmth: 8, depth: 18, dream: 8, groove: 16 },
    preferredSoundIdx: 3,
    preferredDensityIdx: 1,
  },
  {
    id: 'track-06',
    number: '06',
    frequency: '96.5 MHz',
    title: '활주로 끝에서 기다리는 아직 오지 않은 내일',
    subtitle: 'Empty Runway Horizon Suite',
    weatherTags: ['#여백의_새벽', '#리셋_카운트다운'],
    bpm: 80,
    moodSpec: '80 BPM · Cinematic Ambient · Felt Piano',
    comment:
      '아무도 없는 활주로처럼 조용한 지금이, 어쩌면 내일을 가장 담백하게 맞이할 수 있는 순간일지 몰라요. 조급한 마음을 잠시 내려두면, 다가올 아침이 조금은 덜 버거워질 거예요.',
    ritual: '내일 아침에 신을 신발이나 입을 옷만 가볍게 떠올리고 이불 덮기',
    coverImage: COVER_ART.emptyRunway,
    accentHex: '#38BDF8',
    secondaryHex: '#A78BFA',
    baseLyriaPrompt:
      '80 BPM cinematic minimalist ambient instrumental, delicate felt piano motif echoing softly over wide misty analog strings and cool airy synth pads, quiet hopeful horizon mood of an empty airport runway at 3 AM',
    synth: {
      bpm: 80,
      character: 'piano',
      // Cmaj9 - G/B - Am9 - Fmaj9
      chords: [
        [130.81, 164.81, 196.0, 246.94, 293.66],
        [123.47, 196.0, 246.94, 293.66, 392.0],
        [110.0, 164.81, 196.0, 246.94, 329.63],
        [174.61, 220.0, 261.63, 329.63, 392.0],
      ],
      bassRoots: [65.41, 61.74, 55.0, 87.31],
      hasRain: false,
      hasBeat: false,
      filterCutoff: 1350,
    },
    targetAxes: { warmth: 10, depth: 11, dream: 16, groove: 6 },
    preferredSoundIdx: 2,
    preferredDensityIdx: 3,
  },
  {
    id: 'track-07',
    number: '07',
    frequency: '89.3 MHz',
    title: '엔딩크레딧이 올라갈 때 흐르는 피아노',
    subtitle: 'Midnight Cinema End Credits',
    weatherTags: ['#오늘의_엔딩', '#잔잔한_여운'],
    bpm: 66,
    moodSpec: '66 BPM · Acoustic Felt Piano · Cello Pad',
    comment:
      '크고 작은 장면들이 지나간 오늘이라는 영화도 이제 슬슬 엔딩크레딧을 올릴 때예요. 잘해낸 장면도, 서툴렀던 컷도 모두 오늘 밤의 잔잔한 피아노 선율 위에 남겨두고 쉬어가요.',
    ritual: '손목과 목덜미를 천천히 풀어주고, 오늘 가장 괜찮았던 장면 하나만 기억하기',
    coverImage: COVER_ART.hanRiver,
    accentHex: '#A78BFA',
    secondaryHex: '#38BDF8',
    baseLyriaPrompt:
      '66 BPM intimate acoustic felt piano instrumental like an indie Korean film end-credits theme, gentle expressive chords with soft hammer texture, warm sustained cello harmonics in the background, peaceful bittersweet closure',
    synth: {
      bpm: 66,
      character: 'piano',
      // Gmaj9 - Em9 - Cmaj9 - D6add9
      chords: [
        [196.0, 246.94, 293.66, 369.99, 440.0],
        [164.81, 196.0, 246.94, 293.66, 369.99],
        [130.81, 164.81, 196.0, 246.94, 293.66],
        [146.83, 185.0, 246.94, 293.66, 329.63],
      ],
      bassRoots: [98.0, 82.41, 65.41, 73.42],
      hasRain: false,
      hasBeat: false,
      filterCutoff: 1200,
    },
    targetAxes: { warmth: 16, depth: 14, dream: 11, groove: 4 },
    preferredSoundIdx: 2,
    preferredDensityIdx: 3,
  },
  {
    id: 'track-08',
    number: '08',
    frequency: '107.1 MHz',
    title: '이불 속 36.5도, 느리게 번지는 라벤더 파동',
    subtitle: 'Slow Recovery Velvet Bass',
    weatherTags: ['#포근한_주파수', '#슬로우_리커버리'],
    bpm: 72,
    moodSpec: '72 BPM · Warm Chillhop · Velvet Synth Bass',
    comment:
      '오늘 하루 애쓴 마음은 거창한 말보다 따뜻한 공기 한 줌이 더 필요했을지도 몰라요. 부드럽게 감싸 안는 저음과 따뜻한 코드가, 잠들기 전 가장 안전한 쉼표가 되어줄게요.',
    ritual: '수분 섭취 후 휴대폰을 손이 닿지 않는 곳에 두고 깊게 눈 감기',
    coverImage: COVER_ART.emptyRunway,
    accentHex: '#A78BFA',
    secondaryHex: '#38BDF8',
    baseLyriaPrompt:
      '72 BPM ultra-cozy late-night chillhop and soul-R&B instrumental, plush velvet synth bass, warm Rhodes chords, muted soft heartbeat kick drum, gentle comforting lavender nocturnal ambience for falling asleep',
    synth: {
      bpm: 72,
      character: 'rnb',
      // BbMaj9 - Gm9 - EbMaj9 - F9sus4
      chords: [
        [233.08, 293.66, 349.23, 440.0, 523.25],
        [196.0, 233.08, 293.66, 349.23, 440.0],
        [155.56, 196.0, 233.08, 293.66, 349.23],
        [174.61, 233.08, 261.63, 311.13, 392.0],
      ],
      bassRoots: [116.54, 98.0, 77.78, 87.31],
      hasRain: true,
      hasBeat: true,
      filterCutoff: 960,
    },
    targetAxes: { warmth: 17, depth: 11, dream: 10, groove: 13 },
    preferredSoundIdx: 3,
    preferredDensityIdx: 0,
  },
];

export interface PrescriptionResult {
  track: TrackPrescription;
  lyriaPrompt: string;
  listenerName: string;
  answers: number[];
  axisScores: Record<MoodAxis, number>;
}

/**
 * Computes the best matching track from the 6 user answers (0-based option indices)
 * and synthesizes a customized Lyria prompt reflecting their exact late-night mood.
 */
export function computePrescription(
  answers: number[],
  listenerName: string
): PrescriptionResult {
  const scores: Record<MoodAxis, number> = {
    warmth: 0,
    depth: 0,
    dream: 0,
    groove: 0,
  };

  const cues: string[] = [];

  answers.forEach((optIdx, qIdx) => {
    const q = QUIZ_QUESTIONS[qIdx];
    const opt = q?.options[optIdx];
    if (!opt) return;
    scores.warmth += opt.weights.warmth;
    scores.depth += opt.weights.depth;
    scores.dream += opt.weights.dream;
    scores.groove += opt.weights.groove;
    cues.push(opt.promptCue);
  });

  const q4Idx = answers[3] ?? 0;
  const q6Idx = answers[5] ?? 0;

  let bestTrack = TRACK_PRESCRIPTIONS[0];
  let bestScore = -Infinity;

  for (const track of TRACK_PRESCRIPTIONS) {
    // Cosine-like proximity on the 4 emotional axes + direct preference bonuses on Q4 & Q6
    const axisDist =
      Math.abs(scores.warmth - track.targetAxes.warmth) +
      Math.abs(scores.depth - track.targetAxes.depth) +
      Math.abs(scores.dream - track.targetAxes.dream) +
      Math.abs(scores.groove - track.targetAxes.groove);

    let matchScore = 100 - axisDist * 2.2;
    if (track.preferredSoundIdx === q4Idx) matchScore += 14;
    if (track.preferredDensityIdx === q6Idx) matchScore += 12;

    // Gentle tie-breaker using Q1/Q3 indices so combinations distribute richly across all 8 tracks
    const hashSeed = ((answers[0] ?? 0) * 7 + (answers[1] ?? 0) * 5 + (answers[2] ?? 0) * 3) % 8;
    if (Number(track.number) - 1 === hashSeed) matchScore += 4.5;

    if (matchScore > bestScore) {
      bestScore = matchScore;
      bestTrack = track;
    }
  }

  const lyriaPrompt = [
    bestTrack.baseLyriaPrompt,
    `Listener nocturnal atmosphere: ${cues.slice(0, 4).join('; ')}.`,
    `Emotional texture: ${cues.slice(4).join('; ')}.`,
  ].join(' ');

  return {
    track: bestTrack,
    lyriaPrompt,
    listenerName: listenerName.trim() || '심야 리스너',
    answers,
    axisScores: scores,
  };
}

export function findTrackById(id: string | null): TrackPrescription | null {
  if (!id) return null;
  return TRACK_PRESCRIPTIONS.find((t) => t.id === id || t.number === id) ?? null;
}
