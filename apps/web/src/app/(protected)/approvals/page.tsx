'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Clock, RotateCcw } from 'lucide-react';
import { approvalsApi } from '@/lib/api';

const DECISION_BADGE: Record<string, { label: string; icon: React.ElementType; cls: string }> = {
  PENDING:  { label: '대기',   icon: Clock,       cls: 'bg-yellow-600/20 text-yellow-400' },
  APPROVED: { label: '승인',   icon: CheckCircle, cls: 'bg-emerald-600/20 text-emerald-400' },
  REJECTED: { label: '반려',   icon: XCircle,     cls: 'bg-red-600/20 text-red-400' },
  ON_HOLD:  { label: '보류',   icon: Clock,       cls: 'bg-orange-600/20 text-orange-400' },
  WITHDRAWN:{ label: '철회',   icon: RotateCcw,   cls: 'bg-slate-600/20 text-slate-400' },
};

export default function ApprovalsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const params = filter ? { status: filter } : {};
      const res = await approvalsApi.list(params);
      setItems(res.data ?? []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { load(); }, [filter]);

  const handleApprove = async (id: string) => {
    try {
      await approvalsApi.approve(id, '');
      load();
    } catch (err: any) { alert(err.message); }
  };

  const handleReject = async (id: string) => {
    const reason = prompt('반려 사유를 입력하세요.');
    if (!reason) return;
    try {
      await approvalsApi.reject(id, reason);
      load();
    } catch (err: any) { alert(err.message); }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">승인 워크플로</h1>
          <p className="text-slate-400 text-sm mt-0.5">상신된 승인 요청 목록</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-sm focus:outline-none"
        >
          <option value="">전체 상태</option>
          <option value="PENDING">대기</option>
          <option value="APPROVED">승인</option>
          <option value="REJECTED">반려</option>
        </select>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">문서명</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">요청자</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">승인자</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">상태</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">요청일</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium text-xs">액션</th>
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
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-slate-500">
                  승인 요청이 없습니다.
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const badge = DECISION_BADGE[item.decision] ?? { label: item.decision, icon: Clock, cls: 'bg-slate-700 text-slate-300' };
                return (
                  <tr key={item.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                    <td className="px-4 py-3 text-white">{item.document?.title ?? '-'}</td>
                    <td className="px-4 py-3 text-slate-400">{item.requester?.name}</td>
                    <td className="px-4 py-3 text-slate-400">{item.approver?.name}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${badge.cls}`}>
                        <badge.icon size={11} />
                        {badge.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {new Date(item.requestedAt).toLocaleDateString('ko-KR')}
                    </td>
                    <td className="px-4 py-3">
                      {item.decision === 'PENDING' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApprove(item.id)}
                            className="px-3 py-1 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 text-xs rounded-lg transition"
                          >
                            승인
                          </button>
                          <button
                            onClick={() => handleReject(item.id)}
                            className="px-3 py-1 bg-red-600/20 hover:bg-red-600/30 text-red-400 text-xs rounded-lg transition"
                          >
                            반려
                          </button>
                        </div>
                      )}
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
