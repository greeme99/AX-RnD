import { Building2, PackageSearch, Users } from 'lucide-react';

const masterItems = [
  { code: 'CUST', title: '거래처 마스터', count: '428', owner: '영업관리', icon: Building2 },
  { code: 'ITEM', title: '품목 마스터', count: '2,418', owner: '기준정보', icon: PackageSearch },
  { code: 'VEND', title: '협력사 마스터', count: '136', owner: '구매관리', icon: Users },
];

export default function MastersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl font-bold">품목 / 거래처 마스터</h1>
        <p className="text-slate-400 text-sm mt-0.5">ERP 기준정보의 정합성과 사용 상태를 관리합니다.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {masterItems.map((item) => (
          <div key={item.code} className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center mb-4">
              <item.icon size={18} className="text-white" />
            </div>
            <p className="text-slate-500 text-xs font-mono">{item.code}</p>
            <h2 className="text-white font-semibold mt-1">{item.title}</h2>
            <p className="text-white text-3xl font-bold mt-4">{item.count}</p>
            <p className="text-slate-500 text-xs mt-1">담당: {item.owner}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
