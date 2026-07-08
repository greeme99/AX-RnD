// ── Mock Data ──────────────────────────────────────────────────────────────

const MOCK = {
  user: { name: '김연구', role: 'R&D PM', dept: '전문개발팀', initials: '김연' },

  kpi: {
    totalProjects: 24,
    delayedProjects: 3,
    pendingApproval: 7,
    pendingTest: 5,
    pendingChange: 4,
    openIssues: 11
  },

  projects: [
    { id: 'PRJ-001', name: '안전규격 신규진행 비용/일정 산출', type: '운영자동화', dept: '개발기획', owner: '이기획', priority: 'HIGH', status: 'IN_PROGRESS', progress: 65, startDate: '2026-04-01', endDate: '2026-07-31' },
    { id: 'PRJ-002', name: '제품승인원 PDF 통합 변환 Tool', type: '운영자동화', dept: '제품개발1팀', owner: '박개발', priority: 'HIGH', status: 'IN_PROGRESS', progress: 42, startDate: '2026-04-15', endDate: '2026-08-15' },
    { id: 'PRJ-003', name: '제품개발 Issue Manager', type: '운영자동화', dept: '제품개발1팀', owner: '최이슈', priority: 'MEDIUM', status: 'REVIEW', progress: 88, startDate: '2026-03-01', endDate: '2026-06-30' },
    { id: 'PRJ-004', name: '개발 원부자재 재고조사 자동화', type: '운영자동화', dept: '연구개발팀', owner: '정재고', priority: 'HIGH', status: 'IN_PROGRESS', progress: 30, startDate: '2026-05-01', endDate: '2026-09-30' },
    { id: 'PRJ-005', name: '스코프 측정파형 정리 간소화', type: '운영자동화', dept: '제품개발2팀', owner: '한측정', priority: 'LOW', status: 'ON_HOLD', progress: 15, startDate: '2026-05-15', endDate: '2026-10-31' },
    { id: 'PRJ-006', name: '2D 측정 시트 자동 생성', type: '운영자동화', dept: '개발팀', owner: '오자동', priority: 'MEDIUM', status: 'COMPLETED', progress: 100, startDate: '2026-02-01', endDate: '2026-05-31' },
    { id: 'PRJ-007', name: '특허 내용 조회 시스템', type: '운영자동화', dept: '연구기획', owner: '강특허', priority: 'MEDIUM', status: 'IN_PROGRESS', progress: 55, startDate: '2026-04-01', endDate: '2026-08-31' },
    { id: 'PRJ-008', name: '승인원 작성 자동화', type: '운영자동화', dept: '개발팀', owner: '윤승인', priority: 'HIGH', status: 'DELAYED', progress: 20, startDate: '2026-03-15', endDate: '2026-06-14' },
  ],

  documents: [
    { id: 'DOC-001', title: 'PCB 설계기준서 v2.1', type: '설계기준', project: 'PRJ-001', version: 'v2.1', author: '이기획', status: 'APPROVED', updatedAt: '2026-06-10' },
    { id: 'DOC-002', title: 'SMPS 제품 승인원_2026Q2', type: '승인원', project: 'PRJ-002', version: 'v1.0', author: '박개발', status: 'IN_REVIEW', updatedAt: '2026-06-18' },
    { id: 'DOC-003', title: '안전규격 시험계획서', type: '시험문서', project: 'PRJ-001', version: 'v1.2', author: '김연구', status: 'DRAFT', updatedAt: '2026-06-20' },
    { id: 'DOC-004', title: '재고조사 프로세스 정의서', type: '규격서', project: 'PRJ-004', version: 'v1.0', author: '정재고', status: 'REQUESTED', updatedAt: '2026-06-22' },
    { id: 'DOC-005', title: '측정파형 분류 기준서', type: '설계기준', project: 'PRJ-005', version: 'v1.0', author: '한측정', status: 'DRAFT', updatedAt: '2026-06-15' },
    { id: 'DOC-006', title: '2D 측정 시트 사용매뉴얼', type: '매뉴얼', project: 'PRJ-006', version: 'v2.0', author: '오자동', status: 'APPROVED', updatedAt: '2026-05-28' },
  ],

  approvals: [
    { id: 'APR-001', docTitle: 'SMPS 제품 승인원_2026Q2', requester: '박개발', reviewer: '김연구', approver: '이부장', step: 2, totalSteps: 3, status: 'IN_REVIEW', requestedAt: '2026-06-18', comment: '기술 기준 적용 여부 확인 필요' },
    { id: 'APR-002', docTitle: '재고조사 프로세스 정의서', requester: '정재고', reviewer: '최이슈', approver: '이부장', step: 1, totalSteps: 3, status: 'REQUESTED', requestedAt: '2026-06-22', comment: '' },
    { id: 'APR-003', docTitle: 'PCB 설계기준서 v2.0', requester: '이기획', reviewer: '김연구', approver: '박팀장', step: 3, totalSteps: 3, status: 'APPROVED', requestedAt: '2026-06-05', comment: '확인 완료' },
    { id: 'APR-004', docTitle: '설계변경 영향분석서', requester: '한측정', reviewer: '김연구', approver: '이부장', step: 1, totalSteps: 3, status: 'REJECTED', requestedAt: '2026-06-15', comment: '영향 범위 보완 후 재상신 요청' },
  ],

  testPlans: [
    { id: 'TST-001', name: '안전규격 EMC 시험', project: 'PRJ-001', type: '인증시험', condition: '정격 전압 110V/220V 조건', plannedDate: '2026-07-05', owner: '김연구', status: 'PLANNED', sampleCount: 3 },
    { id: 'TST-002', name: '재고수량 정합성 검증', project: 'PRJ-004', type: '기능시험', condition: 'ERP 연동 후 실재고 대조', plannedDate: '2026-07-10', owner: '정재고', status: 'IN_PROGRESS', sampleCount: 1 },
    { id: 'TST-003', name: '파형 정리 정확도 시험', project: 'PRJ-005', type: '기능시험', condition: '100개 파형 무작위 샘플', plannedDate: '2026-07-20', owner: '한측정', status: 'PLANNED', sampleCount: 100 },
  ],

  testResults: [
    { id: 'RES-001', testId: 'TST-001', judgment: 'PASS', measuredValue: '전압 110V: 허용범위 내. 220V: 이상 없음', testedAt: '2026-06-25', tester: '김연구', retest: false },
    { id: 'RES-002', testId: 'TST-002', judgment: 'FAIL', measuredValue: '재고 오차율 3.2% 초과 (허용 기준 1%)', testedAt: '2026-06-24', tester: '정재고', retest: true, failReason: '특정 품목 수동 집계 오류' },
  ],

  changes: [
    { id: 'CHG-001', title: '안전규격 적용 부품 변경', project: 'PRJ-001', reason: '기존 부품 단종으로 대체 부품 적용', impactScope: '회로설계, 승인원, 시험계획 전면 수정 필요', urgency: 'HIGH', requester: '이기획', status: 'REVIEWING', requestedAt: '2026-06-20' },
    { id: 'CHG-002', title: '재고 집계 로직 수정', project: 'PRJ-004', reason: '수동 오류 방지를 위한 자동화 로직 재정의', impactScope: '재고조사 모듈 전체 재개발', urgency: 'MEDIUM', requester: '정재고', status: 'REQUESTED', requestedAt: '2026-06-24' },
    { id: 'CHG-003', title: '승인원 PDF 템플릿 구조 변경', project: 'PRJ-002', reason: '법인 로고 업데이트 및 서식 표준화', impactScope: '승인원 양식 전체, 기존 승인된 문서 재발행', urgency: 'LOW', requester: '박개발', status: 'APPROVED', requestedAt: '2026-06-10' },
  ],

  issues: [
    { id: 'ISS-001', title: 'ERP 재고 API 응답속도 초과', project: 'PRJ-004', type: '결함', severity: 'HIGH', status: 'OPEN', owner: '정재고', dueDate: '2026-07-05', actionPlan: 'API 캐싱 도입 및 쿼리 최적화', createdAt: '2026-06-24' },
    { id: 'ISS-002', title: '승인원 변환 후 폰트 깨짐 현상', project: 'PRJ-002', type: '결함', severity: 'MEDIUM', status: 'IN_PROGRESS', owner: '박개발', dueDate: '2026-06-30', actionPlan: '폰트 임베딩 처리 방식 변경', createdAt: '2026-06-18' },
    { id: 'ISS-003', title: '파형 정리 기준 미정립', project: 'PRJ-005', type: '보류', severity: 'LOW', status: 'ON_HOLD', owner: '한측정', dueDate: '2026-07-15', actionPlan: '유관부서 기준 합의 후 재개', createdAt: '2026-06-15' },
    { id: 'ISS-004', title: '측정 장비 예약 충돌 발생', project: 'PRJ-001', type: '리스크', severity: 'CRITICAL', status: 'OPEN', owner: '김연구', dueDate: '2026-07-01', actionPlan: '장비 스케줄링 조정 및 대체 장비 확보', createdAt: '2026-06-22' },
    { id: 'ISS-005', title: '특허 DB 검색 결과 누락 이슈', project: 'PRJ-007', type: '결함', severity: 'MEDIUM', status: 'RESOLVED', owner: '강특허', dueDate: '2026-06-20', actionPlan: '검색 인덱스 재구성 완료', createdAt: '2026-06-10' },
  ],

  projectStages: [
    { project: 'PRJ-001', stages: [
      { name: '요구분석', progress: 100, status: 'DONE', start: '2026-04-01', end: '2026-04-14' },
      { name: '설계', progress: 100, status: 'DONE', start: '2026-04-15', end: '2026-05-15' },
      { name: '개발', progress: 65, status: 'IN_PROGRESS', start: '2026-05-16', end: '2026-07-15' },
      { name: '시험', progress: 0, status: 'PENDING', start: '2026-07-16', end: '2026-07-31' },
    ]},
    { project: 'PRJ-002', stages: [
      { name: '요구분석', progress: 100, status: 'DONE', start: '2026-04-15', end: '2026-04-28' },
      { name: '설계', progress: 80, status: 'IN_PROGRESS', start: '2026-04-29', end: '2026-06-15' },
      { name: '개발', progress: 10, status: 'PENDING', start: '2026-06-16', end: '2026-08-01' },
      { name: '시험', progress: 0, status: 'PENDING', start: '2026-08-01', end: '2026-08-15' },
    ]},
  ]
};

// ── Utility Functions ──────────────────────────────────────────────────────

function statusBadge(status) {
  const map = {
    IN_PROGRESS: ['badge-info', '진행중'],
    COMPLETED: ['badge-success', '완료'],
    REVIEW: ['badge-warning', '검토중'],
    ON_HOLD: ['badge-gray', '보류'],
    DELAYED: ['badge-danger', '지연'],
    DRAFT: ['badge-gray', '초안'],
    APPROVED: ['badge-success', '승인'],
    REJECTED: ['badge-danger', '반려'],
    REQUESTED: ['badge-primary', '상신'],
    IN_REVIEW: ['badge-warning', '검토중'],
    WITHDRAWN: ['badge-gray', '회수'],
    PLANNED: ['badge-info', '계획'],
    PASS: ['badge-success', 'PASS'],
    FAIL: ['badge-danger', 'FAIL'],
    OPEN: ['badge-danger', 'OPEN'],
    RESOLVED: ['badge-success', '해결'],
    REVIEWING: ['badge-warning', '검토중'],
    DONE: ['badge-success', '완료'],
    PENDING: ['badge-gray', '대기'],
    HIGH: ['badge-danger', '높음'],
    MEDIUM: ['badge-warning', '중간'],
    LOW: ['badge-info', '낮음'],
    CRITICAL: ['badge-danger', '심각'],
  };
  const [cls, label] = map[status] || ['badge-gray', status];
  return `<span class="badge ${cls}">${label}</span>`;
}

function priorityBadge(p) {
  const map = { HIGH: ['badge-danger', '높음'], MEDIUM: ['badge-warning', '중간'], LOW: ['badge-info', '낮음'] };
  const [cls, label] = map[p] || ['badge-gray', p];
  return `<span class="badge ${cls}">${label}</span>`;
}

function progressBar(val, color = '') {
  const cls = val >= 80 ? 'success' : val >= 40 ? '' : 'warning';
  return `<div class="d-flex align-center gap-3">
    <div class="progress-bar-wrap flex-1"><div class="progress-bar ${color || cls}" style="width:${val}%"></div></div>
    <span style="font-size:11px;font-weight:700;color:var(--color-gray-600);min-width:28px">${val}%</span>
  </div>`;
}

function showToast(msg, type = 'default') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>${msg}`;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
}

// ── SVG Icons ─────────────────────────────────────────────────────────────
const ICONS = {
  dashboard: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  project: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
  document: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  approval: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  test: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v11m0 0H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4M9 14h6"/></svg>`,
  change: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  issue: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  resource: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  settings: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  plus: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  search: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  bell: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  user: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  download: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  patent: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
};
