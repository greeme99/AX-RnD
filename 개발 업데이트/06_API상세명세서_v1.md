# 06_API상세명세서_v1

## 문서 목적
본 문서는 `R&D_PLM Portal`의 v3 기준 개발 원칙에 따라,
핵심 업무 흐름을 지원하는 API를 **화면 기준(Screen-first)** 으로 정의한 상세 명세서다.

본 문서의 핵심 원칙은 아래와 같다.

1. 기능보다 **업무 흐름 기준**으로 API를 구성한다.
2. 화면이 조회하는 데이터와 상태 변경 액션을 분리한다.
3. CRUD API와 **상태 변경 API**를 분리한다.
4. Sprint 1은 P1 핵심 흐름 API만 우선 구현한다.
5. 외부 연동, AI, 자동화 API는 별도 게이트 승인 전 제외한다.

---

## 1. 공통 API 설계 원칙

### 1.1 기본 규칙
- Base URL: `/api/v1`
- Content-Type: `application/json`
- 인증 방식: `Authorization: Bearer <token>`
- 시간 포맷: ISO 8601 (`2026-07-07T10:30:00Z`)
- ID 규칙: UUID 문자열 사용
- Soft delete 우선, 실제 삭제는 관리자/정책 허용 시만 수행

### 1.2 표준 응답 형식

#### 성공 응답
```json
{
  "success": true,
  "data": {},
  "meta": {
    "requestId": "uuid",
    "timestamp": "2026-07-07T10:30:00Z"
  }
}
```

#### 실패 응답
```json
{
  "success": false,
  "error": {
    "code": "APPROVAL_INVALID_STATE",
    "message": "현재 상태에서는 승인할 수 없습니다.",
    "details": []
  },
  "meta": {
    "requestId": "uuid",
    "timestamp": "2026-07-07T10:30:00Z"
  }
}
```

### 1.3 공통 쿼리 파라미터
- `page`
- `size`
- `sort`
- `order`
- `q`
- `status`
- `fromDate`
- `toDate`

### 1.4 상태 변경 API 원칙
다음 액션은 CRUD와 분리한다.
- submit
- approve
- reject
- resubmit
- close
- reopen
- complete
- cancel

---

## 2. 화면-API 추적성 매핑표

| 화면ID | 화면명 | 흐름단계 | Priority | 관련 API 그룹 | Sprint |
|---|---|---|---|---|---|
| SCR-AUTH-001 | 로그인 | 공통 진입 | P1 | Auth API | Sprint 1A |
| SCR-DASH-001 | 통합 대시보드 | 완료/이력/현황 | P1 | Dashboard API | Sprint 1A |
| SCR-PRJ-001 | 과제 목록 | 과제 생성/조회 | P1 | Project API | Sprint 1B |
| SCR-PRJ-002 | 과제 상세 | 단계 설정 | P1 | Project / Stage API | Sprint 1B |
| SCR-DOC-001 | 문서 목록/상세 | 문서 등록 | P1 | Document API | Sprint 1B |
| SCR-APR-001 | 승인함 | 승인 상신/검토 | P1 | Approval API | Sprint 1B |
| SCR-TST-001 | 시험 계획/결과 | 시험 계획/결과 | P1 | Test API | Sprint 1B |
| SCR-CHG-001 | 변경 요청/승인 | 변경 요청/승인 | P1 | Change API | Sprint 1B |
| SCR-ISS-001 | 이슈/리스크 | 이슈 조치 | P1 | Issue API | Sprint 1B |
| SCR-RES-001 | 자원 현황 | 운영 확장 | P2 | Resource API | Sprint 2 |
| SCR-SRCH-001 | 고급 검색 | 운영 확장 | P2 | Search API | Sprint 2 |
| SCR-AI-001 | AI 챗봇/리소스 | AI 고도화 | P4 | AI API | Sprint 3 |

---

## 3. Auth API

### 3.1 로그인
- **POST** `/api/v1/auth/login`
- 목적: 사용자 로그인 및 토큰 발급
- 관련 화면: `SCR-AUTH-001`
- Sprint: `1A`

#### Request
```json
{
  "loginId": "honggildong",
  "password": "********"
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "accessToken": "jwt-token",
    "refreshToken": "refresh-token",
    "user": {
      "userId": "uuid",
      "name": "홍길동",
      "deptCode": "RND",
      "roles": ["RND_MANAGER"]
    }
  }
}
```

### 3.2 내 정보 조회
- **GET** `/api/v1/auth/me`

### 3.3 로그아웃
- **POST** `/api/v1/auth/logout`

---

## 4. Dashboard API

### 4.1 통합 KPI 조회
- **GET** `/api/v1/dashboard/kpis`
- 목적: 진행 과제 수, 승인 대기, 시험 대기, 변경 대기, 미종결 이슈 조회
- 관련 화면: `SCR-DASH-001`

#### Response Example
```json
{
  "success": true,
  "data": {
    "activeProjects": 24,
    "pendingApprovals": 8,
    "pendingTests": 5,
    "pendingChanges": 3,
    "openIssues": 11
  }
}
```

### 4.2 월별 현황 차트
- **GET** `/api/v1/dashboard/monthly-status`

### 4.3 최근 승인/이슈 보드
- **GET** `/api/v1/dashboard/activity-feed`

---

## 5. Project API

### 5.1 과제 목록 조회
- **GET** `/api/v1/projects`
- 목적: 과제 목록 조회
- 관련 화면: `SCR-PRJ-001`

#### Query Params
- `page`, `size`, `status`, `deptCode`, `ownerUserId`, `q`

### 5.2 과제 생성
- **POST** `/api/v1/projects`

#### Request
```json
{
  "projectName": "차세대 전원모듈 개발",
  "projectType": "NEW_PRODUCT",
  "deptCode": "RND_HW",
  "ownerUserId": "uuid",
  "startDate": "2026-07-01",
  "endDate": "2026-10-30",
  "priority": "HIGH",
  "objective": "전원 효율 개선"
}
```

### 5.3 과제 상세 조회
- **GET** `/api/v1/projects/{projectId}`

### 5.4 과제 수정
- **PATCH** `/api/v1/projects/{projectId}`

### 5.5 과제 상태 변경
- **POST** `/api/v1/projects/{projectId}/complete`
- **POST** `/api/v1/projects/{projectId}/cancel`

---

## 6. Project Stage API

### 6.1 단계 목록 조회
- **GET** `/api/v1/projects/{projectId}/stages`

### 6.2 단계 생성
- **POST** `/api/v1/projects/{projectId}/stages`

### 6.3 단계 수정
- **PATCH** `/api/v1/project-stages/{stageId}`

### 6.4 단계 완료 처리
- **POST** `/api/v1/project-stages/{stageId}/complete`

---

## 7. Document API

### 7.1 문서 목록 조회
- **GET** `/api/v1/documents`
- 관련 화면: `SCR-DOC-001`

#### Query Params
- `projectId`, `docType`, `status`, `version`, `q`

### 7.2 문서 등록
- **POST** `/api/v1/documents`

#### Request
```json
{
  "projectId": "uuid",
  "docType": "DESIGN_SPEC",
  "docName": "회로 설계 기준서",
  "version": "v1.0",
  "tags": ["회로", "기준서"],
  "templateId": "uuid"
}
```

### 7.3 문서 상세 조회
- **GET** `/api/v1/documents/{documentId}`

### 7.4 문서 수정
- **PATCH** `/api/v1/documents/{documentId}`

### 7.5 문서 버전 업
- **POST** `/api/v1/documents/{documentId}/new-version`

### 7.6 문서 링크 연결
- **POST** `/api/v1/documents/{documentId}/links`

---

## 8. File / Attachment API

### 8.1 파일 업로드
- **POST** `/api/v1/files/upload`
- 멀티파트 업로드 사용

### 8.2 첨부 목록 조회
- **GET** `/api/v1/attachments`
- Query: `entityType`, `entityId`

### 8.3 첨부 다운로드
- **GET** `/api/v1/attachments/{attachmentId}/download`

### 8.4 첨부 삭제
- **DELETE** `/api/v1/attachments/{attachmentId}`

---

## 9. Approval API

### 9.1 승인 요청 목록 조회
- **GET** `/api/v1/approvals`
- 관련 화면: `SCR-APR-001`

### 9.2 승인 요청 생성
- **POST** `/api/v1/approvals`

#### Request
```json
{
  "projectId": "uuid",
  "targetType": "DOCUMENT",
  "targetId": "uuid",
  "approvalType": "DOC_APPROVAL",
  "requestComment": "검토 요청드립니다."
}
```

### 9.3 승인 상세 조회
- **GET** `/api/v1/approvals/{approvalId}`

### 9.4 승인 상신
- **POST** `/api/v1/approvals/{approvalId}/submit`

### 9.5 승인 처리
- **POST** `/api/v1/approvals/{approvalId}/approve`

### 9.6 반려 처리
- **POST** `/api/v1/approvals/{approvalId}/reject`

#### Reject Request
```json
{
  "comment": "시험 결과 첨부 후 재상신 바랍니다."
}
```

### 9.7 재상신
- **POST** `/api/v1/approvals/{approvalId}/resubmit`

---

## 10. Test API

### 10.1 시험 계획 목록 조회
- **GET** `/api/v1/test-plans`

### 10.2 시험 계획 생성
- **POST** `/api/v1/test-plans`

#### Request
```json
{
  "projectId": "uuid",
  "testName": "온도 상승 시험",
  "testType": "THERMAL",
  "objective": "정격 조건 검증",
  "plannedStartDate": "2026-07-15",
  "plannedEndDate": "2026-07-18",
  "ownerUserId": "uuid"
}
```

### 10.3 시험 계획 상세 조회
- **GET** `/api/v1/test-plans/{testPlanId}`

### 10.4 시험 결과 등록
- **POST** `/api/v1/test-results`

#### Request
```json
{
  "testPlanId": "uuid",
  "resultSummary": "허용 범위 이내",
  "judgement": "PASS",
  "retestRequired": false
}
```

### 10.5 시험 결과 목록 조회
- **GET** `/api/v1/test-results`
- Query: `testPlanId`, `judgement`

### 10.6 재시험 등록
- **POST** `/api/v1/test-plans/{testPlanId}/retest`

---

## 11. Change API

### 11.1 변경 요청 목록 조회
- **GET** `/api/v1/changes`

### 11.2 변경 요청 생성
- **POST** `/api/v1/changes`

#### Request
```json
{
  "projectId": "uuid",
  "changeType": "ECR",
  "targetType": "DOCUMENT",
  "targetId": "uuid",
  "reason": "시험 결과 반영",
  "impactScope": "회로도 및 부품 사양서",
  "urgency": "MEDIUM"
}
```

### 11.3 변경 요청 상세 조회
- **GET** `/api/v1/changes/{changeId}`

### 11.4 변경 승인 요청
- **POST** `/api/v1/changes/{changeId}/submit`

### 11.5 변경 승인
- **POST** `/api/v1/changes/{changeId}/approve`

### 11.6 변경 반려
- **POST** `/api/v1/changes/{changeId}/reject`

### 11.7 시행 완료
- **POST** `/api/v1/changes/{changeId}/complete`

---

## 12. Issue API

### 12.1 이슈 목록 조회
- **GET** `/api/v1/issues`

### 12.2 이슈 생성
- **POST** `/api/v1/issues`

#### Request
```json
{
  "projectId": "uuid",
  "issueType": "RISK",
  "severity": "HIGH",
  "title": "고온 시험 일정 지연",
  "description": "시험 장비 예약 지연",
  "ownerUserId": "uuid",
  "dueDate": "2026-07-20"
}
```

### 12.3 이슈 상세 조회
- **GET** `/api/v1/issues/{issueId}`

### 12.4 이슈 수정
- **PATCH** `/api/v1/issues/{issueId}`

### 12.5 이슈 종료
- **POST** `/api/v1/issues/{issueId}/close`

### 12.6 이슈 재오픈
- **POST** `/api/v1/issues/{issueId}/reopen`

---

## 13. Master Data / Admin API

### 13.1 사용자 목록 조회
- **GET** `/api/v1/users`

### 13.2 역할 목록 조회
- **GET** `/api/v1/roles`

### 13.3 공통코드 조회
- **GET** `/api/v1/common-codes`
- Query: `groupCode`

### 13.4 메뉴 권한 조회
- **GET** `/api/v1/permissions/menu`

---

## 14. Audit Log API

### 14.1 감사로그 조회
- **GET** `/api/v1/audit-logs`
- Query: `entityType`, `entityId`, `actionType`, `fromDate`, `toDate`

### 14.2 엔티티별 변경 이력 조회
- **GET** `/api/v1/audit-logs/entity/{entityType}/{entityId}`

---

## 15. Sprint 2 확장 API 초안

### Resource API
- `GET /api/v1/resources/summary`
- `GET /api/v1/resources/utilization`

### Search API
- `GET /api/v1/search/documents`
- `GET /api/v1/search/projects`

### BOM / Partlist API
- `GET /api/v1/boms`
- `POST /api/v1/boms/compare`

---

## 16. Sprint 3 확장 API 초안

### AI API
- `POST /api/v1/ai/chat`
- `POST /api/v1/ai/recommendations`
- `POST /api/v1/ai/predictions`

### Integration API
- `POST /api/v1/integrations/plm/sync`
- `POST /api/v1/integrations/erp/sync`

> 위 API는 게이트 승인 전까지 구현 범위에 포함하지 않는다.

---

## 17. 권한 매트릭스 초안

| API 그룹 | 일반 사용자 | 담당자 | 검토자 | 승인자 | 관리자 |
|---|---|---|---|---|---|
| Projects 조회 | O | O | O | O | O |
| Projects 생성/수정 | - | O | - | - | O |
| Documents 등록 | - | O | - | - | O |
| Approvals 승인 | - | - | O | O | O |
| Tests 등록 | - | O | O | - | O |
| Changes 승인 | - | - | O | O | O |
| Issues 종료 | - | O | O | - | O |
| Audit 조회 | - | - | O | O | O |

---

## 18. 대표 E2E 시나리오와 API 흐름

1. `POST /projects`
2. `POST /projects/{projectId}/stages`
3. `POST /documents`
4. `POST /files/upload`
5. `POST /approvals`
6. `POST /approvals/{approvalId}/submit`
7. `POST /approvals/{approvalId}/reject`
8. `POST /approvals/{approvalId}/resubmit`
9. `POST /test-plans`
10. `POST /test-results`
11. `POST /changes`
12. `POST /changes/{changeId}/approve`
13. `POST /issues`
14. `POST /issues/{issueId}/close`
15. `GET /dashboard/kpis`
16. `GET /audit-logs/entity/{entityType}/{entityId}`

---

## 19. 비고
- 본 문서는 v3 기준의 API 착수 문서다.
- 구현 시 Swagger/OpenAPI 3.1 문서로 병행 관리한다.
- 상태 변경 API는 워크플로 엔진 또는 서비스 레이어 검증과 함께 구현한다.
