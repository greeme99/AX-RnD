'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard, ClipboardList, FileCheck2, ShieldCheck,
  FlaskConical, GitPullRequest, AlertTriangle, Settings,
  Users, LogOut, Bell, ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

const navGroups = [
  {
    label: 'Overview',
    items: [
      { icon: LayoutDashboard, label: '대시보드', href: '/dashboard' },
      { icon: ClipboardList,   label: '업무 과제',        href: '/projects' },
      { icon: FileCheck2,      label: '업무 문서',        href: '/documents' },
    ],
  },
  {
    label: 'Execution',
    items: [
      { icon: ShieldCheck,     label: '승인 워크플로', href: '/approvals' },
      { icon: FlaskConical,    label: '시험 계획',     href: '/tests' },
      { icon: GitPullRequest,  label: '변경 관리',     href: '/changes' },
      { icon: AlertTriangle,   label: '이슈 / Risk',   href: '/issues' },
    ],
  },
  {
    label: 'Control',
    items: [
      { icon: Users,    label: '권한 / 조직', href: '/users' },
      { icon: Settings, label: '시스템 설정', href: '/settings' },
    ],
  },
];

const ROLE_LABELS: Record<string, string> = {
  ADMIN: '시스템 관리자', PMO: 'ERP PM', ENG: '실무 담당자',
  REV: '검토자', APR: '승인자', QA: '시험/품질',
};

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !user) router.push('/login');
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-slate-400 text-sm animate-pulse">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="rd-portal min-h-screen bg-[#eef2f7] text-slate-800">
      <header className="rd-platform-header"><div className="rd-brand"><strong>AX Platform</strong><span>R&amp;D</span></div><div className="rd-header-tools"><span className="rd-search">⌕ 과제, 문서, 시험 검색</span><span>● {user.name}</span></div></header>
      <nav className="rd-domain-nav" aria-label="AX Platform 메뉴"><span>⌂</span><span>MY</span><span>PLM</span><span>MES</span><span>WMS</span><span>QMS</span><span>CRM</span><span>ERP</span><span>EIS</span><span className="active">R&amp;D</span></nav>
      <div className="rd-workspace flex min-h-[calc(100vh-112px)]">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
        {/* Logo */}
        <div className="px-5 py-4 border-b border-slate-200 bg-[#1b2a57]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">AX</span>
            </div>
            <div>
              <p className="text-white text-sm font-bold leading-tight">AX R&D</p>
              <p className="text-slate-300 text-[10px]">연구개발 운영</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-4 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-2 mb-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                {group.label}
              </p>
              {group.items.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      active
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    <item.icon size={16} />
                    <span className="flex-1">{item.label}</span>
                    {active && <ChevronRight size={12} className="text-blue-600" />}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="px-4 py-3 border-t border-slate-200">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
              {user.name?.charAt(0) ?? 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-slate-800 text-sm font-medium truncate">{user.name}</p>
              <p className="text-slate-500 text-[10px]">{ROLE_LABELS[user.role] ?? user.role}</p>
            </div>
          </div>
          <button
            id="logout-btn"
            onClick={logout}
            className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 text-xs transition-colors"
          >
            <LogOut size={13} />
            로그아웃
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 flex items-center justify-between px-6 bg-white border-b border-slate-200 sticky top-0 z-10">
          <div className="text-sm font-semibold text-slate-700">R&amp;D 업무 포털</div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
              {user.name?.charAt(0) ?? 'U'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-7">
          {children}
        </main>
      </div>
      </div>
    </div>
  );
}
