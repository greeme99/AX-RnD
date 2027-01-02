'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard, ClipboardList, FileCheck2, ShieldCheck,
  FlaskConical, GitPullRequest, AlertTriangle, Settings,
  Users, ChevronRight, Home,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { GuideMenu } from '@/components/GuideMenu';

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

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  // 전 모듈 공통 셸(ax-common.js)이 사용자 메뉴·로그아웃에 사용하는 훅이다.
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    w.AX_USER = user ? { name: user.name, email: user.email } : null;
    w.AX_LOGOUT = () => { logout(); };
  }, [user, logout]);
  const activeItem = navGroups.flatMap((group) => group.items).find((item) => pathname.startsWith(item.href));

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
      <header
        className="rd-platform-header"
        data-ax-current-menu={activeItem?.label ?? '대시보드'}
      >
        <div className="rd-brand"><strong>AX-R&amp;D</strong><span>R&amp;D HQ</span></div>
        <div className="rd-header-tools"><GuideMenu /><span className="rd-search">⌕ 과제, 문서, 시험 검색</span><span>● {user.name}</span></div>
      </header>
      <nav className="rd-domain-nav" aria-label="R&amp;D 업무 메뉴">
        <Link
          href="/dashboard"
          className={pathname === '/dashboard' ? 'active' : ''}
          aria-current={pathname === '/dashboard' ? 'page' : undefined}
          title="홈"
        >
          <Home size={16} />
        </Link>
        <Link href="/dashboard" title="즐겨찾기">☆ MY</Link>
        <div className="rd-nav-divider" />
        <Link href="/projects" className={pathname.startsWith('/projects') ? 'active' : ''} aria-current={pathname.startsWith('/projects') ? 'page' : undefined}>과제 관리</Link>
        <Link href="/documents" className={pathname.startsWith('/documents') ? 'active' : ''} aria-current={pathname.startsWith('/documents') ? 'page' : undefined}>업무 문서</Link>
        <Link href="/tests" className={pathname.startsWith('/tests') ? 'active' : ''} aria-current={pathname.startsWith('/tests') ? 'page' : undefined}>시험 계획</Link>
        <Link href="/approvals" className={pathname.startsWith('/approvals') ? 'active' : ''} aria-current={pathname.startsWith('/approvals') ? 'page' : undefined}>승인</Link>
        <Link href="/changes" className={pathname.startsWith('/changes') ? 'active' : ''} aria-current={pathname.startsWith('/changes') ? 'page' : undefined}>변경 관리</Link>
        <Link href="/issues" className={pathname.startsWith('/issues') ? 'active' : ''} aria-current={pathname.startsWith('/issues') ? 'page' : undefined}>이슈/Risk</Link>
        <span
          title="화면 설정"
          onClick={() => (window as unknown as { AXCommon?: { showSettings?: () => void } }).AXCommon?.showSettings?.()}
        >
          시스템 설정
        </span>
      </nav>
      <div className="rd-workspace flex min-h-[calc(100vh-112px)]">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
        <div className="px-5 py-4 border-b border-slate-200 bg-[#1b2a57]">
          <p className="text-white text-base font-bold leading-tight">{activeItem?.label ?? 'MY'}</p>
          <p className="mt-1 text-slate-300 text-xs">3개 그룹 · 9개 메뉴</p>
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
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <div role="region" aria-label="R&amp;D Hub 상태 바" className="h-14 flex items-center justify-between px-6 bg-white border-b border-slate-200 sticky top-0 z-10">
          <div className="text-sm font-semibold text-slate-700">R&amp;D Hub</div>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-7">
          {children}
        </main>
      </div>
      </div>
    </div>
  );
}
