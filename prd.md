# Finance Agent - Product Requirements Document

## 1. 프로젝트 개요

### 1.1 서비스명
**Finance Agent**

### 1.2 서비스 목적
금융사에게 제안할 때 보여주는 데모 앱으로, AI 기반 개인화된 금융 서비스 경험을 카드 UI를 통해 제공하는 PWA 애플리케이션

### 1.3 타겟 사용자
은행 앱을 사용하는 모든 사용자

### 1.4 경쟁사 분석
- **주요 경쟁사**: 신한 슈퍼쏠(Super SOL) 앱
- **차별점**: AI Agent 기반의 개인화된 금융 인사이트 제공

---

## 2. 사용자 페르소나

### 2.1 페르소나 분류 (5가지)

| ID | 페르소나 | 설명 |
|---|---------|------|
| P1 | 신규회원 + 자산분석 미동의 | 서비스 가입 직후, 자산 연동을 하지 않은 사용자 |
| P2 | 신규회원 + 자산분석 동의 | 서비스 가입 직후, 자산 연동을 완료한 사용자 |
| P3 | 기존회원 + 안정형 투자 성향 | 자산분석 동의한 기존 회원 중 안정적 투자를 선호하는 사용자 |
| P4 | 기존회원 + 공격형 투자 성향 | 자산분석 동의한 기존 회원 중 적극적 투자를 선호하는 사용자 |
| P5 | 기존회원 + 금융상품 보유자 | 자산분석 동의한 기존 회원 중 다양한 금융상품을 보유한 사용자 |

### 2.2 페르소나 설정 방식
- 사용자가 설정 화면에서 직접 페르소나 선택
- 선택된 페르소나에 따라 카드 구성이 동적으로 변경

---

## 3. 카드 시스템

### 3.1 카드 개요
- **현재 카드 수**: 약 10종
- **확장성**: 지속적으로 카드 종류 추가 예정
- **배치 방식**: 동적 순서 및 배치 (페르소나/행동 데이터 기반)

### 3.2 카드 유형

| 카드 ID | 카드명 | 설명 |
|--------|-------|------|
| C01 | AI Agent 상태 카드 | AI 에이전트 활성 상태 및 인사말 표시 |
| C02 | 경고/알림 배너 | 중요 알림 또는 경고 메시지 (빨간색 강조) |
| C03 | 자산 대시보드 | 총 자산 현황 및 증감 표시 |
| C04 | 투자 추천 카드 | AI 기반 투자 상품 추천 |
| C05 | 소비 분석 카드 | 월별/카테고리별 소비 패턴 분석 |
| C06 | 금융상품 안내 | 맞춤형 금융상품 정보 제공 |
| C07 | 목표 저축 카드 | 저축 목표 달성률 표시 |
| C08 | 계좌 요약 카드 | 연결된 계좌 잔액 요약 |
| C09 | 거래 내역 카드 | 최근 거래 내역 표시 |
| C10 | 인사이트 카드 | AI 분석 기반 금융 인사이트 |

### 3.3 카드 동작 원리
```
[페르소나 선택] → [기본 카드 세트 로드] → [행동 데이터 수집] → [카드 재배치/변경]
```

### 3.4 행동 데이터
- **주요 데이터**: 클릭 이벤트
- **반영 방식**:
  - 일부 실시간 반영
  - 일부 배치 처리 후 반영

---

## 4. 기술 스택

### 4.1 프론트엔드
| 기술 | 용도 |
|-----|------|
| React | UI 프레임워크 |
| TypeScript | 타입 안정성 |
| Zustand | 클라이언트 상태 관리 |
| React Query (TanStack Query) | 서버 상태 관리 |
| TailwindCSS | 스타일링 |
| Vite | 빌드 도구 |

### 4.2 PWA 설정
- **지원 플랫폼**: Android, iOS
- **요구사항**: 모바일 브라우저에서 정상 동작

### 4.3 인증
- **방식**: JWT 자체 인증
- **토큰 관리**: Access Token + Refresh Token

### 4.4 API 전략
- **개발 방식**: Mock-First Development
- **프로세스**: 프론트엔드에서 Mock API 정의 → 백엔드에서 동일 스펙으로 구현

---

## 5. 디자인 시스템

### 5.1 폰트
- **Primary Font**: Inter

### 5.2 컬러 팔레트
```
Primary Blue: #366DFE
Purple: #8B5CF6
Pink: #EC4899
Success Green: #10B981
Warning Red: #EF4444
Background: #F8FAFC
Card Background: #FFFFFF
Text Primary: #1E293B
Text Secondary: #64748B
```

### 5.3 디자인 리소스
- SVG 형태의 카드 디자인 제공
- 다크모드: 미지원

### 5.4 UI 패턴
- 라운드 카드 (border-radius: 16px)
- 그림자 효과 적용
- 아이콘 활용
- 그라데이션 배경 (일부 카드)

---

## 6. 프로젝트 구조

### 6.1 디렉토리 구조
```
finagen-front/
├── public/
│   ├── manifest.json
│   └── icons/
├── src/
│   ├── components/
│   │   ├── cards/           # 카드 컴포넌트
│   │   ├── layout/          # 레이아웃 컴포넌트
│   │   └── ui/              # 공통 UI 컴포넌트
│   ├── hooks/               # 커스텀 훅
│   ├── stores/              # Zustand 스토어
│   ├── services/            # API 서비스
│   │   └── mock/            # Mock 데이터
│   ├── types/               # TypeScript 타입
│   ├── utils/               # 유틸리티 함수
│   ├── pages/               # 페이지 컴포넌트
│   ├── constants/           # 상수 정의
│   └── styles/              # 글로벌 스타일
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

### 6.2 레포지토리
- **구조**: 단일 레포지토리 (Monorepo 아님)
- **배포**: 자체 서버 호스팅

### 6.3 테스트
- 데모 앱 특성상 테스트 생략

---

## 7. 핵심 기능 명세

### 7.1 메인 화면
- 헤더 (로고, 알림 아이콘)
- AI Agent 상태 표시
- 페르소나 기반 카드 목록
- 하단 네비게이션

### 7.2 설정 화면
- 페르소나 선택/변경
- 알림 설정
- 계정 정보

### 7.3 카드 시스템
- 카드 렌더링 엔진
- 동적 카드 정렬
- 카드별 인터랙션 처리
- 클릭 이벤트 트래킹

### 7.4 인증 플로우
```
[로그인] → [JWT 발급] → [토큰 저장] → [API 요청 시 토큰 첨부]
     ↓
[토큰 만료] → [Refresh Token으로 갱신] → [실패 시 로그아웃]
```

---

## 8. API 명세 (Mock)

### 8.1 인증 API
```typescript
// POST /api/auth/login
Request: { email: string, password: string }
Response: { accessToken: string, refreshToken: string, user: User }

// POST /api/auth/refresh
Request: { refreshToken: string }
Response: { accessToken: string }
```

### 8.2 사용자 API
```typescript
// GET /api/user/profile
Response: { id: string, name: string, persona: PersonaType, ... }

// PUT /api/user/persona
Request: { persona: PersonaType }
Response: { success: boolean }
```

### 8.3 카드 API
```typescript
// GET /api/cards
Query: { persona: PersonaType }
Response: { cards: Card[] }

// POST /api/cards/interaction
Request: { cardId: string, action: 'click' | 'view', timestamp: number }
Response: { success: boolean }
```

---

## 9. 개발 우선순위

### Phase 1: 프로젝트 세팅
1. Vite + React + TypeScript 프로젝트 초기화
2. TailwindCSS 설정
3. Zustand + React Query 설정
4. PWA 기본 설정
5. 프로젝트 구조 생성

### Phase 2: 기본 기능
1. 라우팅 설정
2. 레이아웃 컴포넌트
3. 인증 시스템 (Mock)
4. 페르소나 설정 화면

### Phase 3: 카드 시스템
1. 카드 컴포넌트 기본 구조
2. 개별 카드 컴포넌트 개발 (C01 ~ C10)
3. 카드 렌더링 엔진
4. 동적 카드 배치 로직

### Phase 4: 고도화
1. 행동 데이터 트래킹
2. 카드 애니메이션
3. PWA 최적화
4. 최종 QA

---

## 10. 비기능적 요구사항

### 10.1 성능
- 첫 화면 로딩: 3초 이내
- 카드 전환 애니메이션: 부드러운 트랜지션

### 10.2 호환성
- Chrome (Android)
- Safari (iOS)
- 최신 2개 버전 지원

### 10.3 접근성
- 기본적인 접근성 준수 (데모 앱 수준)

---

## 11. 부록

### 11.1 용어 정의
| 용어 | 정의 |
|-----|------|
| 페르소나 | 사용자 유형을 구분하는 분류 체계 |
| 카드 | 정보를 담는 UI 컴포넌트 단위 |
| 행동 데이터 | 사용자의 앱 내 활동 기록 |

### 11.2 참고 자료
- 경쟁사 앱: 신한 슈퍼쏠
- 디자인: SVG 카드 디자인 파일

---

*문서 버전: 1.0*
*최종 수정일: 2024년 12월*
