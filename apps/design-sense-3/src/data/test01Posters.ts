export interface PosterElementMeta {
  id: 'A' | 'B' | 'C' | 'D' | 'E';
  label: string; // Korean human description shown in selection choices
  shortTag: string; // Brief visual clue without spoiling saliency
  saliencyRank: 1 | 2 | 3 | 4 | 5;
  saliencyScore: number; // 0..100 estimated attention index
  anchorX: number; // SVG 360x480 coordinate for review callout marker
  anchorY: number;
  reason: string;
}

export interface PosterScenario {
  id: string;
  code: string;
  themeTitle: string;
  background: string;
  elements: PosterElementMeta[];
  modelNote: string;
}

export const TEST01_POSTERS: PosterScenario[] = [
  {
    id: 'poster-01',
    code: 'P-01',
    themeTitle: '색상 고립과 저대비 대형 타이포의 함정',
    background: '#F4F4F0',
    modelNote:
      '가장 큰 배경 타이포 "FORM"은 배경과 명도 차이가 미미해 후경으로 물러나며, 넓은 여백 속에 고립된 고채도 코발트 원형 마크가 가장 먼저 시선을 끌어당깁니다.',
    elements: [
      {
        id: 'A',
        label: '거대한 연회색 배경 타이포 (FORM)',
        shortTag: '배경 초대형 텍스트',
        saliencyRank: 4,
        saliencyScore: 46,
        anchorX: 180,
        anchorY: 132,
        reason: '크기는 가장 크지만 배경과의 명도 대비가 매우 낮아(1.3:1) 시선 흡인력이 약합니다.',
      },
      {
        id: 'B',
        label: '중앙 여백 속 코발트블루 원형 심볼',
        shortTag: '고립된 블루 원형',
        saliencyRank: 1,
        saliencyScore: 95,
        anchorX: 180,
        anchorY: 256,
        reason: '넓은 무채색 여백 한가운데 고립된 고채도 원형과 높은 대비로 1순위 주목도를 형성합니다.',
      },
      {
        id: 'C',
        label: '하단 굵은 블랙 전시 타이틀 (SEOUL ARCHIVE)',
        shortTag: '하단 굵은 블랙 제목',
        saliencyRank: 2,
        saliencyScore: 81,
        anchorX: 150,
        anchorY: 392,
        reason: '심볼 다음으로 강한 명도 대비(18:1)와 두꺼운 획 밀도로 시선이 자연스럽게 하강합니다.',
      },
      {
        id: 'D',
        label: '우상단 날짜 텍스트 (11.20 — 12.14)',
        shortTag: '우상단 날짜 표기',
        saliencyRank: 3,
        saliencyScore: 58,
        anchorX: 280,
        anchorY: 50,
        reason: '상단 진입 지점에 위치하지만 크기가 작아 중앙 심볼과 메인 타이틀 뒤에 인지됩니다.',
      },
      {
        id: 'E',
        label: '최하단 얇은 회색 장소 안내 문구',
        shortTag: '하단 미세 캡션',
        saliencyRank: 5,
        saliencyScore: 24,
        anchorX: 180,
        anchorY: 446,
        reason: '가장자리 배치, 작은 크기, 낮은 대비가 겹쳐 마지막에 읽힙니다.',
      },
    ],
  },
  {
    id: 'poster-02',
    code: 'P-02',
    themeTitle: '암전 배경 위 네온 라임 돌출 효과',
    background: '#111113',
    modelNote:
      '거대한 외곽선(스트로크) 숫자는 내부가 비어 시각적 질량이 가볍습니다. 반면 좌상단 광학 중심에 박힌 네온 라임 솔리드 배지가 압도적 휘도 대비로 1순위를 차지합니다.',
    elements: [
      {
        id: 'A',
        label: '배경 전체를 채운 얇은 외곽선 숫자 (03)',
        shortTag: '초대형 아웃라인 숫자',
        saliencyRank: 3,
        saliencyScore: 54,
        anchorX: 225,
        anchorY: 240,
        reason: '면적은 넓지만 얇은 저대비 외곽선이라 배경 텍스처로 인식됩니다.',
      },
      {
        id: 'B',
        label: '좌상단 네온 라임 사각 배지 (LIVE NOW)',
        shortTag: '좌상단 네온 라임 블록',
        saliencyRank: 1,
        saliencyScore: 96,
        anchorX: 108,
        anchorY: 106,
        reason: '어두운 배경 위 최고 휘도 색채 돌출 + 좌상단 Z패턴 시작점이 결합되어 1순위입니다.',
      },
      {
        id: 'C',
        label: '중앙 하단 순백색 볼드 타이틀 (SOUND LAB)',
        shortTag: '화이트 굵은 타이틀',
        saliencyRank: 2,
        saliencyScore: 84,
        anchorX: 160,
        anchorY: 326,
        reason: '순백색 고대비와 넓은 타이포 밀도가 두 번째 시각적 정박점을 만듭니다.',
      },
      {
        id: 'D',
        label: '우하단 얇은 화이트 라인 QR 패턴 블록',
        shortTag: '우하단 미니 그래픽',
        saliencyRank: 4,
        saliencyScore: 41,
        anchorX: 294,
        anchorY: 418,
        reason: '주변부 모서리에 작게 위치해 보조 요소로 읽힙니다.',
      },
      {
        id: 'E',
        label: '상단 우측 다크그레이 회차 정보',
        shortTag: '상단 어두운 메타정보',
        saliencyRank: 5,
        saliencyScore: 22,
        anchorX: 278,
        anchorY: 48,
        reason: '배경과 유사한 저명도 회색으로 의도적으로 시선을 양보했습니다.',
      },
    ],
  },
  {
    id: 'poster-03',
    code: 'P-03',
    themeTitle: '시선 유도선(Leading Lines)의 수렴점',
    background: '#FFFFFF',
    modelNote:
      '사선으로 뻗은 얇은 그리드 선들이 화면 상단 우측의 강렬한 버밀리온 레드 타깃 포인트로 수렴하면서, 좌측의 큰 텍스트보다 먼저 시선을 끌어당깁니다.',
    elements: [
      {
        id: 'A',
        label: '사선이 모이는 버밀리온 레드 원형 타깃',
        shortTag: '강렬한 레드 수렴점',
        saliencyRank: 1,
        saliencyScore: 94,
        anchorX: 256,
        anchorY: 144,
        reason: '방사형 유도선의 도착점이자 포스터 유일의 고채도 난색 포인트로 즉각 시선을 모읍니다.',
      },
      {
        id: 'B',
        label: '좌측 중단 굵은 블랙 헤드라인 (AXIS)',
        shortTag: '좌측 굵은 블랙 단어',
        saliencyRank: 2,
        saliencyScore: 82,
        anchorX: 112,
        anchorY: 274,
        reason: '수렴점 확인 직후 강한 흑백 대비와 묵직한 타이포 질량으로 시선이 이동합니다.',
      },
      {
        id: 'C',
        label: '배경을 가로지르는 연한 사선 그리드 구조',
        shortTag: '배경 사선 패턴',
        saliencyRank: 4,
        saliencyScore: 39,
        anchorX: 140,
        anchorY: 140,
        reason: '시선을 이동시키는 통로 역할을 하며 자체 주목도는 낮게 설계되었습니다.',
      },
      {
        id: 'D',
        label: '하단 2단 전시 요약 본문 블록',
        shortTag: '하단 본문 텍스트',
        saliencyRank: 3,
        saliencyScore: 52,
        anchorX: 180,
        anchorY: 388,
        reason: '중간 대비와 정보 밀도로 헤드라인 다음에 읽히는 독서 구간입니다.',
      },
      {
        id: 'E',
        label: '최상단 좌측 얇은 영문 부제',
        shortTag: '좌상단 작은 라벨',
        saliencyRank: 5,
        saliencyScore: 28,
        anchorX: 84,
        anchorY: 42,
        reason: '10px급 극소 타이포로 보조 캡션 역할을 수행합니다.',
      },
    ],
  },
  {
    id: 'poster-04',
    code: 'P-04',
    themeTitle: '반전된 흑백 띠(Inverted Strip)의 위력',
    background: '#ECEAE4',
    modelNote:
      '상단의 큰 세리프 문자는 획이 가늘고 부드러운 톤이지만, 화면을 가로지르는 솔리드 블랙 반전 바 안의 선명한 흰 글씨가 극단적인 명도 대비로 먼저 포착됩니다.',
    elements: [
      {
        id: 'A',
        label: '상단 대형 얇은 회색 타이틀 (MODULAR)',
        shortTag: '상단 대형 가는 타이포',
        saliencyRank: 3,
        saliencyScore: 61,
        anchorX: 180,
        anchorY: 112,
        reason: '가로 폭은 넓지만 가는 획(Thin)과 중간 회색 톤으로 시각적 무게가 분산됩니다.',
      },
      {
        id: 'B',
        label: '중앙 솔리드 블랙 반전 띠 (OPEN CALL)',
        shortTag: '중앙 흑백 반전 바',
        saliencyRank: 1,
        saliencyScore: 95,
        anchorX: 180,
        anchorY: 242,
        reason: '전체 면에서 가장 높은 흑백 반전 대비와 수평 분할 구조가 시선을 즉시 고정합니다.',
      },
      {
        id: 'C',
        label: '하단 좌측 코발트블루 숫자 (26)',
        shortTag: '하단 블루 큰 숫자',
        saliencyRank: 2,
        saliencyScore: 80,
        anchorX: 96,
        anchorY: 374,
        reason: '유일한 유채색 대형 기하 요소로 반전 띠 직후 강하게 시선을 당깁니다.',
      },
      {
        id: 'D',
        label: '하단 우측 일정 및 장소 리스트',
        shortTag: '하단 우측 메타 목록',
        saliencyRank: 4,
        saliencyScore: 44,
        anchorX: 244,
        anchorY: 374,
        reason: '숫자 26의 우측 보조 정보로 순차 독해됩니다.',
      },
      {
        id: 'E',
        label: '상단 테두리 극세선 보더 장식',
        shortTag: '외곽 얇은 테두리',
        saliencyRank: 5,
        saliencyScore: 18,
        anchorX: 180,
        anchorY: 28,
        reason: '프레임 마감 역할만 수행하며 주목도가 가장 낮습니다.',
      },
    ],
  },
  {
    id: 'poster-05',
    code: 'P-05',
    themeTitle: '파스텔 대형 도형 vs 고대비 핵심 수치',
    background: '#FAF9F6',
    modelNote:
      '화면 절반을 차지하는 파스텔 아치 도형은 저대비 배경으로 작용합니다. 아치 중앙을 가로지르는 초고대비 블랙 티켓 가격 "FREE"와 네온 언더라인이 시선을 선점합니다.',
    elements: [
      {
        id: 'A',
        label: '화면 중앙 대형 연베이지 아치 도형',
        shortTag: '배경 대형 파스텔 아치',
        saliencyRank: 4,
        saliencyScore: 45,
        anchorX: 180,
        anchorY: 165,
        reason: '면적이 가장 크지만 배경과 명도 차가 1.25:1로 낮아 무대 배경으로 기능합니다.',
      },
      {
        id: 'B',
        label: '중앙 고대비 블랙 키워드 + 라임 밑줄 (FREE)',
        shortTag: '중앙 고대비 키워드',
        saliencyRank: 1,
        saliencyScore: 94,
        anchorX: 180,
        anchorY: 238,
        reason: '아치 내부의 완벽한 프레임 효과 + 최고 명도 대비 + 형광 라임 액센트가 집중됩니다.',
      },
      {
        id: 'C',
        label: '상단 블랙 산세리프 행사명 (TYPE FEST)',
        shortTag: '상단 굵은 행사명',
        saliencyRank: 2,
        saliencyScore: 79,
        anchorX: 180,
        anchorY: 78,
        reason: '상단 중심축에 자리한 굵은 흑색 타이틀이 두 번째 시선 지점을 형성합니다.',
      },
      {
        id: 'D',
        label: '하단 중앙 다크그레이 신청 안내 버튼 박스',
        shortTag: '하단 작은 버튼',
        saliencyRank: 3,
        saliencyScore: 60,
        anchorX: 180,
        anchorY: 392,
        reason: '하단 마무리 CTA로 시선 흐름의 세 번째 지점에 위치합니다.',
      },
      {
        id: 'E',
        label: '좌우 여백의 세로 미세 날짜 표기',
        shortTag: '측면 세로 작은 글씨',
        saliencyRank: 5,
        saliencyScore: 21,
        anchorX: 32,
        anchorY: 240,
        reason: '회전된 미세 텍스트는 인지 비용이 높아 가장 늦게 읽힙니다.',
      },
    ],
  },
  {
    id: 'poster-06',
    code: 'P-06',
    themeTitle: '네거티브 스페이스 섬(Negative Space Island)',
    background: '#F7F7F5',
    modelNote:
      '하단에 정보가 빽빽이 몰려 있는 반면, 상단 60%의 광활한 백색 공간 속에 단 하나의 강렬한 오렌지 사각 마크가 떠 있어 시선을 단번에 장악합니다.',
    elements: [
      {
        id: 'A',
        label: '상단 넓은 여백 속 고립된 오렌지 정사각형',
        shortTag: '상단 고립 오렌지 블록',
        saliencyRank: 1,
        saliencyScore: 97,
        anchorX: 180,
        anchorY: 148,
        reason: '극단적인 여백 고립(Isolation Effect)과 강렬한 채도 대비로 0.2초 내 시선을 사로잡습니다.',
      },
      {
        id: 'B',
        label: '하단 밀집 영역의 굵은 블랙 제목 (VOID SPACE)',
        shortTag: '하단 굵은 타이틀',
        saliencyRank: 2,
        saliencyScore: 83,
        anchorX: 180,
        anchorY: 342,
        reason: '상단 여백을 지나 시선이 하단 정보 덩어리에 닿을 때 가장 먼저 읽히는 고대비 헤드라인입니다.',
      },
      {
        id: 'C',
        label: '하단 밀집 영역의 3단 회색 설명 텍스트',
        shortTag: '하단 3단 본문',
        saliencyRank: 3,
        saliencyScore: 53,
        anchorX: 180,
        anchorY: 408,
        reason: '제목 바로 아래 배치된 밀도 높은 본문입니다.',
      },
      {
        id: 'D',
        label: '우상단 얇은 회색 연도 표기 (2026)',
        shortTag: '우상단 연한 연도',
        saliencyRank: 4,
        saliencyScore: 34,
        anchorX: 306,
        anchorY: 46,
        reason: '구석에 배치된 저대비 작은 텍스트입니다.',
      },
      {
        id: 'E',
        label: '최하단 얇은 구분선과 주최 로고',
        shortTag: '최하단 주최 표기',
        saliencyRank: 5,
        saliencyScore: 20,
        anchorX: 180,
        anchorY: 454,
        reason: '가장자리 푸터 정보로 주목도가 최저입니다.',
      },
    ],
  },
  {
    id: 'poster-07',
    code: 'P-07',
    themeTitle: '스위스 그리드의 비대칭 대각 긴장감',
    background: '#16181D',
    modelNote:
      '어두운 슬레이트 그리드 위에서 좌하단으로 과감히 쏠린 초대형 순백색 숫자 "09"가 가장 강한 면적·휘도 대비를 만들고, 곧바로 우상단 코발트 블루 태그로 대각선 시선 이동이 일어납니다.',
    elements: [
      {
        id: 'A',
        label: '좌하단 초대형 순백색 숫자 (09)',
        shortTag: '좌하단 대형 화이트 숫자',
        saliencyRank: 1,
        saliencyScore: 93,
        anchorX: 122,
        anchorY: 360,
        reason: '어두운 배경 위 압도적인 순백색 면적 질량과 고대비로 첫 시선을 고정합니다.',
      },
      {
        id: 'B',
        label: '우상단 밝은 블루 사각 태그 (UX LAB)',
        shortTag: '우상단 블루 태그',
        saliencyRank: 2,
        saliencyScore: 84,
        anchorX: 256,
        anchorY: 94,
        reason: '대각선 반대편에서 강렬한 유채색 대비로 시선의 균형추(Counterweight) 역할을 합니다.',
      },
      {
        id: 'C',
        label: '좌상단 중간 회색 영문 행사명 (SWISS GRID)',
        shortTag: '좌상단 회색 타이틀',
        saliencyRank: 3,
        saliencyScore: 63,
        anchorX: 108,
        anchorY: 96,
        reason: '좌상단 위치 이점이 있으나 명도를 낮춰 09와 블루 태그보다 한 단계 물러납니다.',
      },
      {
        id: 'D',
        label: '우하단 얇은 화이트 연사 목록',
        shortTag: '우하단 연사 텍스트',
        saliencyRank: 4,
        saliencyScore: 43,
        anchorX: 264,
        anchorY: 392,
        reason: '작은 크기의 상세 정보 영역입니다.',
      },
      {
        id: 'E',
        label: '배경의 미세한 6칼럼 그리드 선',
        shortTag: '배경 미세 그리드',
        saliencyRank: 5,
        saliencyScore: 16,
        anchorX: 180,
        anchorY: 224,
        reason: '구조적 질서를 위한 극저대비 보조선입니다.',
      },
    ],
  },
  {
    id: 'poster-08',
    code: 'P-08',
    themeTitle: '기울어진 형광 스티커의 방향성 파괴',
    background: '#FFFFFF',
    modelNote:
      '수직·수평으로 완벽히 정렬된 흑백 패턴과 그리드 속에서 유일하게 -11° 기울어진 네온 라임 띠가 방향성 대비(Orientation Pop-out)를 일으켜 시선을 즉각 가로챕니다.',
    elements: [
      {
        id: 'A',
        label: '배경의 균일한 연회색 수직 스트라이프',
        shortTag: '배경 수직 줄무늬',
        saliencyRank: 4,
        saliencyScore: 36,
        anchorX: 180,
        anchorY: 160,
        reason: '반복적·균질한 패턴은 시각 피질이 배경으로 빠르게 습관화(Habituation)합니다.',
      },
      {
        id: 'B',
        label: '중앙에 -11° 기울어진 네온 라임 띠 (D-DAY)',
        shortTag: '기울어진 네온 라임 띠',
        saliencyRank: 1,
        saliencyScore: 96,
        anchorX: 180,
        anchorY: 248,
        reason: '정렬 축을 깨는 대각선 방향성 돌출과 형광 색채 대비가 동시에 작동해 1순위입니다.',
      },
      {
        id: 'C',
        label: '상단 굵은 블랙 헤드라인 (BREAK GRID)',
        shortTag: '상단 굵은 블랙 타이틀',
        saliencyRank: 2,
        saliencyScore: 82,
        anchorX: 180,
        anchorY: 82,
        reason: '기울어진 띠 다음으로 가장 높은 흑백 명도 대비와 큰 글자 크기를 가집니다.',
      },
      {
        id: 'D',
        label: '하단 블랙 테두리 시간표 박스',
        shortTag: '하단 선형 시간표',
        saliencyRank: 3,
        saliencyScore: 57,
        anchorX: 180,
        anchorY: 392,
        reason: '선명한 윤곽선으로 묶인 하단 정보 영역입니다.',
      },
      {
        id: 'E',
        label: '우하단 극소 크레딧 문구',
        shortTag: '우하단 작은 크레딧',
        saliencyRank: 5,
        saliencyScore: 19,
        anchorX: 288,
        anchorY: 456,
        reason: '시선 경로 끝단에 위치한 미세 캡션입니다.',
      },
    ],
  },
  {
    id: 'poster-09',
    code: 'P-09',
    themeTitle: '실루엣 질량과 내부 눈동자(Focal Core) 효과',
    background: '#F2F2F0',
    modelNote:
      '화면 중앙의 묵직한 블랙 원형 덩어리와 그 중심의 선명한 백색 기하 심볼이 강력한 동심원 집중 효과를 형성해, 상단 대형 윤곽선 글자보다 훨씬 먼저 시선을 포획합니다.',
    elements: [
      {
        id: 'A',
        label: '상단 대형 윤곽선 타이포 (OPTIC)',
        shortTag: '상단 큰 윤곽선 글자',
        saliencyRank: 3,
        saliencyScore: 60,
        anchorX: 180,
        anchorY: 80,
        reason: '크기는 크지만 속이 빈 얇은 윤곽선이라 솔리드 블랙 질량에 비해 무게가 약합니다.',
      },
      {
        id: 'B',
        label: '중앙 솔리드 블랙 원형 + 내부 백색 마크',
        shortTag: '중앙 블랙 원형 심볼',
        saliencyRank: 1,
        saliencyScore: 95,
        anchorX: 180,
        anchorY: 236,
        reason: '높은 형태 폐쇄성(Closure)과 최고 명도 대비가 화면 정중앙에서 시선을 강력히 고정합니다.',
      },
      {
        id: 'C',
        label: '하단 코발트블루 굵은 전시명 (VISION 09)',
        shortTag: '하단 블루 굵은 제목',
        saliencyRank: 2,
        saliencyScore: 81,
        anchorX: 180,
        anchorY: 386,
        reason: '중앙 심볼 바로 아래에서 채도와 굵기로 두 번째 시선을 자연스럽게 이어받습니다.',
      },
      {
        id: 'D',
        label: '좌우 대칭의 작은 블랙 십자(+) 기호',
        shortTag: '좌우 등록 십자 마크',
        saliencyRank: 4,
        saliencyScore: 37,
        anchorX: 46,
        anchorY: 236,
        reason: '프레임 균형을 잡는 소형 보조 기호입니다.',
      },
      {
        id: 'E',
        label: '최하단 회색 티켓 링크 주소',
        shortTag: '하단 작은 URL 텍스트',
        saliencyRank: 5,
        saliencyScore: 22,
        anchorX: 180,
        anchorY: 446,
        reason: '가장 낮은 대비와 작은 크기의 말미 정보입니다.',
      },
    ],
  },
  {
    id: 'poster-10',
    code: 'P-10',
    themeTitle: '상단 좌측 앵커 vs 하단 대형 그래픽',
    background: '#0D0E12',
    modelNote:
      '하단의 거대한 딥블루 기하 그래픽은 배경과 명도 차이가 적어 은은한 분위기를 담당합니다. 반면 좌상단 황금분할 지점에 배치된 순백색 굵은 타이틀과 우측 강렬한 레드 원이 1·2순위를 형성합니다.',
    elements: [
      {
        id: 'A',
        label: '하단 절반을 덮는 딥블루 기하 웨이브',
        shortTag: '하단 어두운 블루 그래픽',
        saliencyRank: 4,
        saliencyScore: 44,
        anchorX: 180,
        anchorY: 374,
        reason: '면적은 가장 크지만 흑색 배경과의 휘도 차이가 작아 배경 레이어로 작용합니다.',
      },
      {
        id: 'B',
        label: '좌상단 순백색 초굵은 타이틀 (SHIFT)',
        shortTag: '좌상단 순백색 타이틀',
        saliencyRank: 1,
        saliencyScore: 93,
        anchorX: 136,
        anchorY: 118,
        reason: '가장 높은 명도 대비(19:1) + 좌상단 시선 진입점 + 굵은 타이포 질량이 결합되었습니다.',
      },
      {
        id: 'C',
        label: '중단 우측 강렬한 크림슨 레드 원형 배지',
        shortTag: '중단 우측 레드 원',
        saliencyRank: 2,
        saliencyScore: 86,
        anchorX: 274,
        anchorY: 222,
        reason: '차갑고 어두운 블루-블랙 화면에서 유일한 고채도 난색 포인트로 2순위 시선을 당깁니다.',
      },
      {
        id: 'D',
        label: '하단 좌측 화이트 날짜/장소 요약',
        shortTag: '하단 좌측 메타 텍스트',
        saliencyRank: 3,
        saliencyScore: 55,
        anchorX: 108,
        anchorY: 422,
        reason: '하단 그래픽 위 선명한 백색으로 보조 정보를 전달합니다.',
      },
      {
        id: 'E',
        label: '우상단 어두운 슬레이트 에디션 번호',
        shortTag: '우상단 연한 번호',
        saliencyRank: 5,
        saliencyScore: 21,
        anchorX: 296,
        anchorY: 52,
        reason: '배경에 묻히는 낮은 대비의 장식 메타데이터입니다.',
      },
    ],
  },
];

export function scoreTest01(
  poster: PosterScenario,
  pickFirstId: PosterElementMeta['id'],
  pickSecondId: PosterElementMeta['id']
) {
  const firstEl = poster.elements.find((e) => e.id === pickFirstId)!;
  const secondEl = poster.elements.find((e) => e.id === pickSecondId)!;
  const rank1El = poster.elements.find((e) => e.saliencyRank === 1)!;
  const rank2El = poster.elements.find((e) => e.saliencyRank === 2)!;

  // 1st pick scoring (max 11 pts)
  let firstPts = 0;
  let firstNote = '';
  if (firstEl.saliencyRank === 1) {
    firstPts = 11;
    firstNote = `1순위 추정 요소(${rank1El.shortTag})를 정확히 포착했습니다.`;
  } else if (firstEl.saliencyRank === 2) {
    firstPts = 6;
    firstNote = `2순위 요소를 1순위로 선택했습니다. 실제 최우선 요소는 "${rank1El.shortTag}"입니다.`;
  } else if (firstEl.saliencyRank === 3) {
    firstPts = 2;
    firstNote = `3순위 요소를 선택했습니다. 크기보다 대비·고립 효과를 함께 살펴보세요.`;
  } else {
    firstPts = 0;
    firstNote = `저주목 요소(${firstEl.saliencyRank}순위)를 1순위로 선택했습니다.`;
  }

  // 2nd pick scoring (max 9 pts)
  let secondPts = 0;
  let secondNote = '';
  if (secondEl.saliencyRank === 2) {
    secondPts = 9;
    secondNote = `2순위 추정 요소(${rank2El.shortTag})까지 정확히 판별했습니다.`;
  } else if (secondEl.saliencyRank === 1) {
    secondPts = 6;
    secondNote = `1·2순위 순서를 서로 바꿨지만 핵심 시선 2개는 모두 찾아냈습니다.`;
  } else if (secondEl.saliencyRank === 3) {
    secondPts = 4;
    secondNote = `3순위 요소를 선택해 근접한 시각 흐름을 읽었습니다.`;
  } else {
    secondPts = 1;
    secondNote = `시선 흐름상 후순위(${secondEl.saliencyRank}순위) 요소를 선택했습니다.`;
  }

  const total = firstPts + secondPts;
  return {
    score: total,
    breakdown: [
      { label: '1순위 시선 예측', earned: firstPts, max: 11, note: firstNote },
      { label: '2순위 시선 흐름', earned: secondPts, max: 9, note: secondNote },
    ],
  };
}
