import Link from 'next/link';
import { Activity, AlertTriangle, ArrowUpRight, CalendarClock } from 'lucide-react';
import { erpMetrics, erpModules } from '@/lib/erp-data';

function KpiCard({ metric }: { metric: (typeof erpMetrics)[number] }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-colors">
      <div className={`w-10 h-10 rounded-lg ${metric.color} flex items-center justify-center mb-4`}>
        <metric.icon size={18} className="text-white" />
      </div>
      <p className="text-slate-400 text-xs mb-1">{metric.label}</p>
      <p className="text-white text-3xl font-bold">{metric.value}</p>
      <p className="text-slate-500 text-xs mt-1">{metric.sub}</p>
    </div>
  );
}

const closingTasks = [
  { title: '매출 마감 전표 검토', owner: '회계팀', due: '오늘 17:00', state: '진행 중' },
  { title: '안전재고 미달 품목 발주 전환', owner: '구매팀', due: '오늘 18:00', state: '확인 필요' },
  { title: 'L2 생산라인 자재 대기 해소', owner: '생산관리', due: '내일 10:00', state: '위험' },
  { title: '30일 초과 미수금 회수 계획', owner: '영업관리', due: '내일 15:00', state: '진행 중' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-white text-2xl font-bold">AX-ERP 통합 대시보드</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            영업, 구매, 재고, 생산, 회계, 인사 운영 현황을 한곳에서 확인합니다.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 text-xs">
          <CalendarClock size={14} />
          2026년 7월 운영 마감 기준
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {erpMetrics.map((metric) => (
          <KpiCard key={metric.label} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_1fr] gap-5">
        <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-700 flex items-center justify-between">
            <div>
              <h2 className="text-white font-semibold">ERP 모듈 현황</h2>
              <p className="text-slate-500 text-xs mt-0.5">핵심 업무 영역별 빠른 진입</p>
            </div>
            <Activity size={17} className="text-indigo-400" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            {erpModules.map((module) => (
              <Link
                key={module.href}
                href={module.href}
                className="group p-5 border-b md:odd:border-r border-slate-700 hover:bg-slate-700/30 transition"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg ${module.color} flex items-center justify-center`}>
                    <module.icon size={18} className="text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <h3 className="text-white font-medium">{module.title}</h3>
                      <ArrowUpRight size={13} className="text-slate-500 group-hover:text-indigo-400" />
                    </div>
                    <p className="text-slate-500 text-xs mt-1 leading-5">{module.summary}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-700 flex items-center justify-between">
            <div>
              <h2 className="text-white font-semibold">오늘의 관리 항목</h2>
              <p className="text-slate-500 text-xs mt-0.5">마감 전 확인이 필요한 업무</p>
            </div>
            <AlertTriangle size={17} className="text-amber-400" />
          </div>
          <div className="divide-y divide-slate-700">
            {closingTasks.map((task) => (
              <div key={task.title} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-slate-200 text-sm font-medium">{task.title}</p>
                    <p className="text-slate-500 text-xs mt-1">{task.owner} · {task.due}</p>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-indigo-600/20 text-indigo-300 text-[11px] whitespace-nowrap">
                    {task.state}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
