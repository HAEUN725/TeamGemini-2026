export type BannerElementKey = 'title' | 'benefit' | 'date' | 'venue' | 'cta';

export type LayoutPresetId = 'split' | 'editorial' | 'grid' | 'focal';

export interface BannerScenario {
  id: string;
  brandAccent: string;
  surfaceBg: string;
  textPrimary: string;
  textMuted: string;
  ctaBg: string;
  ctaText: string;
  elements: Record<BannerElementKey, { label: string; text: string }>;
}

export interface BannerLayoutState {
  preset: LayoutPresetId;
  padding: number; // 6..24
  gap: number; // 2..16
  sizes: Record<BannerElementKey, number>; // fontSize in px
  order: BannerElementKey[]; // priority order
  emphasis: Record<BannerElementKey, boolean>; // bold / highlighted
}

export const LAYOUT_PRESETS: { id: LayoutPresetId; name: string; desc: string }[] = [
  { id: 'split', name: '좌우 분할', desc: '좌측 정보 · 우측 CTA' },
  { id: 'editorial', name: '상하 위계', desc: '상단 핵심 · 하단 메타+CTA' },
  { id: 'grid', name: '모듈 그리드', desc: '2단 비대칭 카드 정렬' },
  { id: 'focal', name: '포커스 스트립', desc: '상단 집중 · 하단 액션 바' },
];

export const TEST02_BANNERS: BannerScenario[] = [
  {
    id: 'banner-01',
    brandAccent: '#1D4ED8',
    surfaceBg: '#0E0F13',
    textPrimary: '#FFFFFF',
    textMuted: '#A3A3A3',
    ctaBg: '#CCFF00',
    ctaText: '#0A0A0A',
    elements: {
      title: { label: '행사명', text: 'SEOUL DESIGN WEEK' },
      benefit: { label: '핵심 혜택', text: '얼리버드 50% 할인' },
      date: { label: '날짜', text: '11.27(금) – 11.29(일)' },
      venue: { label: '장소', text: 'DDP 아트홀 1관' },
      cta: { label: '신청 버튼', text: '지금 신청' },
    },
  },
  {
    id: 'banner-02',
    brandAccent: '#CCFF00',
    surfaceBg: '#121318',
    textPrimary: '#FFFFFF',
    textMuted: '#A1A1AA',
    ctaBg: '#2563EB',
    ctaText: '#FFFFFF',
    elements: {
      title: { label: '행사명', text: 'TYPOGRAPHY LAB 26' },
      benefit: { label: '핵심 혜택', text: '전용 폰트 라이선스 증정' },
      date: { label: '날짜', text: '12.05(토) 14:00' },
      venue: { label: '장소', text: '성수 에스팩토리 D동' },
      cta: { label: '신청 버튼', text: '무료 참가' },
    },
  },
  {
    id: 'banner-03',
    brandAccent: '#2563EB',
    surfaceBg: '#FFFFFF',
    textPrimary: '#0A0A0A',
    textMuted: '#525252',
    ctaBg: '#0A0A0A',
    ctaText: '#CCFF00',
    elements: {
      title: { label: '행사명', text: 'UX SYSTEMS FORUM' },
      benefit: { label: '핵심 혜택', text: '실무 포트폴리오 1:1 리뷰' },
      date: { label: '날짜', text: '12.12(토) – 12.13(일)' },
      venue: { label: '장소', text: '코엑스 컨퍼런스룸 E' },
      cta: { label: '신청 버튼', text: '사전 등록' },
    },
  },
];

// Deliberately messy starting state so the designer must actively solve hierarchy & compression!
export function getInitialBannerState(): BannerLayoutState {
  return {
    preset: 'editorial',
    padding: 6,
    gap: 2,
    sizes: {
      title: 12,
      benefit: 12,
      date: 16,
      venue: 15,
      cta: 10,
    },
    order: ['date', 'venue', 'title', 'benefit', 'cta'],
    emphasis: {
      title: false,
      benefit: false,
      date: true,
      venue: true,
      cta: false,
    },
  };
}

export interface MeasuredRect {
  key: BannerElementKey;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BannerEvaluation {
  score: number;
  breakdown: { label: string; earned: number; max: number; note: string }[];
  overlapCount: number;
  clippedCount: number;
  fillRatio: number;
}

export function evaluateBannerDesign(
  state: BannerLayoutState,
  canvasWidth: number,
  canvasHeight: number,
  rects: MeasuredRect[]
): BannerEvaluation {
  const rectMap = new Map<BannerElementKey, MeasuredRect>();
  rects.forEach((r) => rectMap.set(r.key, r));

  // 1. All 5 elements present & unclipped inside banner (max 4 pts)
  let clippedCount = 0;
  let missingCount = 0;
  const keys: BannerElementKey[] = ['title', 'benefit', 'date', 'venue', 'cta'];

  keys.forEach((k) => {
    const r = rectMap.get(k);
    if (!r || r.width < 4 || r.height < 4) {
      missingCount++;
      return;
    }
    const tol = 2; // 2px subpixel tolerance
    if (
      r.x < -tol ||
      r.y < -tol ||
      r.x + r.width > canvasWidth + tol ||
      r.y + r.height > canvasHeight + tol
    ) {
      clippedCount++;
    }
  });

  const presencePts =
    missingCount > 0 ? 0 : clippedCount === 0 ? 4 : clippedCount === 1 ? 2 : 0;
  const presenceNote =
    clippedCount === 0 && missingCount === 0
      ? '5개 필수 요소가 배너 프레임 안에 잘림 없이 모두 수용되었습니다.'
      : `${clippedCount + missingCount}개 요소가 배너 경계를 벗어나거나 잘렸습니다.`;

  // 2. Pairwise AABB overlap check (max 4 pts)
  let overlapCount = 0;
  for (let i = 0; i < rects.length; i++) {
    for (let j = i + 1; j < rects.length; j++) {
      const a = rects[i];
      const b = rects[j];
      const ox = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x));
      const oy = Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
      if (ox > 1.5 && oy > 1.5) {
        overlapCount++;
      }
    }
  }
  const overlapPts = overlapCount === 0 ? 4 : overlapCount === 1 ? 2 : 0;
  const overlapNote =
    overlapCount === 0
      ? '요소 간 텍스트 겹침이나 충돌이 전혀 없습니다.'
      : `요소 간 ${overlapCount}건의 겹침이 발생해 가독성을 해칩니다.`;

  // 3. Minimum readable size & CTA tap target (max 4 pts)
  const { title, benefit, date, venue, cta } = state.sizes;
  let readabilityScore = 0;
  const readabilityIssues: string[] = [];
  if (title >= 16) readabilityScore += 1;
  else readabilityIssues.push('행사명 크기 부족(16px 이상 권장)');

  if (benefit >= 11) readabilityScore += 1;
  else readabilityIssues.push('핵심 혜택 크기 부족(11px 이상)');

  if (date >= 10 && venue >= 10) readabilityScore += 1;
  else readabilityIssues.push('날짜/장소 최소 가독 크기(10px) 미달');

  const ctaRect = rectMap.get('cta');
  if (cta >= 11 && (!ctaRect || ctaRect.height >= 26)) readabilityScore += 1;
  else readabilityIssues.push('CTA 버튼 크기/터치 영역 부족');

  const readabilityNote =
    readabilityIssues.length === 0
      ? '모든 텍스트와 CTA 버튼이 모바일 최소 가독 기준을 충족합니다.'
      : readabilityIssues.slice(0, 2).join(', ');

  // 4. Information Hierarchy (max 4 pts) — accepts multiple valid arrangements!
  const metaMax = Math.max(date, venue);
  const titleRatio = title / Math.max(1, metaMax);
  const titleRank = state.order.indexOf('title');
  const benefitRank = state.order.indexOf('benefit');
  const dateRank = state.order.indexOf('date');
  const venueRank = state.order.indexOf('venue');

  let hierarchyScore = 0;
  const hierarchyNotes: string[] = [];

  // Title clearly dominates metadata
  if (titleRatio >= 1.35 && title >= benefit) {
    hierarchyScore += 2;
  } else if (titleRatio >= 1.15) {
    hierarchyScore += 1;
    hierarchyNotes.push('행사명과 날짜/장소 간 크기 대비가 약함');
  } else {
    hierarchyNotes.push('행사명이 보조 정보(날짜/장소)보다 시각적으로 약함');
  }

  // Primary info (title/benefit) prioritized before secondary meta OR emphasized clearly
  const primaryBeforeMeta =
    titleRank < Math.max(dateRank, venueRank) && (benefitRank <= 2 || benefit >= metaMax);
  if (primaryBeforeMeta) {
    hierarchyScore += 1;
  } else {
    hierarchyNotes.push('핵심 정보(행사명·혜택) 우선순위가 날짜/장소보다 낮음');
  }

  // Emphasis discipline (title or benefit bold, not date/venue overpowering title)
  if ((state.emphasis.title || title >= 18) && !(state.emphasis.date && state.emphasis.venue && !state.emphasis.title)) {
    hierarchyScore += 1;
  } else {
    hierarchyNotes.push('강조 스타일이 보조 정보에 과도하게 적용됨');
  }

  const hierarchyNote =
    hierarchyScore === 4
      ? '행사명 → 혜택 → 메타정보 → CTA로 이어지는 위계가 명확합니다.'
      : hierarchyNotes[0] || '정보 위계 대비를 더 분명히 할 수 있습니다.';

  // 5. Whitespace & Space Efficiency (max 4 pts)
  const totalElemArea = rects.reduce((acc, r) => acc + r.width * r.height, 0);
  const canvasArea = Math.max(1, canvasWidth * canvasHeight);
  const fillRatio = totalElemArea / canvasArea;

  let spaceScore = 0;
  const spaceIssues: string[] = [];

  if (state.padding >= 12 && state.padding <= 22) {
    spaceScore += 1.5;
  } else if (state.padding >= 10) {
    spaceScore += 0.5;
    spaceIssues.push('외곽 여백이 다소 좁음');
  } else {
    spaceIssues.push('외곽 여백 부족(12px 이상 권장)');
  }

  if (state.gap >= 5 && state.gap <= 14) {
    spaceScore += 1;
  } else {
    spaceIssues.push(state.gap < 5 ? '요소 간 간격이 지나치게 좁음' : '간격이 과도하게 넓음');
  }

  if (fillRatio >= 0.34 && fillRatio <= 0.78) {
    spaceScore += 1.5;
  } else if (fillRatio > 0.78) {
    spaceScore += 0.5;
    spaceIssues.push('배너 밀도가 과도하게 빽빽함');
  } else {
    spaceScore += 0.5;
    spaceIssues.push('공간 활용 밀도가 낮음');
  }

  const roundedSpace = Math.min(4, Math.round(spaceScore));
  const spaceNote =
    spaceIssues.length === 0
      ? `적절한 여백(${state.padding}px)과 균형 잡힌 밀도(${Math.round(fillRatio * 100)}%)를 달성했습니다.`
      : spaceIssues.slice(0, 2).join(', ');

  const totalScore = Math.min(
    20,
    presencePts + overlapPts + readabilityScore + hierarchyScore + roundedSpace
  );

  return {
    score: totalScore,
    overlapCount,
    clippedCount,
    fillRatio,
    breakdown: [
      { label: '필수 정보 수용', earned: presencePts, max: 4, note: presenceNote },
      { label: '겹침 방지', earned: overlapPts, max: 4, note: overlapNote },
      { label: '최소 가독 크기', earned: readabilityScore, max: 4, note: readabilityNote },
      { label: '정보 위계', earned: hierarchyScore, max: 4, note: hierarchyNote },
      { label: '여백 및 공간 효율', earned: roundedSpace, max: 4, note: spaceNote },
    ],
  };
}
