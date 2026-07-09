'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Search, Filter } from 'lucide-react';
import { projectsApi } from '@/lib/api';

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  DRAFT:       { label: '초안',     cls: 'bg-slate-700 text-slate-300' },
  IN_PROGRESS: { label: '진행 중',  cls: 'bg-indigo-600/20 text-indigo-400' },
  REVIEW:      { label: '검토 중',  cls: 'bg-violet-600/20 text-violet-400' },
  ON_HOLD:     { label: '보류',     cls: 'bg-yellow-600/20 text-yellow-400' },
  DELAYED:     { label: '지연',     cls: 'bg-red-600/20 text-red-400' },
  COMPLETED:   { label: '완료',     cls: 'bg-emerald-600/20 text-emerald-400' },
  CANCELLED:   { label: '취소',     cls: 'bg-slate-600/20 text-slate-500' },
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await projectsApi.list({ limit: 20 });
      setProjects(res.data ?? []);
      setTotal(res.meta?.total ?? 0);
    } catch { }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = projects.filter(
    (p) => !search || p.name.includes(search) || p.projectCode.includes(search),
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">AX-ERP 업무 관리</h1>
          <p className="text-slate-400 text-sm mt-0.5">총 {total}건</p>
        </div>
        <Link
          id="new-project-btn"
          href="/projects/new"
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition"
        >
          <Plus size={16} />
          과제 등록
        </Link>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="project-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="과제명 또는 코드 검색"
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 text-sm hover:border-slate-600 transition">
          <Filter size={15} />
          필터
        </button>
      </div>

      {/* Table */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">과제코드</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">과제명</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">부서</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">상태</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">우선순위</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">종료일</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-slate-700/50">
                  {Array.from({ length: 6 }).map((_, j) => (
                    <td key={j} className="px-4 py-3">
                      <div className="h-4 bg-slate-700 rounded animate-pulse" />
                    </td>
                  ))}
                </tr>
              ))
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-slate-500">
                  등록된 과제가 없습니다.
                </td>
              </tr>
            ) : (
              filtered.map((p) => {
                const badge = STATUS_BADGE[p.status] ?? { label: p.status, cls: 'bg-slate-700 text-slate-300' };
                return (
                  <tr key={p.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                    <td className="px-4 py-3 text-slate-400 font-mono text-xs">{p.projectCode}</td>
                    <td className="px-4 py-3">
                      <Link href={`/projects/${p.id}`} className="text-white hover:text-indigo-400 font-medium transition">
                        {p.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-400">{p.deptCode}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${badge.cls}`}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">{p.priority}</td>
                    <td className="px-4 py-3 text-slate-400">
                      {p.endDate ? new Date(p.endDate).toLocaleDateString('ko-KR') : '-'}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
