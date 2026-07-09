'use client';

import { useEffect, useState } from 'react';
import {
  ClipboardList, ShieldCheck, FlaskConical, GitPullRequest,
  AlertTriangle, TrendingUp, Activity, Clock,
} from 'lucide-react';
import { dashboardApi } from '@/lib/api';

interface KpiCardProps {
  icon: React.ElementType;
  label: string;
  value: number | string;
  sub?: string;
  color: string;
}

function KpiCard({ icon: Icon, label, value, sub, color }: KpiCardProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-lg ${color}`}>
          <Icon size={18} className="text-white" />
        </div>
      </div>
      <p className="text-slate-400 text-xs mb-1">{label}</p>
      <p className="text-white text-3xl font-bold">{value}</p>
      {sub && <p className="text-slate-500 text-xs mt-1">{sub}</p>}
    </div>
  );
}

export default function DashboardPage() {
  const [kpi, setKpi] = useState<any>(null);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi.getKpi()
      .then((data) => {
        setKpi(data.kpi);
        setLogs(data.recentAuditLogs ?? []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const ACTION_LABELS: Record<string, string> = {
    CREATE: '등록', UPDATE: '수정', SUBMIT: '상신', APPROVE: '승인',
    REJECT: '반려', RESUBMIT: '재상신', CLOSE: '종결',
  };
  const ENTITY_LABELS: Record<string, string> = {
    Project: '과제', Document: '문서', ApprovalRequest: '승인', Issue: '이슈',
    TestPlan: '시험계획', TestResult: '시험결과', ChangeRequest: '변경요청',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl font-bold">AX-ERP Dashboard</h1>
        <p className="text-slate-400 text-sm mt-0.5">AX-ERP 업무 현황 및 주요 지표</p>
      </div>

      {/* KPI Grid */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-32 bg-slate-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard icon={ClipboardList} label="전체 업무" value={kpi?.totalProjects ?? 0} color="bg-indigo-600" />
          <KpiCard icon={TrendingUp} label="진행 중" value={kpi?.inProgressProjects ?? 0} color="bg-emerald-600" />
          <KpiCard icon={Clock} label="지연 업무" value={kpi?.delayedProjects ?? 0} sub="즉시 검토 필요" color="bg-orange-600" />
          <KpiCard icon={ShieldCheck} label="승인 대기" value={kpi?.pendingApprovals ?? 0} color="bg-violet-600" />
          <KpiCard icon={FlaskConical} label="시험 예정" value={kpi?.plannedTests ?? 0} color="bg-cyan-600" />
          <KpiCard icon={GitPullRequest} label="변경 요청 중" value={kpi?.requestedChanges ?? 0} color="bg-blue-600" />
          <KpiCard icon={AlertTriangle} label="오픈 이슈" value={kpi?.openIssues ?? 0} color="bg-yellow-600" />
          <KpiCard icon={Activity} label="긴급 이슈" value={kpi?.criticalIssues ?? 0} sub="CRITICAL" color="bg-red-600" />
        </div>
      )}

      {/* Activity Feed */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
        <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Activity size={16} className="text-indigo-400" />
          최근 활동 이력
        </h2>
        {logs.length === 0 ? (
          <p className="text-slate-500 text-sm">활동 내역이 없습니다.</p>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 py-2 border-b border-slate-700/50 last:border-0">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-slate-300 text-sm">
                    <span className="font-medium text-white">{log.userName}</span>
                    {' '}이(가) {ENTITY_LABELS[log.entityType] ?? log.entityType}를{' '}
                    <span className="text-indigo-400">{ACTION_LABELS[log.action] ?? log.action}</span>했습니다.
                  </p>
                  <p className="text-slate-500 text-xs mt-0.5">
                    {new Date(log.createdAt).toLocaleString('ko-KR')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
