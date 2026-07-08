import {
  Activity,
  AlertTriangle,
  Bell,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  FlaskConical,
  GitPullRequest,
  LayoutDashboard,
  Search,
  Settings,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

type NavItem = {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  badge?: string;
};

const navGroups: Array<{ label: string; items: NavItem[] }> = [
  {
    label: "Overview",
    items: [
      { icon: LayoutDashboard, label: "통합 대시보드", active: true },
      { icon: ClipboardList, label: "R&D 과제" },
      { icon: FileCheck2, label: "설계 문서" },
    ],
  },
  {
    label: "Execution",
    items: [
      { icon: FlaskConical, label: "시험 계획" },
      { icon: GitPullRequest, label: "변경 관리" },
      { icon: AlertTriangle, label: "이슈/Risk", badge: "7" },
    ],
  },
  {
    label: "Control",
    items: [
      { icon: ShieldCheck, label: "승인 워크플로" },
      { icon: Users, label: "권한/조직" },
      { icon: Settings, label: "시스템 설정" },
    ],
  },
];

const metrics = [
  { label: "진행 과제", value: "24", delta: "+3", tone: "blue" },
  { label: "승인 대기", value: "11", delta: "오늘 5건", tone: "amber" },
  { label: "시험 완료율", value: "78%", delta: "+8%", tone: "green" },
  { label: "오픈 이슈", value: "7", delta: "High 2", tone: "red" },
];

const projects = [
  {
    code: "RND-2408",
    name: "차세대 고내열 패키징 소재 개발",
    owner: "김연구",
    status: "IN_PROGRESS",
    progress: 68,
    due: "2026-08-21",
  },
  {
    code: "RND-2411",
    name: "배터리 셀 안전성 시험 자동화",
    owner: "박시험",
    status: "REVIEW",
    progress: 84,
    due: "2026-07-29",
  },
  {
    code: "RND-2502",
    name: "친환경 접착 공정 표준화",
    owner: "이공정",
    status: "DRAFT",
    progress: 22,
    due: "2026-09-12",
  },
];

const approvals = [
  { title: "설계검토서 v1.3", meta: "RND-2408 · 2단계 승인", time: "14분 전" },
  { title: "시험성적서 TR-041", meta: "RND-2411 · QA 확인", time: "38분 전" },
  { title: "변경요청 CR-017", meta: "긴급도 High · PMO 검토", time: "1시간 전" },
];

const toneClass: Record<string, string> = {
  blue: "border-blue-200 bg-blue-50 text-blue-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  red: "border-rose-200 bg-rose-50 text-rose-700",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 flex-col bg-slate-950 text-white lg:flex">
          <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-600 text-sm font-extrabold">
              AX
            </div>
            <div>
              <div className="text-sm font-bold">AX-PLM</div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400">
                R&amp;D Portal
              </div>
            </div>
          </div>
          <nav className="flex-1 space-y-5 px-3 py-5">
            {navGroups.map((group) => (
              <section key={group.label}>
                <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {group.label}
                </div>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        className={`flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium ${
                          item.active
                            ? "bg-blue-600 text-white"
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                        href="#"
                        key={item.label}
                      >
                        <Icon size={18} />
                        <span>{item.label}</span>
                        {item.badge ? (
                          <span className="ml-auto rounded-full bg-rose-500 px-2 py-0.5 text-[11px] font-bold text-white">
                            {item.badge}
                          </span>
                        ) : null}
                      </a>
                    );
                  })}
                </div>
              </section>
            ))}
          </nav>
          <div className="border-t border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-xs font-bold">
                김연
              </div>
              <div>
                <div className="text-sm font-semibold">김연구</div>
                <div className="text-xs text-slate-400">R&amp;D PM · 전문개발팀</div>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-16 items-center gap-4 border-b border-slate-200 bg-white px-5 lg:px-8">
            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold">R&amp;D 통합 대시보드</h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                과제, 문서, 시험, 승인, 변경과 이슈를 한 화면에서 추적합니다.
              </p>
            </div>
            <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              SYSTEM LIVE
            </span>
            <div className="ml-auto hidden h-10 w-72 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 md:flex">
              <Search size={16} className="text-slate-400" />
              <span className="text-sm text-slate-400">과제, 문서, 이슈 검색...</span>
            </div>
            <button className="relative flex h-10 w-10 items-center justify-center rounded-md hover:bg-slate-100">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
            </button>
          </header>

          <div className="flex-1 overflow-auto px-5 py-6 lg:px-8">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {metrics.map((metric) => (
                <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm" key={metric.label}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                      <p className="mt-2 text-3xl font-extrabold tracking-normal">{metric.value}</p>
                    </div>
                    <span className={`rounded-md border px-2 py-1 text-xs font-bold ${toneClass[metric.tone]}`}>
                      {metric.delta}
                    </span>
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
              <section className="rounded-md border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                  <div>
                    <h2 className="text-base font-bold">핵심 과제 현황</h2>
                    <p className="text-sm text-slate-500">마일스톤과 승인 리스크를 함께 확인합니다.</p>
                  </div>
                  <button className="rounded-md bg-blue-600 px-3 py-2 text-sm font-bold text-white hover:bg-blue-700">
                    과제 등록
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-5 py-3">과제</th>
                        <th className="px-5 py-3">담당</th>
                        <th className="px-5 py-3">상태</th>
                        <th className="px-5 py-3">진척</th>
                        <th className="px-5 py-3">목표일</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {projects.map((project) => (
                        <tr className="hover:bg-slate-50" key={project.code}>
                          <td className="px-5 py-4">
                            <div className="font-bold text-slate-900">{project.name}</div>
                            <div className="text-xs text-slate-500">{project.code}</div>
                          </td>
                          <td className="px-5 py-4 text-slate-600">{project.owner}</td>
                          <td className="px-5 py-4">
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                              {project.status}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100">
                                <div className="h-full rounded-full bg-blue-600" style={{ width: `${project.progress}%` }} />
                              </div>
                              <span className="text-xs font-bold text-slate-600">{project.progress}%</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-slate-600">{project.due}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <aside className="space-y-6">
                <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-base font-bold">승인 대기</h2>
                    <FileCheck2 size={19} className="text-blue-600" />
                  </div>
                  <div className="space-y-3">
                    {approvals.map((item) => (
                      <div className="rounded-md border border-slate-100 bg-slate-50 p-3" key={item.title}>
                        <div className="font-semibold">{item.title}</div>
                        <div className="mt-1 text-xs text-slate-500">{item.meta}</div>
                        <div className="mt-2 text-xs font-medium text-blue-600">{item.time}</div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="text-base font-bold">운영 상태</h2>
                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-600">
                        <CheckCircle2 size={17} className="text-emerald-500" />
                        GitHub Pages 배포
                      </span>
                      <b>정상</b>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-600">
                        <Activity size={17} className="text-blue-500" />
                        API 빌드 검증
                      </span>
                      <b>통과</b>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-600">
                        <ShieldCheck size={17} className="text-emerald-500" />
                        Prisma Client
                      </span>
                      <b>생성 완료</b>
                    </div>
                  </div>
                </section>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
