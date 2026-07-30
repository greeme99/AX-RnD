// API 기본 URL
const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4080';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('ax_token');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> ?? {}),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message ?? `HTTP ${res.status}`);
  }
  return res.json();
}

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authApi = {
  login: (email: string, password: string) =>
    request<{ accessToken: string; user: any }>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request<any>('/api/v1/auth/me'),
  sso: (accessToken: string) =>
    request<{ accessToken: string; user: any }>('/api/v1/auth/sso', {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
};

// ── Dashboard ─────────────────────────────────────────────────────────────────
export const dashboardApi = {
  getKpi: () => request<any>('/api/v1/dashboard'),
  getProjectStatus: () => request<any>('/api/v1/dashboard/project-status'),
};

// ── Projects ──────────────────────────────────────────────────────────────────
export const projectsApi = {
  list: (params?: Record<string, any>) =>
    request<any>(`/api/v1/projects?${new URLSearchParams(params as any).toString()}`),
  get: (id: string) => request<any>(`/api/v1/projects/${id}`),
  create: (data: any) =>
    request<any>('/api/v1/projects', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) =>
    request<any>(`/api/v1/projects/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  addStage: (id: string, data: any) =>
    request<any>(`/api/v1/projects/${id}/stages`, { method: 'POST', body: JSON.stringify(data) }),
};

// ── Documents ─────────────────────────────────────────────────────────────────
export const documentsApi = {
  list: (params?: Record<string, any>) =>
    request<any>(`/api/v1/documents?${new URLSearchParams(params as any).toString()}`),
  get: (id: string) => request<any>(`/api/v1/documents/${id}`),
  create: (data: any) =>
    request<any>('/api/v1/documents', { method: 'POST', body: JSON.stringify(data) }),
};

// ── Approvals ─────────────────────────────────────────────────────────────────
export const approvalsApi = {
  list: (params?: Record<string, any>) =>
    request<any>(`/api/v1/approval-requests?${new URLSearchParams(params as any).toString()}`),
  get: (id: string) => request<any>(`/api/v1/approval-requests/${id}`),
  submit: (data: { documentId: string; approverId: string; comment?: string }) =>
    request<any>('/api/v1/approval-requests', { method: 'POST', body: JSON.stringify(data) }),
  approve: (id: string, comment?: string) =>
    request<any>(`/api/v1/approval-requests/${id}/approve`, {
      method: 'POST', body: JSON.stringify({ comment }),
    }),
  reject: (id: string, rejectReason: string) =>
    request<any>(`/api/v1/approval-requests/${id}/reject`, {
      method: 'POST', body: JSON.stringify({ rejectReason }),
    }),
  resubmit: (id: string, comment?: string) =>
    request<any>(`/api/v1/approval-requests/${id}/resubmit`, {
      method: 'POST', body: JSON.stringify({ comment }),
    }),
};

// ── Tests ─────────────────────────────────────────────────────────────────────
export const testsApi = {
  listPlans: (params?: Record<string, any>) =>
    request<any>(`/api/v1/test-plans?${new URLSearchParams(params as any).toString()}`),
  createPlan: (data: any) =>
    request<any>('/api/v1/test-plans', { method: 'POST', body: JSON.stringify(data) }),
  createResult: (data: any) =>
    request<any>('/api/v1/test-results', { method: 'POST', body: JSON.stringify(data) }),
};

// ── Changes ───────────────────────────────────────────────────────────────────
export const changesApi = {
  list: (params?: Record<string, any>) =>
    request<any>(`/api/v1/changes?${new URLSearchParams(params as any).toString()}`),
  create: (data: any) =>
    request<any>('/api/v1/changes', { method: 'POST', body: JSON.stringify(data) }),
};

// ── Issues ────────────────────────────────────────────────────────────────────
export const issuesApi = {
  list: (params?: Record<string, any>) =>
    request<any>(`/api/v1/issues?${new URLSearchParams(params as any).toString()}`),
  create: (data: any) =>
    request<any>('/api/v1/issues', { method: 'POST', body: JSON.stringify(data) }),
  close: (id: string) =>
    request<any>(`/api/v1/issues/${id}/close`, { method: 'POST' }),
};

// ── Files ─────────────────────────────────────────────────────────────────────
export const filesApi = {
  upload: async (file: File): Promise<any> => {
    const token = getToken();
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE}/api/v1/files/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    if (!res.ok) throw new Error('파일 업로드 실패');
    return res.json();
  },
};
