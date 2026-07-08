// ── Pages ──────────────────────────────────────────────────────────────────

function renderDashboard() {
  const k = MOCK.kpi;
  return `
    <div class="page-header">
      <div>
        <div class="page-title">R&D 통합 대시보드</div>
        <div class="page-subtitle">전체 과제 현황 및 병목 지표를 한눈에 파악합니다.</div>
      </div>
      <div class="d-flex gap-3">
        <select class="form-control" style="min-width:120px"><option>2026년 상반기</option><option>2026년 하반기</option></select>
        <button class="btn btn-secondary btn-sm">${ICONS.download} 엑셀 다운로드</button>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="kpi-grid">
      <div class="kpi-card blue" onclick="navigate('projects')">
        <div class="kpi-label">진행 과제</div>
        <div class="kpi-value">${k.totalProjects}</div>
        <div class="kpi-change up">↑ 3건 전월 대비</div>
        <div class="kpi-icon">${ICONS.project}</div>
      </div>
      <div class="kpi-card danger" onclick="navigate('projects')">
        <div class="kpi-label">지연 과제</div>
        <div class="kpi-value">${k.delayedProjects}</div>
        <div class="kpi-change down">↑ 1건 전월 대비</div>
        <div class="kpi-icon">${ICONS.issue}</div>
      </div>
      <div class="kpi-card warning" onclick="navigate('approvals')">
        <div class="kpi-label">승인 대기</div>
        <div class="kpi-value">${k.pendingApproval}</div>
        <div class="kpi-change">D+3 평균 대기</div>
        <div class="kpi-icon">${ICONS.approval}</div>
      </div>
      <div class="kpi-card cyan" onclick="navigate('test-plans')">
        <div class="kpi-label">시험 대기</div>
        <div class="kpi-value">${k.pendingTest}</div>
        <div class="kpi-change">이번 주 예정 2건</div>
        <div class="kpi-icon">${ICONS.test}</div>
      </div>
      <div class="kpi-card gold" onclick="navigate('changes')">
        <div class="kpi-label">변경 미처리</div>
        <div class="kpi-value">${k.pendingChange}</div>
        <div class="kpi-change">긴급 1건 포함</div>
        <div class="kpi-icon">${ICONS.change}</div>
      </div>
      <div class="kpi-card warning" onclick="navigate('issues')">
        <div class="kpi-label">오픈 이슈</div>
        <div class="kpi-value">${k.openIssues}</div>
        <div class="kpi-change down">심각 2건 포함</div>
        <div class="kpi-icon">${ICONS.issue}</div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid-2 mb-5">
      <div class="card">
        <div class="card-header">
          <span class="card-title">과제 단계별 현황</span>
          <div class="d-flex gap-3">
            <button class="btn btn-ghost btn-sm">월</button>
            <button class="btn btn-secondary btn-sm">분기</button>
          </div>
        </div>
        <div class="card-body chart-panel">
          <canvas id="chart-stage"></canvas>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <span class="card-title">부서별 과제 분포</span>
        </div>
        <div class="card-body chart-panel">
          <canvas id="chart-dept"></canvas>
        </div>
      </div>
    </div>

    <!-- Lower Row -->
    <div class="grid-2-1">
      <!-- Recent Projects -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">최근 과제 현황</span>
          <button class="btn btn-ghost btn-sm" onclick="navigate('projects')">전체보기 →</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th>과제명</th><th>담당부서</th><th>우선순위</th><th>진행률</th><th>상태</th>
            </tr></thead>
            <tbody>
              ${MOCK.projects.slice(0, 5).map(p => `
                <tr onclick="navigate('project-detail','${p.id}')">
                  <td><span class="fw-bold">${p.name}</span><br><span class="text-muted" style="font-size:11px">${p.id}</span></td>
                  <td>${p.dept}</td>
                  <td>${priorityBadge(p.priority)}</td>
                  <td style="min-width:120px">${progressBar(p.progress)}</td>
                  <td>${statusBadge(p.status)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Approvals Pending -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">승인 대기함</span>
          <button class="btn btn-ghost btn-sm" onclick="navigate('approvals')">전체보기 →</button>
        </div>
        <div class="card-body" style="padding:0">
          ${MOCK.approvals.filter(a => ['REQUESTED','IN_REVIEW'].includes(a.status)).map(a => `
            <div style="padding:var(--space-4) var(--space-5);border-bottom:1px solid var(--color-gray-100);cursor:pointer" onclick="navigate('approvals')">
              <div class="d-flex align-center justify-between mb-2">
                <span style="font-size:13px;font-weight:700">${a.docTitle}</span>
                ${statusBadge(a.status)}
              </div>
              <div style="font-size:11px;color:var(--color-gray-500)">요청자: ${a.requester} · ${a.requestedAt}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderProjects() {
  return `
    <div class="page-header">
      <div>
        <div class="page-title">과제 관리</div>
        <div class="page-subtitle">총 ${MOCK.projects.length}건의 R&D 과제</div>
      </div>
      <button class="btn btn-primary" onclick="openModal('modal-project-new')">${ICONS.plus} 과제 등록</button>
    </div>

    <div class="filter-bar">
      <div class="search-box flex-1" style="max-width:280px">
        ${ICONS.search}<input type="text" placeholder="과제명 검색...">
      </div>
      <select class="form-control"><option value="">전체 부서</option><option>전문개발팀</option><option>제품개발1팀</option><option>연구개발팀</option></select>
      <select class="form-control"><option value="">전체 상태</option><option>진행중</option><option>완료</option><option>지연</option><option>보류</option></select>
      <select class="form-control"><option value="">전체 우선순위</option><option>높음</option><option>중간</option><option>낮음</option></select>
      <button class="btn btn-secondary">필터 초기화</button>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr>
            <th>과제ID</th><th>과제명</th><th>유형</th><th>담당부서</th><th>책임자</th>
            <th>우선순위</th><th>진행률</th><th>상태</th><th>종료일</th>
          </tr></thead>
          <tbody>
            ${MOCK.projects.map(p => `
              <tr onclick="navigate('project-detail','${p.id}')">
                <td><span class="text-primary fw-bold">${p.id}</span></td>
                <td><span class="fw-bold">${p.name}</span></td>
                <td><span class="badge badge-gray">${p.type}</span></td>
                <td>${p.dept}</td>
                <td>${p.owner}</td>
                <td>${priorityBadge(p.priority)}</td>
                <td style="min-width:140px">${progressBar(p.progress)}</td>
                <td>${statusBadge(p.status)}</td>
                <td><span class="text-muted">${p.endDate}</span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- 과제 등록 모달 -->
    <div class="modal-overlay" id="modal-project-new" onclick="if(event.target===this)closeModal('modal-project-new')">
      <div class="modal">
        <div class="modal-header">
          <span class="modal-title">신규 과제 등록</span>
          <button class="icon-btn" onclick="closeModal('modal-project-new')">${ICONS.x}</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group full">
              <label>과제명 <span class="required">*</span></label>
              <input class="form-control" placeholder="과제명을 입력하세요">
            </div>
            <div class="form-group">
              <label>과제 유형 <span class="required">*</span></label>
              <select class="form-control"><option>운영자동화</option><option>분석/검토/비교</option><option>AI/지식지원</option></select>
            </div>
            <div class="form-group">
              <label>우선순위 <span class="required">*</span></label>
              <select class="form-control"><option>HIGH</option><option>MEDIUM</option><option>LOW</option></select>
            </div>
            <div class="form-group">
              <label>담당 부서 <span class="required">*</span></label>
              <select class="form-control"><option>전문개발팀</option><option>제품개발1팀</option><option>제품개발2팀</option><option>연구개발팀</option></select>
            </div>
            <div class="form-group">
              <label>책임자 <span class="required">*</span></label>
              <input class="form-control" placeholder="이름">
            </div>
            <div class="form-group">
              <label>시작일 <span class="required">*</span></label>
              <input type="date" class="form-control" value="2026-07-01">
            </div>
            <div class="form-group">
              <label>종료(목표)일</label>
              <input type="date" class="form-control">
            </div>
            <div class="form-group full">
              <label>과제 목표</label>
              <textarea class="form-control" rows="3" placeholder="과제의 주요 목표를 기재하세요"></textarea>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal('modal-project-new')">취소</button>
          <button class="btn btn-ghost">임시저장</button>
          <button class="btn btn-primary" onclick="closeModal('modal-project-new');showToast('과제가 등록되었습니다.','success')">${ICONS.check} 저장</button>
        </div>
      </div>
    </div>
  `;
}

function renderProjectDetail(projectId) {
  const p = MOCK.projects.find(x => x.id === projectId) || MOCK.projects[0];
  const stages = (MOCK.projectStages.find(s => s.project === p.id) || MOCK.projectStages[0]).stages;
  const docs = MOCK.documents.filter(d => d.project === p.id);
  const issues = MOCK.issues.filter(i => i.project === p.id);
  const changes = MOCK.changes.filter(c => c.project === p.id);

  return `
    <div class="page-header">
      <div>
        <div class="d-flex align-center gap-3 mb-2">
          <button class="btn btn-ghost btn-sm" onclick="navigate('projects')">← 목록</button>
          <span class="badge badge-primary">${p.id}</span>
          ${statusBadge(p.status)}
        </div>
        <div class="page-title">${p.name}</div>
        <div class="page-subtitle">${p.dept} · 책임자: ${p.owner} · ${p.startDate} ~ ${p.endDate}</div>
      </div>
      <div class="d-flex gap-3">
        <button class="btn btn-secondary">수정</button>
        <button class="btn btn-primary">${ICONS.plus} 연결 추가</button>
      </div>
    </div>

    <!-- 요약 카드 -->
    <div class="grid-3 mb-5">
      <div class="card"><div class="card-body" style="text-align:center">
        <div class="text-muted" style="font-size:11px;margin-bottom:8px">전체 진행률</div>
        <div style="font-size:36px;font-weight:800;color:var(--color-primary)">${p.progress}%</div>
        <div class="mt-3">${progressBar(p.progress)}</div>
      </div></div>
      <div class="card"><div class="card-body" style="text-align:center">
        <div class="text-muted" style="font-size:11px;margin-bottom:8px">연결 문서</div>
        <div style="font-size:36px;font-weight:800">${docs.length}</div>
        <div style="font-size:12px;color:var(--color-gray-500)">승인완료 ${docs.filter(d=>d.status==='APPROVED').length}건</div>
      </div></div>
      <div class="card"><div class="card-body" style="text-align:center">
        <div class="text-muted" style="font-size:11px;margin-bottom:8px">오픈 이슈</div>
        <div style="font-size:36px;font-weight:800;color:var(--color-danger)">${issues.filter(i=>i.status==='OPEN').length}</div>
        <div style="font-size:12px;color:var(--color-gray-500)">전체 ${issues.length}건</div>
      </div></div>
    </div>

    <!-- 탭 영역 -->
    <div class="card">
      <div class="card-body">
        <div class="tabs" id="detail-tabs">
          <button class="tab-btn active" data-tab="tab-stages">단계/마일스톤</button>
          <button class="tab-btn" data-tab="tab-docs">문서 (${docs.length})</button>
          <button class="tab-btn" data-tab="tab-issues">이슈 (${issues.length})</button>
          <button class="tab-btn" data-tab="tab-changes">변경 (${changes.length})</button>
          <button class="tab-btn" data-tab="tab-info">기본정보</button>
        </div>

        <div class="tab-content active" id="tab-stages">
          <div style="display:flex;flex-direction:column;gap:var(--space-4)">
            ${stages.map(s => `
              <div style="display:flex;align-items:center;gap:var(--space-5);padding:var(--space-4);border-radius:var(--radius-md);border:1px solid var(--color-gray-200)">
                <div style="min-width:90px;font-size:13px;font-weight:700">${s.name}</div>
                <div style="flex:1">${progressBar(s.progress)}</div>
                <div style="min-width:80px;text-align:right">${statusBadge(s.status)}</div>
                <div style="min-width:180px;font-size:11px;color:var(--color-gray-500)">${s.start} ~ ${s.end}</div>
              </div>`).join('')}
          </div>
        </div>

        <div class="tab-content" id="tab-docs">
          <table><thead><tr><th>문서ID</th><th>제목</th><th>유형</th><th>버전</th><th>작성자</th><th>상태</th></tr></thead>
          <tbody>
            ${docs.length ? docs.map(d => `
              <tr onclick="navigate('documents')">
                <td><span class="text-primary fw-bold">${d.id}</span></td>
                <td>${d.title}</td>
                <td><span class="badge badge-gray">${d.type}</span></td>
                <td>${d.version}</td><td>${d.author}</td>
                <td>${statusBadge(d.status)}</td>
              </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--color-gray-400)">연결된 문서가 없습니다.</td></tr>'}
          </tbody></table>
        </div>

        <div class="tab-content" id="tab-issues">
          <table><thead><tr><th>이슈ID</th><th>제목</th><th>유형</th><th>심각도</th><th>담당자</th><th>기한</th><th>상태</th></tr></thead>
          <tbody>
            ${issues.length ? issues.map(i => `
              <tr onclick="navigate('issues')">
                <td><span class="text-primary fw-bold">${i.id}</span></td>
                <td>${i.title}</td>
                <td><span class="badge badge-gray">${i.type}</span></td>
                <td>${statusBadge(i.severity)}</td>
                <td>${i.owner}</td><td>${i.dueDate}</td>
                <td>${statusBadge(i.status)}</td>
              </tr>`).join('') : '<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--color-gray-400)">등록된 이슈가 없습니다.</td></tr>'}
          </tbody></table>
        </div>

        <div class="tab-content" id="tab-changes">
          <table><thead><tr><th>변경ID</th><th>제목</th><th>긴급도</th><th>요청자</th><th>상태</th><th>요청일</th></tr></thead>
          <tbody>
            ${changes.length ? changes.map(c => `
              <tr onclick="navigate('changes')">
                <td><span class="text-primary fw-bold">${c.id}</span></td>
                <td>${c.title}</td>
                <td>${priorityBadge(c.urgency)}</td>
                <td>${c.requester}</td>
                <td>${statusBadge(c.status)}</td>
                <td>${c.requestedAt}</td>
              </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--color-gray-400)">변경요청 없음</td></tr>'}
          </tbody></table>
        </div>

        <div class="tab-content" id="tab-info">
          <div class="form-grid">
            <div class="form-group"><label>과제ID</label><div class="form-control" style="background:var(--color-gray-50)">${p.id}</div></div>
            <div class="form-group"><label>과제명</label><div class="form-control" style="background:var(--color-gray-50)">${p.name}</div></div>
            <div class="form-group"><label>유형</label><div class="form-control" style="background:var(--color-gray-50)">${p.type}</div></div>
            <div class="form-group"><label>담당부서</label><div class="form-control" style="background:var(--color-gray-50)">${p.dept}</div></div>
            <div class="form-group"><label>책임자</label><div class="form-control" style="background:var(--color-gray-50)">${p.owner}</div></div>
            <div class="form-group"><label>우선순위</label><div class="form-control" style="background:var(--color-gray-50)">${p.priority}</div></div>
            <div class="form-group"><label>시작일</label><div class="form-control" style="background:var(--color-gray-50)">${p.startDate}</div></div>
            <div class="form-group"><label>종료일</label><div class="form-control" style="background:var(--color-gray-50)">${p.endDate}</div></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderDocuments() {
  return `
    <div class="page-header">
      <div>
        <div class="page-title">설계/기술문서</div>
        <div class="page-subtitle">문서 등록, 버전관리, 승인 요청</div>
      </div>
      <button class="btn btn-primary" onclick="openModal('modal-doc-new')">${ICONS.plus} 문서 등록</button>
    </div>

    <div class="filter-bar">
      <div class="search-box flex-1" style="max-width:280px">
        ${ICONS.search}<input type="text" placeholder="문서명 검색...">
      </div>
      <select class="form-control"><option>전체 유형</option><option>설계기준</option><option>승인원</option><option>시험문서</option><option>규격서</option></select>
      <select class="form-control"><option>전체 상태</option><option>초안</option><option>상신</option><option>검토중</option><option>승인</option><option>반려</option></select>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>문서ID</th><th>제목</th><th>유형</th><th>연결과제</th><th>버전</th><th>작성자</th><th>상태</th><th>수정일</th><th>액션</th></tr></thead>
          <tbody>
            ${MOCK.documents.map(d => `
              <tr>
                <td><span class="text-primary fw-bold">${d.id}</span></td>
                <td><span class="fw-bold">${d.title}</span></td>
                <td><span class="badge badge-gray">${d.type}</span></td>
                <td><span class="text-primary" style="cursor:pointer" onclick="navigate('project-detail','${d.project}')">${d.project}</span></td>
                <td><span class="badge badge-gray">${d.version}</span></td>
                <td>${d.author}</td>
                <td>${statusBadge(d.status)}</td>
                <td class="text-muted">${d.updatedAt}</td>
                <td>
                  ${d.status === 'DRAFT' || d.status === 'REJECTED'
                    ? `<button class="btn btn-primary btn-sm" onclick="event.stopPropagation();showToast('승인 상신 완료','success')">승인 상신</button>`
                    : `<button class="btn btn-secondary btn-sm">상세</button>`}
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- 문서 등록 모달 -->
    <div class="modal-overlay" id="modal-doc-new" onclick="if(event.target===this)closeModal('modal-doc-new')">
      <div class="modal">
        <div class="modal-header">
          <span class="modal-title">문서 등록</span>
          <button class="icon-btn" onclick="closeModal('modal-doc-new')">${ICONS.x}</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group">
              <label>문서 유형 <span class="required">*</span></label>
              <select class="form-control"><option>설계기준</option><option>승인원</option><option>시험문서</option><option>규격서</option><option>매뉴얼</option></select>
            </div>
            <div class="form-group">
              <label>연결 과제 <span class="required">*</span></label>
              <select class="form-control">${MOCK.projects.map(p=>`<option value="${p.id}">${p.id} - ${p.name}</option>`).join('')}</select>
            </div>
            <div class="form-group full">
              <label>문서 제목 <span class="required">*</span></label>
              <input class="form-control" placeholder="문서명 입력">
            </div>
            <div class="form-group">
              <label>버전 <span class="required">*</span></label>
              <input class="form-control" value="v1.0">
            </div>
            <div class="form-group">
              <label>작성자 <span class="required">*</span></label>
              <input class="form-control" value="${MOCK.user.name}">
            </div>
            <div class="form-group full">
              <label>파일 첨부</label>
              <input type="file" class="form-control">
            </div>
            <div class="form-group full">
              <label>메모</label>
              <textarea class="form-control" rows="2" placeholder="추가 설명"></textarea>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal('modal-doc-new')">취소</button>
          <button class="btn btn-primary" onclick="closeModal('modal-doc-new');showToast('문서가 등록되었습니다.','success')">${ICONS.check} 저장</button>
        </div>
      </div>
    </div>
  `;
}

function renderApprovals() {
  return `
    <div class="page-header">
      <div>
        <div class="page-title">승인원 결재함</div>
        <div class="page-subtitle">상신된 문서를 검토하고 승인/반려 처리합니다.</div>
      </div>
    </div>

    <div class="filter-bar">
      <div class="search-box flex-1" style="max-width:280px">
        ${ICONS.search}<input type="text" placeholder="문서명 검색...">
      </div>
      <select class="form-control"><option>전체 상태</option><option>상신됨</option><option>검토중</option><option>승인</option><option>반려</option></select>
      <select class="form-control"><option>전체 (내가 검토/승인)</option><option>내가 요청한 건</option></select>
    </div>

    ${MOCK.approvals.map(a => {
      const steps = ['상신', '1차 검토', '최종 승인'];
      return `
      <div class="card mb-4">
        <div class="card-body">
          <div class="d-flex align-center justify-between mb-4">
            <div>
              <span class="badge badge-gray" style="margin-right:8px">${a.id}</span>
              <span style="font-size:16px;font-weight:800">${a.docTitle}</span>
            </div>
            <div class="d-flex gap-3 align-center">
              ${statusBadge(a.status)}
              <span class="text-muted" style="font-size:12px">${a.requestedAt}</span>
            </div>
          </div>

          <div class="approval-steps mb-4">
            ${steps.map((s, i) => {
              let cls = i < a.step - 1 ? 'done' : i === a.step - 1 ? 'active' : '';
              if (a.status === 'REJECTED' && i === a.step - 1) cls = 'rejected';
              if (a.status === 'APPROVED') cls = 'done';
              return `<div class="approval-step ${cls}">
                <div class="approval-step-circle">${i < a.step - 1 || a.status === 'APPROVED' ? ICONS.check : i + 1}</div>
                <div class="approval-step-label">${s}</div>
              </div>`;
            }).join('')}
          </div>

          <div style="background:var(--color-gray-50);border-radius:var(--radius-md);padding:var(--space-4);margin-bottom:var(--space-4)">
            <div style="font-size:12px;font-weight:700;color:var(--color-gray-500);margin-bottom:4px">검토 의견</div>
            <div style="font-size:13px">${a.comment || '(의견 없음)'}</div>
          </div>

          <div class="d-flex gap-3" style="justify-content:flex-end">
            ${['REQUESTED','IN_REVIEW'].includes(a.status) ? `
              <button class="btn btn-danger btn-sm" onclick="showToast('반려 처리되었습니다.','danger')">반려</button>
              <button class="btn btn-warning btn-sm" onclick="showToast('보류 처리되었습니다.')">보류</button>
              <button class="btn btn-success btn-sm" onclick="showToast('승인 완료되었습니다.','success')">${ICONS.check} 승인</button>
            ` : `<button class="btn btn-secondary btn-sm">이력 보기</button>`}
          </div>
        </div>
      </div>`;
    }).join('')}
  `;
}

function renderTestPlans() {
  return `
    <div class="page-header">
      <div>
        <div class="page-title">시험 계획</div>
        <div class="page-subtitle">시험 계획 수립 및 결과 관리</div>
      </div>
      <button class="btn btn-primary" onclick="openModal('modal-test-new')">${ICONS.plus} 시험계획 등록</button>
    </div>

    <div class="card mb-5">
      <div class="table-wrap">
        <table>
          <thead><tr><th>시험ID</th><th>시험명</th><th>연결과제</th><th>유형</th><th>샘플수</th><th>계획일</th><th>담당자</th><th>상태</th></tr></thead>
          <tbody>
            ${MOCK.testPlans.map(t => `
              <tr onclick="navigate('test-results')">
                <td><span class="text-primary fw-bold">${t.id}</span></td>
                <td><span class="fw-bold">${t.name}</span></td>
                <td><span class="text-primary">${t.project}</span></td>
                <td><span class="badge badge-gray">${t.type}</span></td>
                <td style="text-align:center">${t.sampleCount}</td>
                <td>${t.plannedDate}</td>
                <td>${t.owner}</td>
                <td>${statusBadge(t.status)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="page-header mt-5">
      <div>
        <div class="page-title" style="font-size:18px">시험 결과</div>
      </div>
      <button class="btn btn-primary btn-sm" onclick="openModal('modal-result-new')">${ICONS.plus} 결과 등록</button>
    </div>
    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>결과ID</th><th>시험ID</th><th>판정</th><th>측정값 요약</th><th>시험일</th><th>담당자</th><th>재시험</th></tr></thead>
          <tbody>
            ${MOCK.testResults.map(r => `
              <tr>
                <td><span class="text-primary fw-bold">${r.id}</span></td>
                <td>${r.testId}</td>
                <td>${statusBadge(r.judgment)}</td>
                <td style="max-width:280px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r.measuredValue}</td>
                <td>${r.testedAt}</td>
                <td>${r.tester}</td>
                <td>${r.retest ? '<span class="badge badge-warning">재시험 필요</span>' : '<span class="badge badge-success">불필요</span>'}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- 시험계획 등록 모달 -->
    <div class="modal-overlay" id="modal-test-new" onclick="if(event.target===this)closeModal('modal-test-new')">
      <div class="modal">
        <div class="modal-header">
          <span class="modal-title">시험계획 등록</span>
          <button class="icon-btn" onclick="closeModal('modal-test-new')">${ICONS.x}</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group full"><label>시험명 <span class="required">*</span></label><input class="form-control" placeholder="시험명"></div>
            <div class="form-group"><label>연결 과제</label><select class="form-control">${MOCK.projects.map(p=>`<option>${p.id} - ${p.name}</option>`).join('')}</select></div>
            <div class="form-group"><label>시험 유형</label><select class="form-control"><option>인증시험</option><option>기능시험</option><option>신뢰성시험</option><option>성능시험</option></select></div>
            <div class="form-group"><label>계획일 <span class="required">*</span></label><input type="date" class="form-control"></div>
            <div class="form-group"><label>샘플 수</label><input type="number" class="form-control" value="1"></div>
            <div class="form-group"><label>담당자</label><input class="form-control" value="${MOCK.user.name}"></div>
            <div class="form-group full"><label>시험 조건</label><textarea class="form-control" rows="3" placeholder="시험 조건 상세"></textarea></div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal('modal-test-new')">취소</button>
          <button class="btn btn-primary" onclick="closeModal('modal-test-new');showToast('시험계획이 등록되었습니다.','success')">${ICONS.check} 저장</button>
        </div>
      </div>
    </div>
    <!-- 시험결과 등록 모달 -->
    <div class="modal-overlay" id="modal-result-new" onclick="if(event.target===this)closeModal('modal-result-new')">
      <div class="modal">
        <div class="modal-header">
          <span class="modal-title">시험결과 등록</span>
          <button class="icon-btn" onclick="closeModal('modal-result-new')">${ICONS.x}</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group"><label>시험 ID <span class="required">*</span></label><select class="form-control">${MOCK.testPlans.map(t=>`<option>${t.id}</option>`).join('')}</select></div>
            <div class="form-group"><label>판정 <span class="required">*</span></label><select class="form-control"><option>PASS</option><option>FAIL</option><option>조건부PASS</option></select></div>
            <div class="form-group"><label>시험일 <span class="required">*</span></label><input type="date" class="form-control"></div>
            <div class="form-group"><label>담당자</label><input class="form-control" value="${MOCK.user.name}"></div>
            <div class="form-group full"><label>측정값 / 결과 요약</label><textarea class="form-control" rows="3"></textarea></div>
            <div class="form-group full"><label>이상 원인 (FAIL 시)</label><textarea class="form-control" rows="2"></textarea></div>
            <div class="form-group"><label>재시험 여부</label><select class="form-control"><option>불필요</option><option>필요</option></select></div>
            <div class="form-group"><label>첨부파일</label><input type="file" class="form-control"></div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal('modal-result-new')">취소</button>
          <button class="btn btn-primary" onclick="closeModal('modal-result-new');showToast('시험결과가 등록되었습니다.','success')">${ICONS.check} 저장</button>
        </div>
      </div>
    </div>
  `;
}

function renderChanges() {
  return `
    <div class="page-header">
      <div>
        <div class="page-title">변경 관리 (ECR/ECO)</div>
        <div class="page-subtitle">변경 요청 등록 및 검토/승인 처리</div>
      </div>
      <button class="btn btn-primary" onclick="openModal('modal-change-new')">${ICONS.plus} 변경요청 등록</button>
    </div>

    ${MOCK.changes.map(c => `
      <div class="card mb-4">
        <div class="card-header">
          <div class="d-flex align-center gap-3">
            <span class="badge badge-gray">${c.id}</span>
            <span class="card-title">${c.title}</span>
            ${priorityBadge(c.urgency)}
          </div>
          <div class="d-flex align-center gap-3">
            ${statusBadge(c.status)}
            <span class="text-muted" style="font-size:12px">${c.requestedAt}</span>
          </div>
        </div>
        <div class="card-body">
          <div class="grid-2">
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--color-gray-500);margin-bottom:4px">변경 사유</div>
              <div style="font-size:13px">${c.reason}</div>
            </div>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--color-gray-500);margin-bottom:4px">영향 범위</div>
              <div style="font-size:13px">${c.impactScope}</div>
            </div>
          </div>
          <div class="d-flex gap-3 mt-4" style="justify-content:flex-end">
            <span class="text-muted" style="font-size:12px;align-self:center">요청자: ${c.requester}</span>
            ${c.status !== 'APPROVED' ? `
              <button class="btn btn-secondary btn-sm">반려</button>
              <button class="btn btn-primary btn-sm" onclick="showToast('변경 승인 처리되었습니다.','success')">${ICONS.check} 승인</button>
            ` : `<button class="btn btn-secondary btn-sm">이력 보기</button>`}
          </div>
        </div>
      </div>`).join('')}

    <!-- 변경요청 등록 모달 -->
    <div class="modal-overlay" id="modal-change-new" onclick="if(event.target===this)closeModal('modal-change-new')">
      <div class="modal">
        <div class="modal-header">
          <span class="modal-title">변경요청(ECR) 등록</span>
          <button class="icon-btn" onclick="closeModal('modal-change-new')">${ICONS.x}</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group full"><label>변경 제목 <span class="required">*</span></label><input class="form-control" placeholder="변경 내용을 요약하세요"></div>
            <div class="form-group"><label>연결 과제</label><select class="form-control">${MOCK.projects.map(p=>`<option>${p.id} - ${p.name}</option>`).join('')}</select></div>
            <div class="form-group"><label>긴급도 <span class="required">*</span></label><select class="form-control"><option>HIGH</option><option>MEDIUM</option><option>LOW</option></select></div>
            <div class="form-group full"><label>변경 사유 <span class="required">*</span></label><textarea class="form-control" rows="3"></textarea></div>
            <div class="form-group full"><label>영향 범위</label><textarea class="form-control" rows="3" placeholder="영향 받는 문서, 부품, 시험 등을 기술"></textarea></div>
            <div class="form-group"><label>대상 문서</label><select class="form-control"><option>선택 없음</option>${MOCK.documents.map(d=>`<option>${d.id} - ${d.title}</option>`).join('')}</select></div>
            <div class="form-group"><label>변경 전 버전</label><input class="form-control" placeholder="예: v1.0"></div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal('modal-change-new')">취소</button>
          <button class="btn btn-primary" onclick="closeModal('modal-change-new');showToast('변경요청이 등록되었습니다.','success')">${ICONS.check} 등록</button>
        </div>
      </div>
    </div>
  `;
}

function renderIssues() {
  const cols = [
    { key: 'OPEN', label: '오픈', color: 'var(--color-danger)' },
    { key: 'IN_PROGRESS', label: '처리중', color: 'var(--color-warning)' },
    { key: 'ON_HOLD', label: '보류', color: 'var(--color-gray-400)' },
    { key: 'RESOLVED', label: '해결', color: 'var(--color-success)' },
  ];

  const severityClass = { CRITICAL: 'severity-critical', HIGH: 'severity-high', MEDIUM: 'severity-medium', LOW: 'severity-low' };

  return `
    <div class="page-header">
      <div>
        <div class="page-title">이슈 / 리스크 보드</div>
        <div class="page-subtitle">총 ${MOCK.issues.length}건 · 오픈 ${MOCK.issues.filter(i=>i.status==='OPEN').length}건</div>
      </div>
      <div class="d-flex gap-3">
        <div class="d-flex gap-2" style="background:var(--color-gray-100);border-radius:var(--radius-md);padding:4px">
          <button class="btn btn-primary btn-sm">칸반</button>
          <button class="btn btn-ghost btn-sm">리스트</button>
        </div>
        <button class="btn btn-primary" onclick="openModal('modal-issue-new')">${ICONS.plus} 이슈 등록</button>
      </div>
    </div>

    <div class="kanban-board">
      ${cols.map(col => {
        const items = MOCK.issues.filter(i => i.status === col.key);
        return `
          <div class="kanban-col">
            <div class="kanban-col-header">
              <span class="kanban-col-title" style="color:${col.color}">${col.label}</span>
              <span class="kanban-count">${items.length}</span>
            </div>
            <div class="kanban-cards">
              ${items.map(i => `
                <div class="kanban-card ${severityClass[i.severity] || ''}">
                  <div class="kanban-card-title">${i.title}</div>
                  <div style="margin-bottom:8px">${statusBadge(i.severity)}</div>
                  <div class="kanban-card-meta">
                    <span>${i.owner}</span>
                    <span>~${i.dueDate}</span>
                  </div>
                  <div style="font-size:11px;color:var(--color-gray-500);margin-top:6px">${i.project}</div>
                </div>`).join('')}
            </div>
          </div>`;
      }).join('')}
    </div>

    <!-- 이슈 등록 모달 -->
    <div class="modal-overlay" id="modal-issue-new" onclick="if(event.target===this)closeModal('modal-issue-new')">
      <div class="modal">
        <div class="modal-header">
          <span class="modal-title">이슈 등록</span>
          <button class="icon-btn" onclick="closeModal('modal-issue-new')">${ICONS.x}</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group full"><label>이슈 제목 <span class="required">*</span></label><input class="form-control" placeholder="이슈 제목 입력"></div>
            <div class="form-group"><label>이슈 유형</label><select class="form-control"><option>결함</option><option>보류</option><option>리스크</option></select></div>
            <div class="form-group"><label>심각도 <span class="required">*</span></label><select class="form-control"><option>CRITICAL</option><option>HIGH</option><option>MEDIUM</option><option>LOW</option></select></div>
            <div class="form-group"><label>연결 과제</label><select class="form-control">${MOCK.projects.map(p=>`<option>${p.id}</option>`).join('')}</select></div>
            <div class="form-group"><label>담당자 <span class="required">*</span></label><input class="form-control" value="${MOCK.user.name}"></div>
            <div class="form-group"><label>목표 처리일</label><input type="date" class="form-control"></div>
            <div class="form-group full"><label>이슈 내용 <span class="required">*</span></label><textarea class="form-control" rows="3"></textarea></div>
            <div class="form-group full"><label>조치 계획</label><textarea class="form-control" rows="2"></textarea></div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal('modal-issue-new')">취소</button>
          <button class="btn btn-primary" onclick="closeModal('modal-issue-new');showToast('이슈가 등록되었습니다.','success')">${ICONS.check} 저장</button>
        </div>
      </div>
    </div>
  `;
}
