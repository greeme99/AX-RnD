# AX-R&D

AX-R&D는 전자제조기업의 연구개발(R&D) 프로젝트, 설계 산출물, 시험·검증 및 기준정보 연계를 관리하는 통합 연구개발 모듈이다.

## 구성 및 스택

| 항목 | 구성 |
|---|---|
| Backend API | `apps/api` (`:4080`, NestJS / PostgreSQL `axplatform`) |
| Frontend Web | `apps/web` (`:3007`, Next.js + TypeScript) |
| Workspace | pnpm workspace (`apps/*`, `packages/*`) |
| Master Sync | MDM 품목(`mdm_item_references`)·거래처(`mdm_partner_references`) 수신 및 회사코드 `AX` 표준 준수 |

## 실행 및 검증

```bash
# 의존성 설치 및 개발 서버 기동
pnpm install
pnpm dev

# 전체 빌드
pnpm build
```

통합 기동 시 `AX-EP/start-wsl-all.sh`에서 API(`:4080`)와 Web(`:3007`)을 함께 실행한다.
