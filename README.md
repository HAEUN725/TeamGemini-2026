# DESIGN TIME MACHINE

내 디자인 감각은 몇 년도에 살고 있을까?  
1965년 스위스 그리드부터 2035년 사변적 미래까지, 12개의 시각적 디자인 시안을 비교해 나의 디자인 시대를 찾는 인터랙티브 웹 테스트입니다.

- **외부 API 키 불필요**: 모든 시안(17종)과 9개 시대 포스터(36종)가 정적 파일로 포함되어 실행 중 API 호출이 발생하지 않습니다.
- **정적 빌드 호환**: 상대 경로(`base: './'`)로 설정되어 로컬 실행, Netlify, Vercel, GitHub Pages 등 어디서나 바로 열 수 있습니다.

## 폴더 구조

```text
design-time-machine/
├── index.html                  # HTML 진입점 및 웹폰트 설정
├── package.json                # 실행/빌드 스크립트 및 의존성
├── vite.config.ts              # Vite 빌드 설정 (상대 경로 및 정적 자산 복사)
├── server.ts                   # 로컬/프로덕션 정적 서버
├── dist/                       # 빌드 결과물 (정적 호스팅에 바로 업로드 가능)
└── src/
    ├── App.tsx                 # 전체 화면 흐름 및 URL 공유 상태 관리
    ├── assets/
    │   ├── posters/            # 9개 시대 × 4종 전시 포스터 (총 36장)
    │   └── specimens/          # 1~4번 문항 전용 디자인 시안 (총 17장)
    ├── components/             # 랜딩, 퀴즈, 결과 화면 및 시대별 히어로 카드
    ├── data/                   # 시대 프로필(eras.ts), 문항(questions.ts), 정적 자산 매핑
    ├── hooks/                  # 세션별 랜덤 셔플 훅
    ├── types/                  # TypeScript 타입 정의
    └── utils/                  # 점수 계산(scoring.ts), 1080×1350 PNG 포스터 생성
```

## 다른 사람이 여는 방법

### 1. 링크로 바로 열기 (가장 간편)
- AI Studio 상단 또는 채팅의 **Publish / Share** 기능으로 배포 링크를 공유하면 별도 설치 없이 누구나 브라우저에서 바로 열 수 있습니다.

### 2. 빌드된 `dist/` 폴더만 정적 호스팅에 올리기
1. 프로젝트에서 `npm run build`를 실행해 `dist/` 폴더를 생성합니다.
2. `dist/` 폴더를 [Netlify Drop](https://app.netlify.com/drop), Vercel, 또는 GitHub Pages에 올리면 즉시 웹 주소가 생성됩니다.

### 3. 내 컴퓨터(로컬)에서 실행하기
Node.js 18 이상이 설치되어 있어야 합니다.

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하면 바로 열립니다.
