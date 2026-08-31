'use client';

// 전사 대시보드 룩앤필 통일 (2026-07-31). KPI 카드/메뉴 그리드는 @/components/ax-dashboard가 SSOT다.
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { dashboardApi } from '@/lib/api';
import {
  DashboardKpiGrid,
  DashboardMenuGrid,
  DashboardSection,
  DashboardShell,
  statusFor,
  trendFor,
  type DashboardKpi,
} from '@/components/ax-dashboard';

interface RndKpi {
  totalProjects?: number;
  inProgressProjects?: number;
  delayedProjects?: number;
  pendingApprovals?: number;
  plannedTests?: number;
  requestedChanges?: number;
  openIssues?: number;
  criticalIssues?: number;
}

interface AuditLog {
  id: string;
  userName: string;
  entityType: string;
  action: string;
  createdAt: string;
}

const ACTION_LABELS: Record<string, string> = {
  CREATE: '등록', UPDATE: '수정', SUBMIT: '상신', APPROVE: '승인',
  REJECT: '반려', RESUBMIT: '재상신', CLOSE: '종결',
};
const ENTITY_LABELS: Record<string, string> = {
  Project: '과제', Document: '문서', ApprovalRequest: '승인', Issue: '이슈',
  TestPlan: '시험계획', TestResult: '시험결과', ChangeRequest: '변경요청',
};

const icon = (path: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

// (protected) 레이아웃의 실제 라우트만 사용한다.
const MENUS = [
  { id: 'projects', label: '업무 과제', caption: '과제 관리', tone: 'purple', href: '/projects', icon: icon('M9 2h6v4H9zM5 6h14v16H5zM9 12h6M9 16h6') },
  { id: 'documents', label: '업무 문서', caption: '문서 관리', tone: 'blue', href: '/documents', icon: icon('M14 2H6v20h12V8zM14 2v6h6M9 13h6M9 17h6') },
  { id: 'approvals', label: '승인 워크플로', caption: '결재 진행', tone: 'green', href: '/approvals', icon: icon('M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11') },
  { id: 'tests', label: '시험 계획', caption: '시험·결과', tone: 'amber', href: '/tests', icon: icon('M10 2v7L5 20a1 1 0 0 0 .9 1.5h12.2A1 1 0 0 0 19 20l-5-11V2M9 2h6') },
  { id: 'changes', label: '변경 관리', caption: 'ECO·변경요청', tone: 'cyan', href: '/changes', icon: icon('M6 3v12M18 9v12M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 15c0-6 12-6 12-6') },
  { id: 'issues', label: '이슈 / Risk', caption: '리스크 추적', tone: 'rose', href: '/issues', icon: icon('M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01') },
  { id: 'users', label: '권한 / 조직', caption: '사용자 관리', tone: 'gray', href: '/users', icon: icon('M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9') },
  { id: 'settings', label: '시스템 설정', caption: '운영 설정', tone: 'indigo', href: '/settings', icon: icon('M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.1a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H1a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 2.3 7') },
] as const;

export default function DashboardPage() {
  const router = useRouter();
  const [kpi, setKpi] = useState<RndKpi | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi.getKpi()
      .then((data) => {
        setKpi(data.kpi ?? null);
        setLogs(data.recentAuditLogs ?? []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const n = (value?: number) => value ?? 0;

  const kpis: DashboardKpi[] = [
    {
      id: 'totalProjects', title: '전체 업무', value: n(kpi?.totalProjects), unit: '건',
      status: 'normal', trend: 'flat', trendLabel: `${n(kpi?.totalProjects)}건`,
      onClick: () => router.push('/projects'),
    },
    {
      id: 'inProgressProjects', title: '진행 중', value: n(kpi?.inProgressProjects), unit: '건',
      status: 'normal', ...trendFor(n(kpi?.inProgressProjects), '건'),
      onClick: () => router.push('/projects'),
    },
    {
      id: 'delayedProjects', title: '지연 업무', value: n(kpi?.delayedProjects), unit: '건',
      status: statusFor(n(kpi?.delayedProjects), { warning: 1, danger: 5 }),
      ...trendFor(n(kpi?.delayedProjects), '건'),
      onClick: () => router.push('/projects'),
    },
    {
      id: 'pendingApprovals', title: '승인 대기', value: n(kpi?.pendingApprovals), unit: '건',
      status: statusFor(n(kpi?.pendingApprovals), { warning: 5, danger: 20 }),
      ...trendFor(n(kpi?.pendingApprovals), '건'),
      onClick: () => router.push('/approvals'),
    },
    {
      id: 'plannedTests', title: '시험 예정', value: n(kpi?.plannedTests), unit: '건',
      status: 'normal', ...trendFor(n(kpi?.plannedTests), '건'),
      onClick: () => router.push('/tests'),
    },
    {
      id: 'requestedChanges', title: '변경 요청 중', value: n(kpi?.requestedChanges), unit: '건',
      status: statusFor(n(kpi?.requestedChanges), { warning: 5, danger: 15 }),
      ...trendFor(n(kpi?.requestedChanges), '건'),
      onClick: () => router.push('/changes'),
    },
    {
      id: 'openIssues', title: '오픈 이슈', value: n(kpi?.openIssues), unit: '건',
      status: statusFor(n(kpi?.openIssues), { warning: 3, danger: 10 }),
      ...trendFor(n(kpi?.openIssues), '건'),
      onClick: () => router.push('/issues'),
    },
    {
      id: 'criticalIssues', title: '긴급 이슈', value: n(kpi?.criticalIssues), unit: '건',
      status: statusFor(n(kpi?.criticalIssues), { danger: 1 }),
      ...trendFor(n(kpi?.criticalIssues), '건'),
      onClick: () => router.push('/issues'),
    },
  ];

  return (
    <DashboardShell>
      <DashboardSection title="주요 KPI" hint={loading ? '불러오는 중…' : '기준: 오늘'}>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-[104px] bg-white border border-gray-200 rounded animate-pulse" />
            ))}
          </div>
        ) : (
          <DashboardKpiGrid items={kpis} />
        )}
      </DashboardSection>

      <DashboardSection title="메뉴">
        <DashboardMenuGrid items={MENUS.map((menu) => ({ ...menu }))} />
      </DashboardSection>

      <DashboardSection title="최근 활동 이력">
        <div className="bg-white rounded border border-gray-200 p-3">
          {logs.length === 0 ? (
            <p className="text-[11px] text-gray-400">활동 내역이 없습니다.</p>
          ) : (
            <div className="divide-y divide-gray-100">
              {logs.map((log) => (
                <div key={log.id} className="flex items-start gap-2 py-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[12px] text-gray-700">
                      <span className="font-semibold text-gray-900">{log.userName}</span>
                      {' '}이(가) {ENTITY_LABELS[log.entityType] ?? log.entityType}를{' '}
                      <span className="text-blue-600">{ACTION_LABELS[log.action] ?? log.action}</span>했습니다.
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {new Date(log.createdAt).toLocaleString('ko-KR')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DashboardSection>
    </DashboardShell>
  );
}
