export type BugSeverity = 'critical' | 'minor' | 'none';

export interface FixOption {
  id: string;
  label: string;
  quality: 'optimal' | 'partial' | 'wrong';
}

export interface UxHotspot {
  id: string;
  areaLabel: string; // Human name of the UI part
  issueTitle: string;
  severity: BugSeverity;
  discoveryPoints: number; // 4 for critical, 2 for minor, 0 for none
  uxPrinciple: string;
  explanation: string;
  fixOptions: FixOption[];
}

export interface UxDebugScenario {
  id: string;
  screenType: 'checkout' | 'booking' | 'signup';
  screenTitle: string;
  brandTitle: string;
  contextBrief: string;
  hotspots: UxHotspot[];
}

export const TEST05_SCENARIOS: UxDebugScenario[] = [
  {
    id: 'ux-checkout',
    screenType: 'checkout',
    screenTitle: '결제 화면',
    brandTitle: 'NOIR AUDIO STORE',
    contextBrief: '미니멀한 오디오 장비 결제 화면입니다. 전환율과 사용성을 치명적으로 망치는 문제 3개를 찾으세요.',
    hotspots: [
      {
        id: 'err-banner',
        areaLabel: '상단 오류 알림 배너',
        issueTitle: '오류 발생 위치와 원인을 알 수 없는 모호한 메시지',
        severity: 'critical',
        discoveryPoints: 4,
        uxPrinciple: 'Nielsen Heuristic #9 — 오류 인식·진단·복구 지원',
        explanation:
          '"입력 오류가 발생했습니다"라는 추상적 메시지는 사용자가 어떤 필드를 어떻게 수정해야 하는지 알 수 없게 만듭니다.',
        fixOptions: [
          { id: 'f1', label: '문제가 발생한 입력 필드 바로 아래에 구체적 원인(예: 유효기간 형식 오류)을 인라인 표시한다', quality: 'optimal' },
          { id: 'f2', label: '상단 배너 배경색을 더 진한 빨간색으로 바꾸고 글자를 굵게 강조한다', quality: 'partial' },
          { id: 'f3', label: '오류 시 입력 폼 전체를 초기화해 처음부터 다시 입력하게 한다', quality: 'wrong' },
        ],
      },
      {
        id: 'card-inputs',
        areaLabel: '카드 정보 입력 필드',
        issueTitle: '필수 입력 항목 표시 및 입력 형식 가이드 누락',
        severity: 'minor',
        discoveryPoints: 2,
        uxPrinciple: 'Error Prevention — 입력 실수 사전 방지',
        explanation:
          '필수 여부(*)와 MM/YY 같은 형식 안내가 없으면 제출 전 사용자가 불확실성을 겪습니다. 다만 치명적 블로커보다 우선순위는 한 단계 낮습니다.',
        fixOptions: [
          { id: 'f1', label: '필수 표시(*)와 예시 플레이스홀더(MM/YY), 자동 하이픈 포맷팅을 제공한다', quality: 'optimal' },
          { id: 'f2', label: '라벨을 제거하고 플레이스홀더만으로 안내한다', quality: 'wrong' },
          { id: 'f3', label: '페이지 하단에 별도의 입력 도움말 링크를 추가한다', quality: 'partial' },
        ],
      },
      {
        id: 'cta-disabled-look',
        areaLabel: '결제하기 메인 버튼',
        issueTitle: '활성 결제 버튼이 비활성화(Disabled)처럼 보임',
        severity: 'critical',
        discoveryPoints: 4,
        uxPrinciple: 'Don Norman — 기표(Signifier)와 어포던스',
        explanation:
          '연회색 배경에 흐린 회색 글씨로 스타일링된 결제 버튼은 사용자가 클릭 불가능한 상태라고 오인해 결제 이탈을 유발합니다.',
        fixOptions: [
          { id: 'f1', label: '명확한 고대비 프라이머리 컬러와 선명한 텍스트 대비(4.5:1 이상)로 클릭 가능성을 드러낸다', quality: 'optimal' },
          { id: 'f2', label: '버튼 옆에 "클릭 가능합니다"라는 작은 안내 문구를 덧붙인다', quality: 'partial' },
          { id: 'f3', label: '버튼 크기를 줄여 화면 여백을 더 넓힌다', quality: 'wrong' },
        ],
      },
      {
        id: 'cancel-swap',
        areaLabel: '주문 취소 버튼 강조 역전',
        issueTitle: '취소 버튼이 주 액션(코발트블루)으로 강조되어 결제 버튼과 혼동됨',
        severity: 'critical',
        discoveryPoints: 4,
        uxPrinciple: 'Visual Hierarchy & Destructive Action Separation',
        explanation:
          '파괴적·이탈 액션인 "주문 취소"에 가장 강한 포인트 컬러를 부여하면 사용자가 습관적으로 취소를 누르는 치명적 오조작이 발생합니다.',
        fixOptions: [
          { id: 'f1', label: '취소 버튼은 낮은 위계(고스트/텍스트 버튼)로 낮추고, 결제 버튼을 유일한 주 강조 액션으로 둔다', quality: 'optimal' },
          { id: 'f2', label: '취소 버튼과 결제 버튼 둘 다 같은 검정색 솔리드 버튼으로 통일한다', quality: 'partial' },
          { id: 'f3', label: '취소 버튼을 완전히 숨겨 사용자가 취소하지 못하게 막는다', quality: 'wrong' },
        ],
      },
      {
        id: 'tiny-fee',
        areaLabel: '하단 9px 정기결제 안내 문구',
        issueTitle: '중요한 자동 갱신 과금 안내가 9px 연회색 글씨로 숨겨짐',
        severity: 'minor',
        discoveryPoints: 2,
        uxPrinciple: 'Transparent Disclosure & Legibility',
        explanation:
          '결제 조건과 자동 갱신 안내는 법적·신뢰 측면에서 중요한 정보이므로 12px 이상 명확한 대비로 제공해야 합니다.',
        fixOptions: [
          { id: 'f1', label: '결제 버튼 바로 위에 12px 이상 읽기 쉬운 대비로 과금 주기와 해지 조건을 명시한다', quality: 'optimal' },
          { id: 'f2', label: '약관 팝업 내부 맨 아래로 문구를 옮긴다', quality: 'wrong' },
          { id: 'f3', label: '글자 크기만 10px로 살짝 키운다', quality: 'partial' },
        ],
      },
      {
        id: 'mono-logo',
        areaLabel: '상단 미니멀 흑백 브랜드 헤더',
        issueTitle: '흑백 모노톤 브랜드 로고 스타일 (심미적 선택)',
        severity: 'none',
        discoveryPoints: 0,
        uxPrinciple: 'Aesthetic Choice (Non-Bug)',
        explanation:
          '브랜드 로고를 흑백 모노톤으로 표현한 것은 정상적인 비주얼 아이덴티티 선택이며 사용성 결함이 아닙니다.',
        fixOptions: [
          { id: 'f1', label: '문제가 아니므로 현재의 미니멀 브랜드 톤을 유지한다', quality: 'optimal' },
          { id: 'f2', label: '로고에 화려한 그라데이션과 그림자를 추가한다', quality: 'wrong' },
          { id: 'f3', label: '로고 크기를 화면의 절반으로 키운다', quality: 'wrong' },
        ],
      },
    ],
  },
  {
    id: 'ux-booking',
    screenType: 'booking',
    screenTitle: '숙소 예약 화면',
    brandTitle: 'ATELIER STAY SEOUL',
    contextBrief: '부티크 스테이 객실 예약 화면입니다. 실제 사용자의 예약을 방해하는 가장 심각한 문제 3개를 찾으세요.',
    hotspots: [
      {
        id: 'calendar-soldout',
        areaLabel: '날짜 선택 캘린더',
        issueTitle: '예약 마감일과 예약 가능일이 시각적으로 구분되지 않음',
        severity: 'critical',
        discoveryPoints: 4,
        uxPrinciple: 'Visibility of System Status — 상태 가시성',
        explanation:
          '매진된 날짜도 일반 날짜와 동일한 스타일로 노출되면 사용자가 매번 클릭했다가 실패하는 불필요한 탐색(Pogo-sticking)을 반복합니다.',
        fixOptions: [
          { id: 'f1', label: '매진 날짜는 취소선·낮은 대비·비활성 상태로 명확히 구분하고 클릭을 차단한다', quality: 'optimal' },
          { id: 'f2', label: '클릭할 때마다 "예약 불가" 알림창을 띄워준다', quality: 'partial' },
          { id: 'f3', label: '캘린더 대신 날짜를 직접 타이핑하게 바꾼다', quality: 'wrong' },
        ],
      },
      {
        id: 'price-hidden',
        areaLabel: '결제 금액 및 수수료 안내',
        issueTitle: '필수 청소비·세금이 9px 흐린 글씨로 숨겨져 총액이 오인됨',
        severity: 'critical',
        discoveryPoints: 4,
        uxPrinciple: 'Honest Pricing & Cognitive Clarity',
        explanation:
          '버튼에는 1박 기본가만 강조하고 필수 수수료(₩68,000)를 숨기면 결제 직전 신뢰가 무너지고 이탈률이 급증합니다.',
        fixOptions: [
          { id: 'f1', label: '세금·수수료가 포함된 최종 결제 총액과 내역을 버튼 인근에 명확한 크기로 제시한다', quality: 'optimal' },
          { id: 'f2', label: '수수료 안내에 별표(*)만 추가해 강조한다', quality: 'partial' },
          { id: 'f3', label: '결제 완료 후 영수증 이메일에서만 수수료를 보여준다', quality: 'wrong' },
        ],
      },
      {
        id: 'action-twins',
        areaLabel: '하단 초기화 / 예약 확정 버튼 쌍',
        issueTitle: '"일정 초기화"와 "예약 확정"이 동일한 검정 스타일로 붙어 있음',
        severity: 'critical',
        discoveryPoints: 4,
        uxPrinciple: 'Error Prevention & Visual Hierarchy',
        explanation:
          '파괴적 초기화 버튼과 최종 확정 버튼이 동일한 시각적 무게로 나란히 배치되면 실수로 모든 선택을 날릴 위험이 큽니다.',
        fixOptions: [
          { id: 'f1', label: '예약 확정만 프라이머리 버튼으로 강조하고, 초기화는 약한 보조 링크로 분리 배치한다', quality: 'optimal' },
          { id: 'f2', label: '두 버튼 사이의 간격만 4px 넓힌다', quality: 'partial' },
          { id: 'f3', label: '초기화 버튼을 빨간색으로 키워 더 눈에 띄게 만든다', quality: 'wrong' },
        ],
      },
      {
        id: 'guest-stepper',
        areaLabel: '인원 수 조절 (+/-) 버튼',
        issueTitle: '모바일 터치 영역이 20px로 지나치게 작음',
        severity: 'minor',
        discoveryPoints: 2,
        uxPrinciple: 'Fitts’s Law — 최소 터치 타깃 44px',
        explanation:
          '20px 크기의 스테퍼 버튼은 모바일에서 오터치를 유발하지만, 화면 전체 전환을 막는 3대 치명 오류보다는 부차적입니다.',
        fixOptions: [
          { id: 'f1', label: '버튼 터치 영역을 최소 44×44px 이상으로 확장하고 간격을 확보한다', quality: 'optimal' },
          { id: 'f2', label: '아이콘 선만 더 굵게 바꾼다', quality: 'partial' },
          { id: 'f3', label: '인원 선택 기능을 아예 제거한다', quality: 'wrong' },
        ],
      },
      {
        id: 'date-ambiguous',
        areaLabel: '체크인 날짜 포맷 (05/06/26)',
        issueTitle: '월/일 구분이 모호한 숫자 표기',
        severity: 'minor',
        discoveryPoints: 2,
        uxPrinciple: 'Match Between System and the Real World',
        explanation:
          '05/06/26은 5월 6일인지 6월 5일인지 혼동될 수 있어 "2026년 5월 6일 (수)"처럼 명확한 표기가 바람직합니다.',
        fixOptions: [
          { id: 'f1', label: '월·일·요일이 명확히 드러나는 형식(예: 5월 6일 수)으로 표기한다', quality: 'optimal' },
          { id: 'f2', label: '구분자만 슬래시(/)에서 점(.)으로 바꾼다', quality: 'partial' },
          { id: 'f3', label: '유닉스 타임스탬프로 표시한다', quality: 'wrong' },
        ],
      },
      {
        id: 'room-subtitle',
        areaLabel: '객실 타입 영문 표기 (STUDIO SUITE)',
        issueTitle: '객실 등급 영문 표기 (정상 디자인 요소)',
        severity: 'none',
        discoveryPoints: 0,
        uxPrinciple: 'Aesthetic Choice (Non-Bug)',
        explanation:
          '호텔 업계에서 통용되는 객실명 표기이며 하단에 한글 설명이 함께 있어 사용성 문제가 아닙니다.',
        fixOptions: [
          { id: 'f1', label: '사용성 결함이 아니므로 현행 유지한다', quality: 'optimal' },
          { id: 'f2', label: '객실 이름을 숨기고 번호만 보여준다', quality: 'wrong' },
          { id: 'f3', label: '글자를 깜빡이는 애니메이션으로 바꾼다', quality: 'wrong' },
        ],
      },
    ],
  },
  {
    id: 'ux-signup',
    screenType: 'signup',
    screenTitle: '회원가입 화면',
    brandTitle: 'GRIDSPACE PRO',
    contextBrief: '디자이너용 SaaS 회원가입 화면입니다. 가입 완료를 가로막는 가장 치명적인 UX 문제 3개를 찾으세요.',
    hotspots: [
      {
        id: 'pw-hidden-rule',
        areaLabel: '비밀번호 입력 및 오류 상태',
        issueTitle: '복잡한 비밀번호 규칙을 사전에 안 알려주고 실패 시 입력값도 초기화됨',
        severity: 'critical',
        discoveryPoints: 4,
        uxPrinciple: 'Error Prevention & Constructive Validation',
        explanation:
          '사전 조건 안내 없이 제출 후 실패를 띄우고 입력 내용까지 지워버리면 사용자 좌절감이 극대화됩니다.',
        fixOptions: [
          { id: 'f1', label: '입력창 아래에 조건 체크리스트를 상시 표시하고 실시간 충족 여부를 피드백한다', quality: 'optimal' },
          { id: 'f2', label: '오류 팝업 문구만 더 친절한 어조로 수정한다', quality: 'partial' },
          { id: 'f3', label: '비밀번호 규칙을 더 복잡하게 늘린다', quality: 'wrong' },
        ],
      },
      {
        id: 'required-missing',
        areaLabel: '5개 프로필 입력 필드 그룹',
        issueTitle: '필수 항목과 선택 항목(회사명·포트폴리오 URL) 구분이 전혀 없음',
        severity: 'critical',
        discoveryPoints: 4,
        uxPrinciple: 'Clarity & Cognitive Load Reduction',
        explanation:
          '무엇이 필수인지 알 수 없어 사용자가 불필요한 정보까지 억지로 채우거나 빈칸 제출 오류를 겪게 됩니다.',
        fixOptions: [
          { id: 'f1', label: '필수 항목에 명확한 표시(* 또는 "필수")를 두고 선택 항목은 "(선택)"으로 명시한다', quality: 'optimal' },
          { id: 'f2', label: '모든 5개 항목을 무조건 필수 입력으로 강제한다', quality: 'wrong' },
          { id: 'f3', label: '페이지 최상단에 "일부 항목은 필수입니다"라고 적어둔다', quality: 'partial' },
        ],
      },
      {
        id: 'signup-cta-inverted',
        areaLabel: '하단 이전 / 가입 완료 버튼',
        issueTitle: '"가입 완료" 버튼이 비활성처럼 흐리고 "이전으로"가 주 버튼처럼 강조됨',
        severity: 'critical',
        discoveryPoints: 4,
        uxPrinciple: 'Signifiers & Primary Action Dominance',
        explanation:
          '주 목표 액션인 "가입 완료"가 흐린 테두리 버튼이고 이탈 액션인 "이전으로"가 솔리드 블랙이면 흐름이 역전됩니다.',
        fixOptions: [
          { id: 'f1', label: '"가입 완료"를 고대비 솔리드 주 버튼으로, "이전으로"를 저강조 보조 버튼으로 재배치한다', quality: 'optimal' },
          { id: 'f2', label: '두 버튼의 위치만 바꾸고 색상은 그대로 둔다', quality: 'partial' },
          { id: 'f3', label: '두 버튼 모두 연회색으로 통일해 미니멀함을 유지한다', quality: 'wrong' },
        ],
      },
      {
        id: 'bundled-consent',
        areaLabel: '약관 및 마케팅 일괄 동의 체크박스',
        issueTitle: '필수 약관과 선택 마케팅 수신 동의가 기본 체크 상태로 묶여 있음',
        severity: 'minor',
        discoveryPoints: 2,
        uxPrinciple: 'User Control & Ethical Consent',
        explanation:
          '필수 동의와 선택 마케팅 동의를 분리하지 않고 미리 체크해 두는 것은 신뢰를 저하시키는 다크 패턴입니다.',
        fixOptions: [
          { id: 'f1', label: '필수 약관과 선택 마케팅 동의를 분리하고 선택 항목은 기본 미체크로 둔다', quality: 'optimal' },
          { id: 'f2', label: '체크박스 글자만 조금 크게 키운다', quality: 'partial' },
          { id: 'f3', label: '체크박스 없이 가입 시 자동 동의되도록 숨긴다', quality: 'wrong' },
        ],
      },
      {
        id: 'generic-code-error',
        areaLabel: '상단 코드 오류 알림 (ERR_400)',
        issueTitle: '개발자용 에러 코드(ERR_400)만 노출되어 일반 사용자가 이해 불가',
        severity: 'minor',
        discoveryPoints: 2,
        uxPrinciple: 'Plain Language Error Messages',
        explanation:
          '시스템 내부 오류 코드 대신 사용자가 즉시 행동할 수 있는 자연어 안내를 제공해야 합니다.',
        fixOptions: [
          { id: 'f1', label: '기술 코드를 제거하고 무엇을 수정해야 하는지 쉬운 일상 언어로 안내한다', quality: 'optimal' },
          { id: 'f2', label: '에러 코드 옆에 고객센터 전화번호만 추가한다', quality: 'partial' },
          { id: 'f3', label: '오류 알림 자체를 화면에서 숨긴다', quality: 'wrong' },
        ],
      },
      {
        id: 'clean-divider',
        areaLabel: '소셜 계정 구분선 ("또는 이메일로 가입")',
        issueTitle: '명확한 섹션 구분선 (정상 UX 패턴)',
        severity: 'none',
        discoveryPoints: 0,
        uxPrinciple: 'Visual Grouping (Non-Bug)',
        explanation:
          '간편 가입과 이메일 가입 경로를 명확히 분리하는 표준 UX 패턴으로 결함이 아닙니다.',
        fixOptions: [
          { id: 'f1', label: '올바른 시각적 그룹핑이므로 유지한다', quality: 'optimal' },
          { id: 'f2', label: '구분선을 없애 모든 버튼을 한 줄에 섞는다', quality: 'wrong' },
          { id: 'f3', label: '구분선을 8px 두께의 형광선으로 바꾼다', quality: 'wrong' },
        ],
      },
    ],
  },
];

export interface BugSelection {
  hotspotId: string;
  fixId: string | null;
}

export function evaluateUxDebugging(
  scenario: UxDebugScenario,
  selections: BugSelection[]
) {
  const uniqueSelections = selections.slice(0, 3);
  let discoveryPts = 0;
  let fixPtsRaw = 0;
  let criticalFound = 0;
  let optimalFixCount = 0;

  uniqueSelections.forEach((sel) => {
    const hotspot = scenario.hotspots.find((h) => h.id === sel.hotspotId);
    if (!hotspot) return;

    discoveryPts += hotspot.discoveryPoints;
    if (hotspot.severity === 'critical') criticalFound++;

    if (sel.fixId) {
      const chosenFix = hotspot.fixOptions.find((f) => f.id === sel.fixId);
      if (chosenFix) {
        if (hotspot.severity === 'none') {
          // Picking a non-bug yields no fix credit
          fixPtsRaw += 0;
        } else if (chosenFix.quality === 'optimal') {
          fixPtsRaw += 8 / 3;
          optimalFixCount++;
        } else if (chosenFix.quality === 'partial') {
          fixPtsRaw += 4 / 3;
        }
      }
    }
  });

  const roundedDiscovery = Math.min(12, discoveryPts);
  const roundedFix = Math.min(8, Math.round(fixPtsRaw));
  const totalScore = Math.min(20, roundedDiscovery + roundedFix);

  return {
    score: totalScore,
    criticalFound,
    optimalFixCount,
    breakdown: [
      {
        label: '치명적 UX 결함 탐지',
        earned: roundedDiscovery,
        max: 12,
        note:
          criticalFound === 3
            ? '가장 심각한 3대 치명 결함을 빠짐없이 정확히 진단했습니다.'
            : `치명적 결함 3개 중 ${criticalFound}개를 찾아냈습니다. 우선순위가 높은 사용성 장벽에 집중해 보세요.`,
      },
      {
        label: '개선 전략 적절성',
        earned: roundedFix,
        max: 8,
        note:
          optimalFixCount === 3
            ? '발견한 문제들에 대해 UX 원칙에 부합하는 최적의 해결책을 제시했습니다.'
            : `최적 개선안 ${optimalFixCount}개를 선택했습니다. 근본적인 어포던스·가시성 해결이 핵심입니다.`,
      },
    ],
  };
}
