'use client';

import { useEffect, useState } from 'react';
import { Plus, AlertTriangle } from 'lucide-react';
import { issuesApi } from '@/lib/api';

const SEVERITY_BADGE: Record<string, string> = {
  CRITICAL: 'bg-red-600/20 text-red-400',
  HIGH:     'bg-orange-600/20 text-orange-400',
  MEDIUM:   'bg-yellow-600/20 text-yellow-400',
  LOW:      'bg-slate-600/20 text-slate-400',
};
const STATUS_BADGE: Record<string, string> = {
  OPEN:        'bg-red-600/20 text-red-400',
  IN_PROGRESS: 'bg-indigo-600/20 text-indigo-400',
  ON_HOLD:     'bg-yellow-600/20 text-yellow-400',
  RESOLVED:    'bg-emerald-600/20 text-emerald-400',
  CLOSED:      'bg-slate-600/20 text-slate-400',
  REOPENED:    'bg-orange-600/20 text-orange-400',
};
const STATUS_LABELS: Record<string, string> = {
  OPEN: '오픈', IN_PROGRESS: '처리 중', ON_HOLD: '보류',
  RESOLVED: '해결', CLOSED: '종결', REOPENED: '재오픈',
};

export default function IssuesPage() {
  const [issues, setIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await issuesApi.list({ limit: 30 });
      setIssues(res.data ?? []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">이슈 / Risk 관리</h1>
          <p className="text-slate-400 text-sm mt-0.5">결함·보류·리스크·조치계획 통합 관리</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition">
          <Plus size={16} />
          이슈 등록
        </button>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">제목</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">유형</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">심각도</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">상태</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">기한</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-slate-700/50">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <td key={j} className="px-4 py-3"><div className="h-4 bg-slate-700 rounded animate-pulse" /></td>
                  ))}
                </tr>
              ))
            ) : issues.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-slate-500">
                  <AlertTriangle size={32} className="mx-auto mb-2 text-slate-600" />
                  등록된 이슈가 없습니다.
                </td>
              </tr>
            ) : (
              issues.map((issue) => (
                <tr key={issue.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                  <td className="px-4 py-3 text-white">{issue.title}</td>
                  <td className="px-4 py-3 text-slate-400">{issue.issueType}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${SEVERITY_BADGE[issue.severity] ?? ''}`}>
                      {issue.severity}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_BADGE[issue.status] ?? ''}`}>
                      {STATUS_LABELS[issue.status] ?? issue.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-400">
                    {issue.dueDate ? new Date(issue.dueDate).toLocaleDateString('ko-KR') : '-'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
