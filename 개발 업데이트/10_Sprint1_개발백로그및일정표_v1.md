# 10_Sprint1_개발백로그및일정표_v1

## 문서 목적
본 문서는 `R&D_PLM Portal`의 Sprint 1 개발 착수를 위해,
기존 v3 기준 문서(요구사항, 화면정의, 스택, 명세, 마스터플랜, API, DB, 백엔드, 프론트 구조)를 기반으로
실제 작업 배분이 가능한 수준의 **개발 백로그 + 일정표 + 역할 분담표**를 정의한다.

Sprint 1의 목적은 아래 한 문장으로 요약된다.

> **과제 → 문서 → 승인 → 시험 → 변경 → 이슈 → 대시보드/감사로그**의 P1 핵심 흐름이 실제로 끝까지 동작하도록 만드는 것

---

## 1. Sprint 1 범위

## 1.1 Sprint 1A (공통 기반)
- 로그인/인증
- 권한/메뉴 접근
- 공통코드
- 공통 레이아웃
- 파일 업로드 공통 모듈
- 첨부 공통 모듈
- 감사로그 구조
- 대시보드 골격

## 1.2 Sprint 1B (핵심 운영 흐름)
- 과제
- 과제 단계
- 문서
- 승인
- 시험
- 변경
- 이슈
- 대시보드 연동

## 1.3 이번 Sprint에 하지 않는 것
- ERP/PLM/SSO 연동
- AI/챗봇/예측
- 벡터 검색
- 고급 BI/경영지표
- BOM/Partlist 비교
- 자원 최적화 분석

---

## 2. Sprint 1 성공 기준

Sprint 1 완료의 기준은 아래 대표 시나리오가 성공하는 것이다.

1. 신규 과제를 생성한다.
2. 과제 단계 정보를 등록한다.
3. 설계/기술 문서를 등록한다.
4. 승인 요청을 생성하고 상신한다.
5. 승인 반려 후 재상신한다.
6. 시험 계획과 결과를 등록한다.
7. 변경 요청을 생성하고 승인한다.
8. 이슈를 등록하고 종료한다.
9. 대시보드 KPI에 반영된다.
10. 감사로그에서 주요 이력을 확인할 수 있다.

---

## 3. 팀 역할 정의

| 역할 | 주요 책임 |
|---|---|
| PM/기획 | 우선순위 관리, 요구사항 확정, 검수 |
| 백엔드 개발 | API, 상태 변경 로직, 권한, DB 연동 |
| 프론트엔드 개발 | 화면/라우트/컴포넌트 구현, API 연동 |
| UI/디자인 | 공통 레이아웃, 화면 일관성, 디자인 검수 |
| QA | 시나리오 테스트, 예외/권한 검증 |
| DBA/아키텍트(겸임 가능) | ERD/인덱스/마이그레이션 점검 |

---

## 4. Sprint 1 작업 분해 구조 (WBS)

### 4.1 Epic 구조
- EPIC-1: 공통 기반
- EPIC-2: 인증/권한
- EPIC-3: 과제/단계
- EPIC-4: 문서/첨부
- EPIC-5: 승인
- EPIC-6: 시험
- EPIC-7: 변경
- EPIC-8: 이슈
- EPIC-9: 대시보드/감사로그
- EPIC-10: 통합 테스트/UAT

---

## 5. Sprint 1 백로그 상세표

| 작업ID | Epic | 작업명 | 구분 | Priority | 담당 | 선행조건 | 산출물 | 완료기준 |
|---|---|---|---|---|---|---|---|---|
| S1-001 | EPIC-1 | 저장소/브랜치 초기화 | 공통 | P1 | 백엔드/프론트 | 없음 | repo 구조 | main/develop/feature 규칙 생성 |
| S1-002 | EPIC-1 | 환경변수/설정 구조 생성 | 공통 | P1 | 백엔드 | S1-001 | env config | dev 환경 실행 가능 |
| S1-003 | EPIC-1 | 공통 디자인 토큰 반영 | UI | P1 | 프론트/UI | S1-001 | theme/config | 공통 색상/간격 적용 |
| S1-004 | EPIC-1 | Protected Layout 구현 | 프론트 | P1 | 프론트 | S1-003 | Sidebar/Header/Layout | 로그인 후 레이아웃 표시 |
| S1-005 | EPIC-1 | 공통 DataTable/StatusBadge/ConfirmDialog 구현 | 프론트 | P1 | 프론트 | S1-004 | 공통 컴포넌트 | 목록/상태/확인창 재사용 가능 |
| S1-006 | EPIC-1 | PostgreSQL/ORM 초기 세팅 | 백엔드 | P1 | 백엔드/DBA | S1-002 | DB 연결 | 마이그레이션 실행 가능 |
| S1-007 | EPIC-1 | 공통 에러응답/예외필터 적용 | 백엔드 | P1 | 백엔드 | S1-002 | exception filter | 표준 에러 응답 확인 |
| S1-008 | EPIC-1 | Swagger/OpenAPI 기본 설정 | 백엔드 | P1 | 백엔드 | S1-002 | swagger route | API 문서 접근 가능 |

| S1-009 | EPIC-2 | auth 모듈 구현 | 백엔드 | P1 | 백엔드 | S1-006 | login API | 로그인/토큰 발급 가능 |
| S1-010 | EPIC-2 | users/roles/common-codes 조회 API | 백엔드 | P1 | 백엔드 | S1-006 | 조회 API | 사용자/역할/코드 조회 가능 |
| S1-011 | EPIC-2 | 로그인 화면 구현 | 프론트 | P1 | 프론트 | S1-009 | /login | 로그인 성공/실패 처리 |
| S1-012 | EPIC-2 | 권한 기반 메뉴 제어 | 프론트 | P1 | 프론트 | S1-010,S1-011 | menu guard | 권한별 메뉴 노출 제어 |

| S1-013 | EPIC-3 | project 테이블/마이그레이션 생성 | 백엔드 | P1 | 백엔드/DBA | S1-006 | migration | project 테이블 생성 |
| S1-014 | EPIC-3 | project API 구현 | 백엔드 | P1 | 백엔드 | S1-013 | /projects API | 목록/상세/생성/수정 가능 |
| S1-015 | EPIC-3 | project_stage 테이블/마이그레이션 생성 | 백엔드 | P1 | 백엔드/DBA | S1-013 | migration | stage 테이블 생성 |
| S1-016 | EPIC-3 | project_stage API 구현 | 백엔드 | P1 | 백엔드 | S1-015 | stage API | 단계 등록/수정/완료 가능 |
| S1-017 | EPIC-3 | 과제 목록 화면 구현 | 프론트 | P1 | 프론트 | S1-014,S1-005 | /projects | 목록/필터/상세 이동 가능 |
| S1-018 | EPIC-3 | 과제 등록/상세 화면 구현 | 프론트 | P1 | 프론트 | S1-014,S1-016 | /projects/new, /projects/[id] | 생성/상세/단계탭 동작 |

| S1-019 | EPIC-4 | document/document_link 테이블 생성 | 백엔드 | P1 | 백엔드/DBA | S1-013 | migration | 문서 테이블 생성 |
| S1-020 | EPIC-4 | files/attachments 모듈 구현 | 백엔드 | P1 | 백엔드 | S1-006 | upload API | 업로드/다운로드 가능 |
| S1-021 | EPIC-4 | document API 구현 | 백엔드 | P1 | 백엔드 | S1-019,S1-020 | /documents API | 문서 생성/조회/수정/버전 가능 |
| S1-022 | EPIC-4 | 문서 목록/상세 화면 구현 | 프론트 | P1 | 프론트 | S1-021,S1-020 | /documents | 문서 목록/상세/업로드 가능 |

| S1-023 | EPIC-5 | approval_request/approval_step 테이블 생성 | 백엔드 | P1 | 백엔드/DBA | S1-013 | migration | 승인 테이블 생성 |
| S1-024 | EPIC-5 | approval workflow 서비스 구현 | 백엔드 | P1 | 백엔드 | S1-023 | workflow service | submit/approve/reject/resubmit 처리 |
| S1-025 | EPIC-5 | approval API 구현 | 백엔드 | P1 | 백엔드 | S1-024 | /approvals API | 승인 요청/상신/승인/반려 가능 |
| S1-026 | EPIC-5 | 승인함/상세 화면 구현 | 프론트 | P1 | 프론트 | S1-025 | /approvals | 승인/반려/재상신 UI 가능 |

| S1-027 | EPIC-6 | test_plan/test_result 테이블 생성 | 백엔드 | P1 | 백엔드/DBA | S1-013 | migration | 시험 테이블 생성 |
| S1-028 | EPIC-6 | test API 구현 | 백엔드 | P1 | 백엔드 | S1-027 | /test-plans,/test-results | 계획/결과/재시험 가능 |
| S1-029 | EPIC-6 | 시험 계획/결과 화면 구현 | 프론트 | P1 | 프론트 | S1-028 | /tests/plans,/tests/results | 시험 등록/조회 가능 |

| S1-030 | EPIC-7 | change_request/change_review 테이블 생성 | 백엔드 | P1 | 백엔드/DBA | S1-013 | migration | 변경 테이블 생성 |
| S1-031 | EPIC-7 | change workflow 서비스 구현 | 백엔드 | P1 | 백엔드 | S1-030 | workflow service | submit/approve/reject/complete 처리 |
| S1-032 | EPIC-7 | change API 구현 | 백엔드 | P1 | 백엔드 | S1-031 | /changes API | 변경 요청/승인 가능 |
| S1-033 | EPIC-7 | 변경 요청/상세 화면 구현 | 프론트 | P1 | 프론트 | S1-032 | /changes | 변경 등록/승인 UI 가능 |

| S1-034 | EPIC-8 | issue 테이블 생성 | 백엔드 | P1 | 백엔드/DBA | S1-013 | migration | issue 테이블 생성 |
| S1-035 | EPIC-8 | issue API 구현 | 백엔드 | P1 | 백엔드 | S1-034 | /issues API | 생성/조회/수정/종료/재오픈 가능 |
| S1-036 | EPIC-8 | 이슈 목록/상세 화면 구현 | 프론트 | P1 | 프론트 | S1-035 | /issues | 이슈 등록/종료 가능 |

| S1-037 | EPIC-9 | audit_log 테이블 생성 | 백엔드 | P1 | 백엔드/DBA | S1-006 | migration | audit_log 생성 |
| S1-038 | EPIC-9 | 감사로그 기록 interceptor/service 구현 | 백엔드 | P1 | 백엔드 | S1-037 | audit service | 주요 액션 로그 저장 |
| S1-039 | EPIC-9 | dashboard 집계 API 구현 | 백엔드 | P1 | 백엔드 | S1-014,S1-025,S1-028,S1-032,S1-035 | /dashboard API | KPI/활동피드 조회 가능 |
| S1-040 | EPIC-9 | 대시보드 화면 구현 | 프론트 | P1 | 프론트 | S1-039,S1-004 | /dashboard | KPI/차트/피드 표시 |
| S1-041 | EPIC-9 | 상세 화면 감사로그 패널 연결 | 프론트 | P1 | 프론트 | S1-038 | audit panel | 과제/문서/승인 등 이력 표시 |

| S1-042 | EPIC-10 | 통합 시나리오 테스트 케이스 작성 | QA | P1 | QA/PM | 주요 모듈 구현 | test case | E2E 시나리오 문서화 |
| S1-043 | EPIC-10 | 권한/예외/빈상태 QA | QA | P1 | QA | 주요 화면 구현 | QA 결과서 | 예외 시나리오 점검 |
| S1-044 | EPIC-10 | 대표 UAT 수행 | QA/기획 | P1 | QA/PM/현업 | S1-042,S1-043 | UAT 결과 | 대표 흐름 통과 |
| S1-045 | EPIC-10 | Sprint 1 회고 및 Sprint 2 후보 정리 | 공통 | P1 | PM/전원 | UAT 완료 | 회고 문서 | 개선점/후속항목 정리 |

---

## 6. Sprint 1 일정표 (권장 3주)

## Week 1
### 목표
공통 기반 + 인증/권한 + DB 기초 구조 완료

| 일자 | 주요 작업 |
|---|---|
| D1 | 저장소/브랜치, 환경설정, 디자인 토큰, DB 세팅 |
| D2 | 공통 레이아웃, 공통 컴포넌트, Swagger, 예외 필터 |
| D3 | Auth API, 사용자/역할/공통코드 조회 API |
| D4 | 로그인 화면, 권한 기반 메뉴 제어 |
| D5 | project / project_stage / audit_log 마이그레이션 |

## Week 2
### 목표
과제/문서/승인 구현

| 일자 | 주요 작업 |
|---|---|
| D6 | project API, 과제 목록/상세 화면 |
| D7 | project_stage API, 과제 단계 화면 |
| D8 | document/files/attachments API |
| D9 | 문서 목록/상세 화면, 업로드 연동 |
| D10 | approval 테이블 + workflow + API 착수 |

## Week 3
### 목표
승인/시험/변경/이슈/대시보드/통합검증 완료

| 일자 | 주요 작업 |
|---|---|
| D11 | 승인 화면, 승인 액션 연동 |
| D12 | 시험 API + 시험 화면 |
| D13 | 변경 API + 변경 화면 |
| D14 | 이슈 API + 이슈 화면 |
| D15 | 대시보드, 감사로그, 통합 테스트/UAT |

---

## 7. 역할별 작업 배분안

## 7.1 백엔드 담당
- S1-001, 002, 006, 007, 008
- S1-009, 010
- S1-013 ~ 016
- S1-019 ~ 021
- S1-023 ~ 025
- S1-027 ~ 028
- S1-030 ~ 032
- S1-034 ~ 035
- S1-037 ~ 039

## 7.2 프론트엔드 담당
- S1-003, 004, 005
- S1-011, 012
- S1-017, 018
- S1-022
- S1-026
- S1-029
- S1-033
- S1-036
- S1-040, 041

## 7.3 QA/PM 담당
- S1-042 ~ 045
- 우선순위 조정
- UAT 시나리오 승인
- 완료 기준 검수

## 7.4 UI/디자인 담당
- 로그인 화면 시안
- Protected Layout 가이드
- 공통 카드/테이블/상태배지 스타일 검수
- 주요 화면 일관성 체크

---

## 8. 선행관계 핵심 요약

| 선행 작업 | 후속 작업 |
|---|---|
| Auth API | 로그인 화면, 보호 라우트 |
| project 테이블/API | 과제 화면, 문서/승인/시험/변경/이슈 연결 |
| files/attachments | 문서/시험/변경/이슈 첨부 |
| approval workflow | 승인 화면 |
| test API | 시험 화면 |
| change workflow | 변경 화면 |
| audit_log | 상세 이력 패널, 감사 조회 |
| dashboard 집계 API | 대시보드 화면 |

---

## 9. 완료 기준 (DoD)

각 작업은 아래 조건을 만족해야 완료 처리한다.

- 코드 리뷰 완료
- API 또는 화면 동작 확인
- 상태 전이 또는 폼 검증 정상 동작
- 에러/예외 메시지 확인
- 감사로그 반영 여부 확인(해당 시)
- 관련 문서 업데이트
- QA 체크 완료

---

## 10. 대표 UAT 시나리오용 작업 묶음

### 시나리오 A: 과제 생성부터 승인 반려/재상신까지
- S1-014, 016, 017, 018, 021, 022, 025, 026

### 시나리오 B: 시험/변경/이슈 처리까지
- S1-028, 029, 032, 033, 035, 036

### 시나리오 C: 대시보드 및 감사로그 확인
- S1-038, 039, 040, 041

---

## 11. 즉시 실행용 Daily 운영안

### Daily 질문 5개
1. 어제 끝낸 작업은?
2. 오늘 끝낼 작업은?
3. 막힌 선행조건은?
4. API/화면/DB 중 어디가 병목인가?
5. 대표 시나리오에 영향 주는 리스크가 있는가?

### 권장 운영 규칙
- 백엔드와 프론트는 API Mock 또는 Swagger 기반 병렬 진행
- 상태 변경 API는 화면보다 먼저 검증
- 금요일은 통합 확인과 문서 정리 시간으로 남긴다

---

## 12. Sprint 2 후보 백로그(미리보기)

- 자원 현황
- 고급 검색
- BOM/Partlist 비교
- 특허/기술자산 조회
- 대시보드 고도화

> 위 항목은 Sprint 1 종료 후 우선순위 재검토

---

## 13. 비고
- 본 문서는 Sprint 1 작업 배분용 실무 문서다.
- Jira/Notion/ClickUp 등으로 이관 시 `작업ID`를 그대로 사용하면 된다.
- 실제 팀 규모에 따라 백엔드 1명/프론트 1명/QA 겸임 구조로도 축소 가능하다.

---

## 14. Claude Sub-Agent 작업 배분 체계

본 프로젝트는 실제 작업 배포가 가능하도록, 각 작업을 **Claude sub-agent 역할**로 분리하고 난이도별 모델을 지정한다.

### 14.1 운영 원칙
- 각 작업은 1명의 주 담당 sub-agent를 가진다.
- 필요 시 검토 전용 sub-agent를 추가 배정한다.
- 상태 전이, 승인, DB 설계, 권한, 아키텍처 결정 같은 고위험 작업은 상위 모델을 우선 배정한다.
- 단순 CRUD, 화면 연결, 문서 정리, 테스트 케이스 작성 등 반복 작업은 중하위 모델을 우선 배정한다.

### 14.2 난이도별 모델 배정 규칙
| 난이도 | 배정 모델 | 용도 |
|---|---|---|
| 최상급 | Opus 4.8 | 아키텍처, 핵심 상태전이, 권한, DB 관계, 워크플로 설계 |
| 중상급 | Opus 4.7 | 복합 API 설계, 승인/변경 서비스, 통합 로직 |
| 초상급 | Opus 4.6 | 어려운 화면-API 연동, 복합 폼, 집계/대시보드 로직 |
| 중급 | Sonnet 5 | 일반 CRUD, 목록/상세, 서비스/훅 구현 |
| 초중급 | Sonnet 4.6 | 공통 컴포넌트, 라우트 연결, 문서 정리 |
| 초급 | Haiku 4.5 | 체크리스트, 단순 반복 수정, QA 보조, 티켓 정리 |

> 위 모델명은 본 프로젝트의 작업 배분 규칙으로 사용한다.

### 14.3 Claude sub-agent 역할 정의
| Sub-Agent ID | 역할명 | 주요 책임 | 기본 권장 모델 |
|---|---|---|---|
| CA-ARCH-01 | Architecture Lead | 구조 결정, 모듈 분리, 의존성 검토 | Opus 4.8 |
| CA-DB-01 | DB Design Lead | ERD, 관계, 인덱스, 마이그레이션 검토 | Opus 4.8 |
| CA-BE-CORE-01 | Backend Core Engineer | 인증, 권한, 공통 기반 API | Opus 4.7 |
| CA-BE-WF-01 | Backend Workflow Engineer | 승인/변경/이슈 상태 전이 로직 | Opus 4.7 |
| CA-BE-CRUD-01 | Backend Feature Engineer | 일반 CRUD, 조회 API, 서비스 구현 | Sonnet 5 |
| CA-FE-ARCH-01 | Frontend UI Lead | 레이아웃, 라우트 구조, 공통 UI 체계 | Opus 4.6 |
| CA-FE-FEAT-01 | Frontend Feature Engineer | 목록/상세/폼/API 연동 | Sonnet 5 |
| CA-FE-COMP-01 | Frontend Component Engineer | 공통 컴포넌트/상태배지/테이블 | Sonnet 4.6 |
| CA-QA-01 | QA Scenario Agent | 테스트 시나리오, 회귀, 예외 케이스 | Haiku 4.5 |
| CA-DOC-01 | Documentation Agent | 문서 정합성, 티켓 정리, 산출물 업데이트 | Sonnet 4.6 |

---

## 15. 작업 난이도 분류 기준

| 분류 기준 | 설명 | 예시 난이도 |
|---|---|---|
| 아키텍처/데이터 구조 영향 큼 | 여러 모듈에 영향 | 최상급 |
| 상태 전이/권한/승인 규칙 포함 | 실수 시 장애 위험 큼 | 중상급 |
| 화면+API+상태가 함께 얽힘 | 구현 복합도 높음 | 초상급 |
| 표준 CRUD 중심 | 예측 가능한 패턴 | 중급 |
| 공통 UI/문서/보조 작업 | 반복적이고 위험 낮음 | 초중급 |
| 체크리스트/정리/기초 QA | 단순 실행형 | 초급 |

---

## 16. Sprint 1 작업별 Claude Sub-Agent 배정표

| 작업ID | 작업명 | 난이도 | 주 담당 Sub-Agent | 배정 모델 | 보조/검토 Sub-Agent |
|---|---|---|---|---|---|
| S1-001 | 저장소/브랜치 초기화 | 초중급 | CA-DOC-01 | Sonnet 4.6 | CA-ARCH-01 |
| S1-002 | 환경변수/설정 구조 생성 | 중급 | CA-BE-CORE-01 | Sonnet 5 | CA-ARCH-01 |
| S1-003 | 공통 디자인 토큰 반영 | 초중급 | CA-FE-COMP-01 | Sonnet 4.6 | CA-FE-ARCH-01 |
| S1-004 | Protected Layout 구현 | 초상급 | CA-FE-ARCH-01 | Opus 4.6 | CA-FE-COMP-01 |
| S1-005 | 공통 DataTable/StatusBadge/ConfirmDialog 구현 | 초중급 | CA-FE-COMP-01 | Sonnet 4.6 | CA-FE-ARCH-01 |
| S1-006 | PostgreSQL/ORM 초기 세팅 | 중상급 | CA-DB-01 | Opus 4.7 | CA-ARCH-01 |
| S1-007 | 공통 에러응답/예외필터 적용 | 중급 | CA-BE-CORE-01 | Sonnet 5 | CA-ARCH-01 |
| S1-008 | Swagger/OpenAPI 기본 설정 | 초중급 | CA-DOC-01 | Sonnet 4.6 | CA-BE-CORE-01 |

| S1-009 | auth 모듈 구현 | 중상급 | CA-BE-CORE-01 | Opus 4.7 | CA-ARCH-01 |
| S1-010 | users/roles/common-codes 조회 API | 중급 | CA-BE-CRUD-01 | Sonnet 5 | CA-BE-CORE-01 |
| S1-011 | 로그인 화면 구현 | 중급 | CA-FE-FEAT-01 | Sonnet 5 | CA-FE-ARCH-01 |
| S1-012 | 권한 기반 메뉴 제어 | 최상급 | CA-ARCH-01 | Opus 4.8 | CA-BE-CORE-01 |

| S1-013 | project 테이블/마이그레이션 생성 | 중상급 | CA-DB-01 | Opus 4.7 | CA-ARCH-01 |
| S1-014 | project API 구현 | 중급 | CA-BE-CRUD-01 | Sonnet 5 | CA-BE-CORE-01 |
| S1-015 | project_stage 테이블/마이그레이션 생성 | 중상급 | CA-DB-01 | Opus 4.7 | CA-BE-CRUD-01 |
| S1-016 | project_stage API 구현 | 중급 | CA-BE-CRUD-01 | Sonnet 5 | CA-BE-CORE-01 |
| S1-017 | 과제 목록 화면 구현 | 중급 | CA-FE-FEAT-01 | Sonnet 5 | CA-FE-COMP-01 |
| S1-018 | 과제 등록/상세 화면 구현 | 초상급 | CA-FE-ARCH-01 | Opus 4.6 | CA-FE-FEAT-01 |

| S1-019 | document/document_link 테이블 생성 | 중상급 | CA-DB-01 | Opus 4.7 | CA-BE-CORE-01 |
| S1-020 | files/attachments 모듈 구현 | 중상급 | CA-BE-CORE-01 | Opus 4.7 | CA-DB-01 |
| S1-021 | document API 구현 | 중급 | CA-BE-CRUD-01 | Sonnet 5 | CA-BE-CORE-01 |
| S1-022 | 문서 목록/상세 화면 구현 | 초상급 | CA-FE-ARCH-01 | Opus 4.6 | CA-FE-FEAT-01 |

| S1-023 | approval_request/approval_step 테이블 생성 | 최상급 | CA-DB-01 | Opus 4.8 | CA-ARCH-01 |
| S1-024 | approval workflow 서비스 구현 | 최상급 | CA-BE-WF-01 | Opus 4.8 | CA-ARCH-01 |
| S1-025 | approval API 구현 | 중상급 | CA-BE-WF-01 | Opus 4.7 | CA-BE-CORE-01 |
| S1-026 | 승인함/상세 화면 구현 | 초상급 | CA-FE-ARCH-01 | Opus 4.6 | CA-FE-FEAT-01 |

| S1-027 | test_plan/test_result 테이블 생성 | 중상급 | CA-DB-01 | Opus 4.7 | CA-BE-CRUD-01 |
| S1-028 | test API 구현 | 중상급 | CA-BE-CRUD-01 | Opus 4.7 | CA-BE-CORE-01 |
| S1-029 | 시험 계획/결과 화면 구현 | 초상급 | CA-FE-FEAT-01 | Opus 4.6 | CA-FE-ARCH-01 |

| S1-030 | change_request/change_review 테이블 생성 | 최상급 | CA-DB-01 | Opus 4.8 | CA-ARCH-01 |
| S1-031 | change workflow 서비스 구현 | 최상급 | CA-BE-WF-01 | Opus 4.8 | CA-ARCH-01 |
| S1-032 | change API 구현 | 중상급 | CA-BE-WF-01 | Opus 4.7 | CA-BE-CORE-01 |
| S1-033 | 변경 요청/상세 화면 구현 | 초상급 | CA-FE-ARCH-01 | Opus 4.6 | CA-FE-FEAT-01 |

| S1-034 | issue 테이블 생성 | 중상급 | CA-DB-01 | Opus 4.7 | CA-BE-CRUD-01 |
| S1-035 | issue API 구현 | 중급 | CA-BE-CRUD-01 | Sonnet 5 | CA-BE-CORE-01 |
| S1-036 | 이슈 목록/상세 화면 구현 | 중급 | CA-FE-FEAT-01 | Sonnet 5 | CA-FE-COMP-01 |

| S1-037 | audit_log 테이블 생성 | 중상급 | CA-DB-01 | Opus 4.7 | CA-ARCH-01 |
| S1-038 | 감사로그 기록 interceptor/service 구현 | 중상급 | CA-BE-CORE-01 | Opus 4.7 | CA-ARCH-01 |
| S1-039 | dashboard 집계 API 구현 | 초상급 | CA-BE-CRUD-01 | Opus 4.6 | CA-ARCH-01 |
| S1-040 | 대시보드 화면 구현 | 초상급 | CA-FE-ARCH-01 | Opus 4.6 | CA-FE-COMP-01 |
| S1-041 | 상세 화면 감사로그 패널 연결 | 초중급 | CA-FE-COMP-01 | Sonnet 4.6 | CA-FE-FEAT-01 |

| S1-042 | 통합 시나리오 테스트 케이스 작성 | 초급 | CA-QA-01 | Haiku 4.5 | CA-DOC-01 |
| S1-043 | 권한/예외/빈상태 QA | 초중급 | CA-QA-01 | Sonnet 4.6 | CA-BE-CORE-01 |
| S1-044 | 대표 UAT 수행 | 중급 | CA-QA-01 | Sonnet 5 | CA-DOC-01 |
| S1-045 | Sprint 1 회고 및 Sprint 2 후보 정리 | 초중급 | CA-DOC-01 | Sonnet 4.6 | CA-ARCH-01 |

---

## 17. 작업 배포 운영 규칙

### 17.1 배포 방식
- PM 또는 총괄 Agent가 작업ID 단위로 sub-agent에 배정한다.
- 하나의 작업은 **주 담당 1명 + 검토 1명**을 원칙으로 한다.
- 최상급/중상급 작업은 반드시 상위 모델 검토를 한 번 더 거친다.

### 17.2 권장 배포 순서
1. CA-ARCH-01 / CA-DB-01이 구조성 작업 선점
2. CA-BE-CORE-01 / CA-BE-WF-01이 API/워크플로 선행
3. CA-FE-ARCH-01이 레이아웃/공통 구조 선행
4. CA-FE-FEAT-01 / CA-FE-COMP-01이 화면 구현 병렬 진행
5. CA-QA-01 / CA-DOC-01이 검수와 문서 업데이트

### 17.3 모델 승급 규칙
- Sonnet 계열 작업이 상태 전이/권한/다중 모듈 영향으로 커지면 Opus 계열로 승급한다.
- Haiku 작업이 단순 정리를 넘어서 판단이 필요해지면 Sonnet 4.6 이상으로 승급한다.

### 17.4 산출물 제출 규칙
각 sub-agent는 작업 완료 시 아래를 남긴다.
- 변경 파일 목록
- 핵심 구현 요약 3줄
- 테스트 결과
- 막힌 점 / 의사결정 필요사항
- 후속 작업 추천

---

## 18. Claude Sub-Agent 실행 프롬프트 템플릿

```md
너는 R&D_PLM Portal Sprint 1 프로젝트의 Claude sub-agent다.

[작업정보]
- 작업ID: S1-XXX
- 작업명: {작업명}
- 난이도: {난이도}
- 담당 역할: {Sub-Agent 역할명}
- 배정 모델: {모델명}

[지켜야 할 규칙]
1. 반드시 작업 범위만 수행한다.
2. 관련 문서(01~10) 기준을 벗어나지 않는다.
3. 상태 전이/권한/감사로그가 걸린 작업은 임의 단순화하지 않는다.
4. 구현 전 선행조건을 먼저 확인한다.
5. 완료 시 변경 파일, 테스트 결과, 후속 작업을 정리한다.

[산출 형식]
- 작업 요약
- 구현/수정 파일
- 테스트 결과
- 확인 필요사항
- 다음 작업 추천
```

---

## 19. 최종 적용 방침

이 문서부터 Sprint 1 작업은 단순 담당자명 대신,
**Claude sub-agent 역할 + 난이도별 모델 지정**을 기준으로 배포 가능하다.

즉, 실제 운영에서는 아래처럼 사용할 수 있다.

- 구조/DB/워크플로: Opus 계열
- 일반 API/화면 구현: Sonnet 계열
- QA/정리/반복 작업: Haiku 또는 Sonnet 4.6

이렇게 하면 작업 복잡도에 맞춰 모델 비용과 품질을 같이 통제할 수 있다.
