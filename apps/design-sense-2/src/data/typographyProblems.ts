import { TypographyProblem } from '../types/game';

/**
 * 10 curated editorial typography hierarchy problems for TEST 04 — TYPOGRAPHY RESTORATION.
 * All target values are real style properties rendered on a normalized 400x520 poster stage.
 */
export const TYPOGRAPHY_PROBLEMS: TypographyProblem[] = [
  {
    id: 't01',
    themeName: 'Swiss Exhibition Poster',
    bgColor: '#FFFFFF',
    inkColor: '#0A0A0B',
    accentColor: '#1D4ED8',
    metaLabel: 'EXHIBITION · 2026',
    headlineText: '형태는 구조를\n따른다',
    subheadText: '스위스 타이포그래피와 모듈러 그리드 회고전',
    bodyText:
      '좋은 타이포그래피는 장식이 아니라 정보의 질서입니다. 크기와 굵기, 행간의 정확한 비례는 독자의 시선을 자연스럽게 이끌며 문장의 무게 중심을 완성합니다.',
    align: 'left',
    target: {
      headline: { fontSize: 48, fontWeight: 800, lineHeight: 1.05 },
      subhead: { fontSize: 20, fontWeight: 600, lineHeight: 1.35 },
      body: { fontSize: 13, fontWeight: 400, lineHeight: 1.7 },
    },
  },
  {
    id: 't02',
    themeName: 'Minimal Architecture Monograph',
    bgColor: '#F5F4F0',
    inkColor: '#121212',
    accentColor: '#C84028',
    metaLabel: 'MONOGRAPH NO. 07',
    headlineText: '침묵하는\n콘크리트',
    subheadText: '빛과 여백으로 완성한 현대 건축의 비례 미학',
    bodyText:
      '재료 본연의 물성이 드러날 때 공간은 비로소 깊은 울림을 갖습니다. 절제된 수직선과 계산된 그림자의 리듬 속에서 건축은 가장 순수한 조형 언어가 됩니다.',
    align: 'left',
    target: {
      headline: { fontSize: 54, fontWeight: 700, lineHeight: 1.0 },
      subhead: { fontSize: 18, fontWeight: 500, lineHeight: 1.45 },
      body: { fontSize: 12, fontWeight: 300, lineHeight: 1.85 },
    },
  },
  {
    id: 't03',
    themeName: 'Editorial Design Manifesto',
    bgColor: '#111215',
    inkColor: '#F8F9FA',
    accentColor: '#C8FF2E',
    metaLabel: 'MANIFESTO · LAB 04',
    headlineText: '픽셀 단위의\n집요함',
    subheadText: '보이지 않는 1px의 차이가 완성도를 결정한다',
    bodyText:
      '아마추어는 감으로 배치하고, 전공자는 비례로 검증합니다. 행간이 0.15만 어긋나도 지면의 호흡은 즉시 무너집니다. 지금 당신의 눈으로 원래의 리듬을 되살려 보세요.',
    align: 'left',
    target: {
      headline: { fontSize: 44, fontWeight: 800, lineHeight: 1.15 },
      subhead: { fontSize: 22, fontWeight: 600, lineHeight: 1.3 },
      body: { fontSize: 14, fontWeight: 400, lineHeight: 1.6 },
    },
  },
  {
    id: 't04',
    themeName: 'Symposium Invitation',
    bgColor: '#FFFFFF',
    inkColor: '#0A0A0B',
    accentColor: '#0F766E',
    metaLabel: 'SYMPOSIUM · SEOUL',
    headlineText: '시각 언어의\n새로운 질서',
    subheadText: '2026 국제 그래픽 디자인 포럼 기조 강연',
    bodyText:
      '디지털 인터페이스 시대의 가독성과 타이포그래피 위계를 재정의합니다. 인쇄 매체에서 검증된 편집 원칙이 스크린 위에서 어떻게 진화하는지 함께 탐구합니다.',
    align: 'center',
    target: {
      headline: { fontSize: 42, fontWeight: 700, lineHeight: 1.2 },
      subhead: { fontSize: 17, fontWeight: 600, lineHeight: 1.4 },
      body: { fontSize: 13, fontWeight: 400, lineHeight: 1.75 },
    },
  },
  {
    id: 't05',
    themeName: 'Bauhaus Lecture Series',
    bgColor: '#F4F5F7',
    inkColor: '#0A0A0B',
    accentColor: '#1D4ED8',
    metaLabel: 'LECTURE SERIES · 03',
    headlineText: '비례와 균형\n기초 조형론',
    subheadText: '시각적 위계를 설계하는 세 가지 핵심 변수',
    bodyText:
      '활자의 크기 대비는 시선의 진입점을 만들고, 굵기는 정보의 우선순위를 선언합니다. 마지막으로 행간은 문단 전체의 밀도와 명도를 조율하는 보이지 않는 건축입니다.',
    align: 'left',
    target: {
      headline: { fontSize: 52, fontWeight: 800, lineHeight: 0.95 },
      subhead: { fontSize: 19, fontWeight: 500, lineHeight: 1.5 },
      body: { fontSize: 12, fontWeight: 400, lineHeight: 1.65 },
    },
  },
  {
    id: 't06',
    themeName: 'Type Foundry Specimen',
    bgColor: '#FFFFFF',
    inkColor: '#141416',
    accentColor: '#DC2626',
    metaLabel: 'SPECIMEN SHEET',
    headlineText: '활자의 호흡과\n여백의 밀도',
    subheadText: '고딕 서체 조판 시 발생하는 광학적 착시 연구',
    bodyText:
      '한글 네모틀 구조에서는 자간보다 행간이 지면 인상을 크게 좌우합니다. 제목은 단단하게 결속시키고 본문은 충분히 숨 쉴 수 있도록 여백을 열어두어야 합니다.',
    align: 'left',
    target: {
      headline: { fontSize: 38, fontWeight: 700, lineHeight: 1.25 },
      subhead: { fontSize: 21, fontWeight: 600, lineHeight: 1.35 },
      body: { fontSize: 14, fontWeight: 400, lineHeight: 1.8 },
    },
  },
  {
    id: 't07',
    themeName: 'Industrial Design Catalogue',
    bgColor: '#ECEEF2',
    inkColor: '#0A0A0B',
    accentColor: '#0284C7',
    metaLabel: 'ARCHIVE · 1968',
    headlineText: '덜어낼수록\n선명해진다',
    subheadText: '좋은 디자인의 열 가지 원칙과 기능주의 미학',
    bodyText:
      '불필요한 장식을 제거할 때 제품의 본질과 사용성이 명쾌하게 드러납니다. 시각 커뮤니케이션에서도 절제된 활자 위계는 가장 정직한 전달 수단이 됩니다.',
    align: 'left',
    target: {
      headline: { fontSize: 56, fontWeight: 800, lineHeight: 1.05 },
      subhead: { fontSize: 16, fontWeight: 500, lineHeight: 1.45 },
      body: { fontSize: 12, fontWeight: 400, lineHeight: 1.7 },
    },
  },
  {
    id: 't08',
    themeName: 'Contemporary Art Biennial',
    bgColor: '#16171B',
    inkColor: '#FFFFFF',
    accentColor: '#F59E0B',
    metaLabel: 'BIENNIAL · FALL',
    headlineText: '경계 너머의\n시각 실험',
    subheadText: '동시대 그래픽 디자이너 24인의 포스터 아카이브',
    bodyText:
      '익숙한 레이아웃 관습을 의심하는 순간 새로운 시각 문법이 탄생합니다. 단단한 그리드 위에서 과감한 스케일 대비가 만들어내는 긴장감을 직접 확인해 보세요.',
    align: 'left',
    target: {
      headline: { fontSize: 46, fontWeight: 600, lineHeight: 1.15 },
      subhead: { fontSize: 19, fontWeight: 500, lineHeight: 1.4 },
      body: { fontSize: 13, fontWeight: 300, lineHeight: 1.85 },
    },
  },
  {
    id: 't09',
    themeName: 'Editorial Book Cover',
    bgColor: '#FAF8F5',
    inkColor: '#18181B',
    accentColor: '#4338CA',
    metaLabel: 'PRESS EDITION · IV',
    headlineText: '그리드 밖의\n자유로운 질서',
    subheadText: '체계적인 규칙을 이해한 디자이너만이 규칙을 깬다',
    bodyText:
      '모든 훌륭한 편집 디자인 뒤에는 보이지 않는 수학적 비례가 숨어 있습니다. 제목과 부제, 본문의 단계적 낙차를 정확히 기억하고 복원하는 것이 이번 과제의 핵심입니다.',
    align: 'center',
    target: {
      headline: { fontSize: 40, fontWeight: 800, lineHeight: 1.1 },
      subhead: { fontSize: 18, fontWeight: 600, lineHeight: 1.45 },
      body: { fontSize: 13, fontWeight: 400, lineHeight: 1.65 },
    },
  },
  {
    id: 't10',
    themeName: 'Design Studio Annual Report',
    bgColor: '#FFFFFF',
    inkColor: '#0A0A0B',
    accentColor: '#1D4ED8',
    metaLabel: 'ANNUAL REPORT · 26',
    headlineText: '정밀한 감각은\n훈련으로 완성된다',
    subheadText: '시각 기억력과 조형 분석력을 검증하는 5단계 실험',
    bodyText:
      '단순히 보기 좋게 만드는 것을 넘어, 정확한 수치와 구조로 디자인을 설명할 수 있어야 합니다. 활자 크기와 굵기, 행간의 미세한 차이를 정밀하게 조율해 보세요.',
    align: 'left',
    target: {
      headline: { fontSize: 36, fontWeight: 800, lineHeight: 1.15 },
      subhead: { fontSize: 20, fontWeight: 500, lineHeight: 1.35 },
      body: { fontSize: 13, fontWeight: 400, lineHeight: 1.75 },
    },
  },
];
