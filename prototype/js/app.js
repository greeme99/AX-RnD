// ── SPA Router & App Controller ──────────────────────────────────────────

let currentPage = 'dashboard';
let currentParam = null;

const MENU = [
  { id: 'dashboard', label: '대시보드', icon: 'dashboard', section: '메인' },
  { id: 'projects', label: '과제 관리', icon: 'project', section: '업무', badge: null },
  { id: 'documents', label: '설계/기술문서', icon: 'document', section: '업무' },
  { id: 'approvals', label: '승인원 결재함', icon: 'approval', section: '업무', badge: 7 },
  { id: 'test-plans', label: '시험/검증', icon: 'test', section: '업무' },
  { id: 'changes', label: '변경 관리', icon: 'change', section: '업무', badge: 4 },
  { id: 'issues', label: '이슈/리스크', icon: 'issue', section: '업무', badge: 11 },
  { id: 'settings', label: '시스템 관리', icon: 'settings', section: '설정' },
];

function navigate(page, param = null) {
  currentPage = page;
  currentParam = param;
  render();
  window.scrollTo(0, 0);
}

function render() {
  renderSidebar();
  renderHeader();
  renderContent();
}

function renderSidebar() {
  const sections = [...new Set(MENU.map(m => m.section))];
  document.getElementById('sidebar-nav').innerHTML = sections.map(sec => `
    <div class="nav-section">
      <div class="nav-section-label">${sec}</div>
      ${MENU.filter(m => m.section === sec).map(m => `
        <div class="nav-item ${currentPage === m.id || (m.id !== 'dashboard' && currentPage === 'project-detail' && m.id === 'projects') ? 'active' : ''}"
             onclick="navigate('${m.id}')">
          <span class="nav-icon">${ICONS[m.icon] || ''}</span>
          ${m.label}
          ${m.badge ? `<span class="nav-badge">${m.badge}</span>` : ''}
        </div>`).join('')}
    </div>`).join('');
}

function renderHeader() {
  const titles = {
    dashboard: 'R&D 통합 대시보드',
    projects: '과제 관리',
    'project-detail': '과제 상세',
    documents: '설계/기술문서',
    approvals: '승인원 결재함',
    'test-plans': '시험/검증',
    changes: '변경 관리',
    issues: '이슈/리스크 보드',
    settings: '시스템 관리',
  };
  document.getElementById('header-title').textContent = titles[currentPage] || 'AX Platform';
}

function renderContent() {
  const el = document.getElementById('content-area');
  let html = '';

  switch (currentPage) {
    case 'dashboard': html = renderDashboard(); break;
    case 'projects': html = renderProjects(); break;
    case 'project-detail': html = renderProjectDetail(currentParam); break;
    case 'documents': html = renderDocuments(); break;
    case 'approvals': html = renderApprovals(); break;
    case 'test-plans': html = renderTestPlans(); break;
    case 'changes': html = renderChanges(); break;
    case 'issues': html = renderIssues(); break;
    case 'settings': html = renderSettings(); break;
    default: html = renderDashboard();
  }

  el.innerHTML = html;

  // Tab handling
  const tabs = el.querySelectorAll('.tab-btn');
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.card') || btn.closest('.main-area') || el;
      parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  // Charts
  if (currentPage === 'dashboard') {
    renderCharts();
  }
}

function renderSettings() {
  return `
    <div class="page-header">
      <div>
        <div class="page-title">시스템 관리</div>
        <div class="page-subtitle">역할, 메뉴 권한, 코드, 사용자 관리</div>
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><span class="card-title">역할 & 권한 관리</span><button class="btn btn-primary btn-sm">${ICONS.plus} 역할 추가</button></div>
        <div class="table-wrap"><table>
          <thead><tr><th>역할ID</th><th>역할명</th><th>권한 개요</th></tr></thead>
          <tbody>
            <tr><td>ROLE-ADM</td><td>시스템 관리자</td><td>전체 접근</td></tr>
            <tr><td>ROLE-PMO</td><td>R&D PM/관리자</td><td>과제/자원/대시보드 통제</td></tr>
            <tr><td>ROLE-ENG</td><td>연구원/설계자</td><td>등록 및 수정</td></tr>
            <tr><td>ROLE-REV</td><td>검토자</td><td>검토 의견 작성</td></tr>
            <tr><td>ROLE-APR</td><td>승인자</td><td>최종 승인/반려</td></tr>
            <tr><td>ROLE-QA</td><td>시험/품질 담당</td><td>시험 관리</td></tr>
          </tbody>
        </table></div>
      </div>
      <div class="card">
        <div class="card-header"><span class="card-title">공통 코드 관리</span><button class="btn btn-primary btn-sm">${ICONS.plus} 코드 추가</button></div>
        <div class="card-body">
          <div class="form-group mb-4"><label>코드 그룹</label>
            <select class="form-control"><option>과제 유형</option><option>문서 유형</option><option>시험 유형</option><option>이슈 유형</option></select>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>코드값</th><th>코드명</th><th>순서</th><th>활성</th></tr></thead>
            <tbody>
              <tr><td>CERT_TEST</td><td>인증시험</td><td>1</td><td><span class="badge badge-success">활성</span></td></tr>
              <tr><td>FUNC_TEST</td><td>기능시험</td><td>2</td><td><span class="badge badge-success">활성</span></td></tr>
              <tr><td>PERF_TEST</td><td>성능시험</td><td>3</td><td><span class="badge badge-success">활성</span></td></tr>
            </tbody>
          </table></div>
        </div>
      </div>
    </div>
  `;
}

function renderCharts() {
  // Stage chart
  const ctxStage = document.getElementById('chart-stage');
  if (ctxStage && window.Chart) {
    new Chart(ctxStage, {
      type: 'bar',
      data: {
        labels: ['요구분석', '설계', '개발', '시험', '완료'],
        datasets: [{
          label: '과제 수',
          data: [2, 5, 8, 3, 6],
          backgroundColor: ['#E8F0FD','#DBEAFE','#1B6FDE','#F59E0B','#10B981'],
          borderRadius: 8,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, grid: { color: '#F1F5F9' } }, x: { grid: { display: false } } }
      }
    });
  }

  // Dept chart
  const ctxDept = document.getElementById('chart-dept');
  if (ctxDept && window.Chart) {
    new Chart(ctxDept, {
      type: 'doughnut',
      data: {
        labels: ['전문개발팀', '제품개발1팀', '제품개발2팀', '연구개발팀', '개발팀'],
        datasets: [{
          data: [8, 5, 4, 4, 3],
          backgroundColor: ['#1B6FDE','#0ABDE3','#F0A500','#10B981','#8B5CF6'],
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'right', labels: { font: { size: 11 }, padding: 12 } } },
        cutout: '65%',
      }
    });
  }
}

// ── Boot ──────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  render();
});
