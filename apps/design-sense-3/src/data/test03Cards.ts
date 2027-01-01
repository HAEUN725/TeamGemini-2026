import { HSL, evaluateColorMoodFidelity, getContrastRatio } from '../utils/color';

export interface AccessibilityCardPalette {
  bg: HSL;
  heading: HSL;
  body: HSL;
  buttonBg: HSL;
  buttonText: HSL;
}

export interface AccessibilityScenario {
  id: string;
  moodName: string;
  moodDescription: string;
  eyebrow: string;
  headingText: string;
  bodyText: string;
  ctaText: string;
  metaText: string;
  initial: AccessibilityCardPalette;
}

export const TEST03_CARDS: AccessibilityScenario[] = [
  {
    id: 'card-01',
    moodName: '딥 포레스트 에디토리얼',
    moodDescription: '차분한 짙은 초록 계열(Dark Forest)의 프리미엄 멤버십 무드를 유지하세요.',
    eyebrow: 'MEMBERSHIP PASS',
    headingText: '아카이브 시즌 패스 오픈',
    bodyText: '전시 도록 무료 다운로드와 큐레이터 토크 우선 예약 혜택을 지금 바로 확인해 보세요.',
    ctaText: '혜택 자세히 보기',
    metaText: '2026 WINTER EDITION · LIMITED',
    initial: {
      bg: { h: 158, s: 32, l: 19 },
      heading: { h: 154, s: 24, l: 38 }, // Too low contrast (~2.1:1)
      body: { h: 156, s: 18, l: 36 }, // Too low contrast (~1.9:1)
      buttonBg: { h: 150, s: 46, l: 42 },
      buttonText: { h: 150, s: 40, l: 64 }, // Low contrast (~1.8:1)
    },
  },
  {
    id: 'card-02',
    moodName: '웜 테라코타 갤러리',
    moodDescription: '따뜻한 샌드·테라코타 톤의 밝은 갤러리 초대장 분위기를 유지하세요.',
    eyebrow: 'EXHIBITION INVITE',
    headingText: '물질과 빛의 건축전',
    bodyText: '자연광의 각도에 따라 변주되는 세라믹과 콘크리트 조형물 42점을 만나볼 수 있습니다.',
    ctaText: '관람 예약하기',
    metaText: 'HANNAM GALLERY · FREE ENTRY',
    initial: {
      bg: { h: 28, s: 44, l: 91 },
      heading: { h: 20, s: 48, l: 69 }, // Low contrast (~2.0:1)
      body: { h: 24, s: 32, l: 67 }, // Low contrast (~2.1:1)
      buttonBg: { h: 16, s: 58, l: 58 },
      buttonText: { h: 30, s: 50, l: 86 }, // Low contrast (~2.2:1)
    },
  },
  {
    id: 'card-03',
    moodName: '미드나잇 코발트 핀테크',
    moodDescription: '깊은 딥 네이비·코발트 계열의 신뢰감 있는 다크 UI 분위기를 유지하세요.',
    eyebrow: 'PORTFOLIO INSIGHT',
    headingText: '이번 달 정산 리포트 도착',
    bodyText: '자동 분산 투자 수익률과 수수료 절감 내역이 업데이트되었습니다. 지금 내역을 검토하세요.',
    ctaText: '리포트 열기',
    metaText: 'MONTHLY STATEMENT · SECURE',
    initial: {
      bg: { h: 224, s: 45, l: 15 },
      heading: { h: 220, s: 40, l: 36 }, // Low contrast (~2.0:1)
      body: { h: 222, s: 30, l: 34 }, // Low contrast (~1.8:1)
      buttonBg: { h: 220, s: 78, l: 52 },
      buttonText: { h: 220, s: 50, l: 74 }, // Low contrast (~2.0:1)
    },
  },
  {
    id: 'card-04',
    moodName: '더스티 라벤더 오디오',
    moodDescription: '부드러운 라이트 라벤더·퍼플 계열의 감성적인 음반 큐레이션 무드를 유지하세요.',
    eyebrow: 'CURATED PLAYLIST',
    headingText: '새벽 작업실의 앰비언트',
    bodyText: '마감 전 집중력을 높여주는 미니멀 신스 트랙 18곡을 무손실 음질로 감상하세요.',
    ctaText: '지금 재생하기',
    metaText: 'HI-FI STREAM · 64 MIN',
    initial: {
      bg: { h: 264, s: 35, l: 92 },
      heading: { h: 268, s: 38, l: 68 }, // Low contrast (~2.1:1)
      body: { h: 266, s: 28, l: 66 }, // Low contrast (~2.2:1)
      buttonBg: { h: 266, s: 52, l: 58 },
      buttonText: { h: 264, s: 44, l: 84 }, // Low contrast (~2.1:1)
    },
  },
];

export interface AccessibilityEvaluation {
  score: number;
  headingContrast: number;
  bodyContrast: number;
  buttonContrast: number;
  buttonSeparation: number;
  moodFidelityPct: number;
  breakdown: { label: string; earned: number; max: number; note: string }[];
}

export function evaluateAccessibilityFix(
  scenario: AccessibilityScenario,
  current: AccessibilityCardPalette
): AccessibilityEvaluation {
  const headingContrast = getContrastRatio(current.heading, current.bg);
  const bodyContrast = getContrastRatio(current.body, current.bg);
  const buttonContrast = getContrastRatio(current.buttonText, current.buttonBg);
  const buttonSeparation = getContrastRatio(current.buttonBg, current.bg);

  // 1. Body text WCAG AA (4.5:1) -> max 6 pts
  let bodyPts = 0;
  let bodyNote = '';
  if (bodyContrast >= 4.5) {
    bodyPts = 6;
    bodyNote = `본문 대비율 ${bodyContrast.toFixed(2)}:1로 WCAG AA 기준(4.5:1)을 충족했습니다.`;
  } else if (bodyContrast >= 3.8) {
    bodyPts = 3;
    bodyNote = `본문 대비율 ${bodyContrast.toFixed(2)}:1로 기준(4.5:1)에 약간 못 미칩니다.`;
  } else if (bodyContrast >= 3.0) {
    bodyPts = 1;
    bodyNote = `본문 대비율 ${bodyContrast.toFixed(2)}:1로 일반 텍스트 가독성이 부족합니다.`;
  } else {
    bodyNote = `본문 대비율 ${bodyContrast.toFixed(2)}:1로 읽기가 매우 어렵습니다.`;
  }

  // 2. Large heading WCAG AA Large (3.0:1, ideal >= 4.5:1) -> max 4 pts
  let headingPts = 0;
  let headingNote = '';
  if (headingContrast >= 4.5) {
    headingPts = 4;
    headingNote = `제목 대비율 ${headingContrast.toFixed(2)}:1로 선명한 위계를 확보했습니다.`;
  } else if (headingContrast >= 3.0) {
    headingPts = 3;
    headingNote = `큰 텍스트 최소 기준(3.0:1)은 통과했으나(${headingContrast.toFixed(2)}:1) 더 선명하게 개선 가능합니다.`;
  } else {
    headingNote = `제목 대비율 ${headingContrast.toFixed(2)}:1로 큰 텍스트 기준(3.0:1) 미달입니다.`;
  }

  // 3. Button text contrast (4.5:1) & button visibility against card bg -> max 4 pts
  let buttonPts = 0;
  let buttonNote = '';
  if (buttonContrast >= 4.5 && buttonSeparation >= 1.5) {
    buttonPts = 4;
    buttonNote = `버튼 텍스트 대비(${buttonContrast.toFixed(2)}:1)와 배경 구분이 모두 명확합니다.`;
  } else if (buttonContrast >= 4.5) {
    buttonPts = 3;
    buttonNote = `버튼 글자는 잘 읽히지만 버튼 배경이 카드 배경과 구분이 약합니다.`;
  } else if (buttonContrast >= 3.0) {
    buttonPts = 2;
    buttonNote = `버튼 대비율 ${buttonContrast.toFixed(2)}:1로 AA 기준(4.5:1)에 부족합니다.`;
  } else {
    buttonNote = `버튼 대비율 ${buttonContrast.toFixed(2)}:1로 액션 인지가 어렵습니다.`;
  }

  // 4. Mood / Palette Fidelity -> max 6 pts
  // Weighted across card background (50%), button accent (30%), and text harmony (20%)
  const bgFidelity = evaluateColorMoodFidelity(scenario.initial.bg, current.bg, {
    preservePolarity: true,
    isNeutralAllowed: false,
  });
  const btnBgFidelity = evaluateColorMoodFidelity(scenario.initial.buttonBg, current.buttonBg, {
    preservePolarity: false,
    isNeutralAllowed: false,
  });
  const headingFidelity = evaluateColorMoodFidelity(scenario.initial.heading, current.heading, {
    preservePolarity: false,
    isNeutralAllowed: true,
  });

  const combinedFidelity = bgFidelity * 0.55 + btnBgFidelity * 0.3 + headingFidelity * 0.15;
  const moodFidelityPct = Math.round(combinedFidelity * 100);

  let moodPts = 0;
  let moodNote = '';
  if (combinedFidelity >= 0.8) {
    moodPts = 6;
    moodNote = `원본 "${scenario.moodName}" 컬러 무드를 ${moodFidelityPct}% 수준으로 탁월하게 유지했습니다.`;
  } else if (combinedFidelity >= 0.62) {
    moodPts = 4;
    moodNote = `무드 보존도 ${moodFidelityPct}%로 양호하지만 일부 색상 톤이 원본에서 멀어졌습니다.`;
  } else if (combinedFidelity >= 0.42) {
    moodPts = 2;
    moodNote = `가독성을 높이는 과정에서 원본 브랜드 색조(${scenario.moodName})가 크게 훼손되었습니다.`;
  } else {
    moodPts = 0;
    moodNote = `원본 분위기를 거의 잃고 단순 흑백 또는 이질적인 색으로 치환되었습니다.`;
  }

  // If the designer didn't improve contrast at all (left everything broken), cap mood points so doing nothing can't score 6
  const totalContrastPts = bodyPts + headingPts + buttonPts;
  if (totalContrastPts <= 2) {
    moodPts = Math.min(moodPts, 2);
    moodNote = '원본 색은 유지되었으나 접근성 가독성 개선이 이루어지지 않았습니다.';
  }

  const totalScore = Math.min(20, totalContrastPts + moodPts);

  return {
    score: totalScore,
    headingContrast,
    bodyContrast,
    buttonContrast,
    buttonSeparation,
    moodFidelityPct,
    breakdown: [
      { label: '본문 WCAG AA (4.5:1)', earned: bodyPts, max: 6, note: bodyNote },
      { label: '제목 가독성 (3.0:1+)', earned: headingPts, max: 4, note: headingNote },
      { label: 'CTA 버튼 대비', earned: buttonPts, max: 4, note: buttonNote },
      { label: '원본 무드 보존', earned: moodPts, max: 6, note: moodNote },
    ],
  };
}
