# Finance Agent - Task Checklist

## Phase 1: 프로젝트 세팅

- [x] Vite + React + TypeScript 프로젝트 초기화
- [x] TailwindCSS 설정
- [x] Zustand 설정
- [x] React Query (TanStack Query) 설정
- [x] PWA 기본 설정 (manifest.json, service worker)
- [x] 프로젝트 디렉토리 구조 생성
  - [x] components/cards/
  - [x] components/layout/
  - [x] components/ui/
  - [x] hooks/
  - [x] stores/
  - [x] services/mock/
  - [x] types/
  - [x] utils/
  - [x] pages/
  - [x] constants/
  - [x] styles/

---

## Phase 2: 기본 기능

### 라우팅 설정
- [ ] React Router 설치 및 설정
- [ ] 메인 페이지 라우트
- [ ] 설정 페이지 라우트
- [ ] 로그인 페이지 라우트

### 레이아웃 컴포넌트
- [ ] 헤더 컴포넌트 (로고, 알림 아이콘)
- [ ] 하단 네비게이션 컴포넌트
- [ ] 메인 레이아웃 컴포넌트

### 인증 시스템 (Mock)
- [ ] JWT 토큰 관리 유틸리티
- [ ] 로그인 API Mock
- [ ] 토큰 갱신 API Mock
- [ ] 인증 상태 Zustand 스토어
- [ ] 로그인 페이지 UI

### 페르소나 설정 화면
- [ ] 페르소나 선택 UI 컴포넌트
- [ ] 페르소나 상태 Zustand 스토어
- [ ] 페르소나 변경 API Mock
- [ ] 설정 페이지 UI

---

## Phase 3: 카드 시스템

### 카드 컴포넌트 기본 구조
- [ ] 카드 베이스 컴포넌트
- [ ] 카드 타입 정의 (TypeScript)
- [ ] 카드 API Mock 데이터

### 개별 카드 컴포넌트 개발
- [ ] C01: AI Agent 상태 카드
- [ ] C02: 경고/알림 배너
- [ ] C03: 자산 대시보드
- [ ] C04: 투자 추천 카드
- [ ] C05: 소비 분석 카드
- [ ] C06: 금융상품 안내
- [ ] C07: 목표 저축 카드
- [ ] C08: 계좌 요약 카드
- [ ] C09: 거래 내역 카드
- [ ] C10: 인사이트 카드

### 카드 렌더링 엔진
- [ ] 카드 목록 컴포넌트
- [ ] 페르소나별 카드 세트 정의
- [ ] 카드 렌더링 로직

### 동적 카드 배치 로직
- [ ] 카드 순서 결정 알고리즘
- [ ] 페르소나 기반 카드 필터링

---

## Phase 4: 고도화

### 행동 데이터 트래킹
- [ ] 클릭 이벤트 트래킹 훅
- [ ] 카드 인터랙션 API Mock
- [ ] 행동 데이터 기반 카드 재배치

### 카드 애니메이션
- [ ] 카드 등장 애니메이션
- [ ] 카드 전환 트랜지션
- [ ] 스크롤 애니메이션

### PWA 최적화
- [ ] 오프라인 지원
- [ ] 앱 아이콘 설정
- [ ] 스플래시 스크린

### 최종 QA
- [ ] Android Chrome 테스트
- [ ] iOS Safari 테스트
- [ ] 성능 최적화 (3초 이내 로딩)
- [ ] 반응형 UI 검증

---

## 디자인 시스템 적용

- [ ] Inter 폰트 적용
- [ ] 컬러 팔레트 TailwindCSS 설정
  - [ ] Primary Blue: #366DFE
  - [ ] Purple: #8B5CF6
  - [ ] Pink: #EC4899
  - [ ] Success Green: #10B981
  - [ ] Warning Red: #EF4444
  - [ ] Background: #F8FAFC
  - [ ] Card Background: #FFFFFF
  - [ ] Text Primary: #1E293B
  - [ ] Text Secondary: #64748B
- [ ] 라운드 카드 스타일 (border-radius: 16px)
- [ ] 그림자 효과 설정
- [ ] 그라데이션 배경 유틸리티

---

*최종 수정일: 2024년 12월*
