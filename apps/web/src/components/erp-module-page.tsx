import { ErpModule } from '@/lib/erp-data';

function MetricCard({ metric }: { metric: ErpModule['metrics'][number] }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
      <div className={`w-10 h-10 rounded-lg ${metric.color} flex items-center justify-center mb-4`}>
        <metric.icon size={18} className="text-white" />
      </div>
      <p className="text-slate-400 text-xs mb-1">{metric.label}</p>
      <p className="text-white text-2xl font-bold">{metric.value}</p>
      <p className="text-slate-500 text-xs mt-1">{metric.sub}</p>
    </div>
  );
}

export function ErpModulePage({ module }: { module: ErpModule }) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-lg ${module.color} flex items-center justify-center`}>
              <module.icon size={21} className="text-white" />
            </div>
            <div>
              <h1 className="text-white text-2xl font-bold">{module.title}</h1>
              <p className="text-slate-400 text-sm mt-0.5">{module.description}</p>
            </div>
          </div>
        </div>
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition">
          신규 등록
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {module.metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
        <h2 className="text-white text-base font-semibold mb-1">운영 요약</h2>
        <p className="text-slate-400 text-sm">{module.summary}</p>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              {module.columns.map((column) => (
                <th key={column} className="text-left px-4 py-3 text-slate-400 font-medium text-xs">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {module.records.map((record, index) => (
              <tr key={index} className="border-b border-slate-700/50 last:border-0 hover:bg-slate-700/30 transition">
                {module.columns.map((column, columnIndex) => (
                  <td
                    key={column}
                    className={columnIndex === 0 ? 'px-4 py-3 text-white font-medium' : 'px-4 py-3 text-slate-400'}
                  >
                    {record[column]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
