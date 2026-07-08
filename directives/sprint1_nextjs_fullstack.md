# Sprint 1 — Next.js 풀스택 전환 SOP

## 목적

HTML 프로토타입(`prototype/`)을 기반으로 AX Platform R&D 포탈의 **Sprint 1 MVP**를
Next.js(App Router) + NestJS + PostgreSQL(Prisma) 풀스택으로 전환한다.

## 입력

- `prototype/` — HTML/CSS/JS 화면 레퍼런스 (9개 화면, 디자인 토큰, MOCK 데이터)
- `개발문서/01_개발요구기능정의서_v2.md` — P1 기능 목록, RBAC 역할 정의
- `개발문서/02_화면정의서_v2.md` — 화면 레이아웃, 컴포넌트 규칙
- `개발문서/03_개발스택정의서_v2.md` — 기술 스택 확정 (Next.js + NestJS + PostgreSQL + MinIO)
- `개발문서/04_개발명세서_v2.md` — ERD, API 목록, 워크플로, 모듈 구조

## 완료 기준 (Definition of Done)

- [ ] Next.js App Router 프로젝트 초기화 (`src/app/`)
- [ ] 공통 레이아웃: `AppSidebar` + `TopHeader` + `DashboardShell`
- [ ] 대시보드 페이지: KPI 6카드 + 차트 2개 (Recharts)
- [ ] 과제 관리: 목록(`/projects`) + 상세(`/projects/[id]`) + 등록 모달
- [ ] 설계/기술문서: 목록 + 등록 (`/documents`)
- [ ] 승인원 결재함: 3단계 스텝 UI + 승인/반려 (`/approvals`)
- [ ] 시험/검증: 계획 + 결과 등록 (`/tests`)
- [ ] 변경 관리(ECR): 목록 + 등록 + 승인 (`/changes`)
- [ ] 이슈/리스크: 칸반 보드 (`/issues`)
- [ ] 시스템 관리: 역할/코드 (`/settings`)
- [ ] NestJS API 서버: `/api/v1` 엔드포인트 (Project, Document, Approval, Test, Change, Issue)
- [ ] PostgreSQL + Prisma: Sprint 1 핵심 6개 테이블 스키마 + 마이그레이션
- [ ] Docker Compose: next + nestjs + postgres + minio 서비스 구성
- [ ] `npm run dev` 로컬 실행 검증

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| Frontend | Next.js 14 (App Router) + TypeScript |
| UI | Tailwind CSS + shadcn/ui + Lucide Icons |
| Chart | Recharts |
| Backend | NestJS + TypeScript |
| ORM | Prisma |
| DB | PostgreSQL 16 |
| File | MinIO |
| Auth | NextAuth (Mock SSO — JWT) |
| Infra | Docker Compose |

## 디렉토리 구조 목표

```
R&D Portal/
├── apps/
│   ├── web/          ← Next.js (App Router)
│   └── api/          ← NestJS
├── packages/
│   └── db/           ← Prisma schema + migrations
├── docker-compose.yml
└── .env.example
```

## ERD (Sprint 1 핵심 6개 테이블)

```
project
  ├── project_stage (1:N)
  ├── document (1:N)
  │   └── approval_request (1:N)
  ├── test_plan (1:N)
  │   └── test_result (1:N)
  ├── change_request (1:N)
  └── issue (1:N)

공통: audit_log, user, role, attachment
```

## API 엔드포인트 목록

### Projects

- `GET /api/v1/projects` — 목록 (page, filter, sort)
- `POST /api/v1/projects` — 등록
- `GET /api/v1/projects/:id` — 상세
- `PATCH /api/v1/projects/:id` — 수정
- `POST /api/v1/projects/:id/stages` — 단계 추가

### Documents

- `GET /api/v1/documents`
- `POST /api/v1/documents`
- `GET /api/v1/documents/:id`
- `POST /api/v1/documents/:id/approval-requests` — 승인 상신

### Approvals

- `GET /api/v1/approval-requests`
- `POST /api/v1/approval-requests/:id/approve`
- `POST /api/v1/approval-requests/:id/reject`

### Tests

- `GET /api/v1/test-plans`
- `POST /api/v1/test-plans`
- `POST /api/v1/test-results`

### Changes

- `GET /api/v1/change-requests`
- `POST /api/v1/change-requests`
- `POST /api/v1/change-requests/:id/review`

### Issues

- `GET /api/v1/issues`
- `POST /api/v1/issues`
- `PATCH /api/v1/issues/:id/status`

## 실행 순서

1. `pnpm` 모노레포 초기화 (`pnpm-workspace.yaml`)
2. `apps/api` — NestJS 프로젝트 생성 + 모듈 스캐폴딩
3. `packages/db` — Prisma 스키마 작성 + `docker-compose up` + 마이그레이션
4. `apps/web` — Next.js 프로젝트 생성 + shadcn/ui 초기화
5. 공통 레이아웃 컴포넌트 구현 (Sidebar, Header, Shell)
6. 대시보드 페이지 → 과제 → 문서 → 승인 → 시험 → 변경 → 이슈 순으로 구현
7. 각 페이지에서 MOCK 데이터 → API 호출로 전환
8. `docker-compose up` 전체 스택 로컬 검증

## 에러 처리 (Self-Annealing)

- 빌드 오류 발생 시: 스택 트레이스 분석 → 즉시 수정 → 재실행
- DB 연결 실패: `.env` 확인 → Docker 컨테이너 상태 점검
- 타입 오류: Prisma 생성 타입 재활용, `zod` 스키마 정의 우선

## 산출물

- `apps/web/` — Next.js 풀스택 앱
- `apps/api/` — NestJS REST API
- `packages/db/prisma/schema.prisma` — DB 스키마
- `docker-compose.yml` — 로컬 실행 환경
- `.agents/memory/insights_log.md` — 구현 중 발견 인사이트 기록
