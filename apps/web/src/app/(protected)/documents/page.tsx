'use client';
import { documentsApi } from '@/lib/api';
import { useEffect, useState } from 'react';
import { FileText, Plus } from 'lucide-react';

export default function DocumentsPage() {
  const [docs, setDocs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    documentsApi.list({ limit: 20 }).then((r) => setDocs(r.data ?? [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">설계 / 기술 문서</h1>
          <p className="text-slate-400 text-sm mt-0.5">규격서·승인원·시험문서 관리</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition">
          <Plus size={16} />문서 등록
        </button>
      </div>
      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              {['문서명', '유형', '버전', '상태', '등록일'].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-slate-400 font-medium text-xs">{h}</th>
              ))}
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
            ) : docs.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-12 text-center text-slate-500"><FileText size={32} className="mx-auto mb-2 text-slate-600" />등록된 문서가 없습니다.</td></tr>
            ) : docs.map((d) => (
              <tr key={d.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                <td className="px-4 py-3 text-white">{d.title}</td>
                <td className="px-4 py-3 text-slate-400">{d.docType}</td>
                <td className="px-4 py-3 text-slate-400 font-mono">{d.version}</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 text-xs rounded-full bg-indigo-600/20 text-indigo-400">{d.status}</span></td>
                <td className="px-4 py-3 text-slate-400">{new Date(d.createdAt).toLocaleDateString('ko-KR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
