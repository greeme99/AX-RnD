import { FileBarChart2 } from 'lucide-react';

const reports = [
  ['손익 요약', '월별 매출, 매출원가, 판관비, 영업이익'],
  ['수주 / 출하 분석', '거래처별 수주잔량과 납기 준수율'],
  ['재고 건전성', '장기재고, 안전재고 미달, 재고 회전율'],
  ['생산 실적', '라인별 계획 대비 실적과 품질 보류 현황'],
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl font-bold">경영 리포트</h1>
        <p className="text-slate-400 text-sm mt-0.5">의사결정에 필요한 ERP 운영 리포트를 제공합니다.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map(([title, description]) => (
          <div key={title} className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <FileBarChart2 size={20} className="text-indigo-400 mb-4" />
            <h2 className="text-white font-semibold">{title}</h2>
            <p className="text-slate-500 text-sm mt-2">{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
