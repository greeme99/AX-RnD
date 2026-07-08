'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Bell,
  Building2,
  ChevronRight,
  Home,
  LogOut,
  PackageSearch,
  Settings,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { erpModules } from '@/lib/erp-data';

const supportItems = [
  { icon: PackageSearch, label: '품목 / 거래처', href: '/masters' },
  { icon: Building2, label: '경영 리포트', href: '/reports' },
  { icon: Settings, label: '시스템 설정', href: '/settings' },
];

const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'ERP 관리자',
  PMO: '운영 관리자',
  ENG: '업무 담당자',
  REV: '검토자',
  APR: '승인자',
  QA: '품질 담당자',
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
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <aside className="w-64 flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="px-5 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AX</span>
            </div>
            <div>
              <p className="text-white text-sm font-bold leading-tight">AX-ERP</p>
              <p className="text-slate-500 text-[10px]">Enterprise Suite</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          <div>
            <p className="px-2 mb-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              Command
            </p>
            <Link
              href="/dashboard"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                pathname === '/dashboard'
                  ? 'bg-indigo-600/20 text-indigo-400 font-medium'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Home size={16} />
              <span className="flex-1">ERP 통합 대시보드</span>
              {pathname === '/dashboard' && <ChevronRight size={12} className="text-indigo-400" />}
            </Link>
          </div>

          <div>
            <p className="px-2 mb-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              Core ERP
            </p>
            {erpModules.map((module) => {
              const active = pathname.startsWith(module.href);
              return (
                <Link
                  key={module.href}
                  href={module.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    active
                      ? 'bg-indigo-600/20 text-indigo-400 font-medium'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <module.icon size={16} />
                  <span className="flex-1">{module.title}</span>
                  {active && <ChevronRight size={12} className="text-indigo-400" />}
                </Link>
              );
            })}
          </div>

          <div>
            <p className="px-2 mb-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              Control
            </p>
            {supportItems.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    active
                      ? 'bg-indigo-600/20 text-indigo-400 font-medium'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <item.icon size={16} />
                  <span className="flex-1">{item.label}</span>
                  {active && <ChevronRight size={12} className="text-indigo-400" />}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="px-4 py-3 border-t border-slate-800">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-full bg-indigo-700 flex items-center justify-center text-xs font-bold text-white">
              {user.name?.charAt(0) ?? 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-slate-200 text-sm font-medium truncate">{user.name}</p>
              <p className="text-slate-500 text-[10px]">{ROLE_LABELS[user.role] ?? user.role}</p>
            </div>
          </div>
          <button
            id="logout-btn"
            onClick={logout}
            className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 text-xs transition-colors"
          >
            <LogOut size={13} />
            세션 초기화
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 bg-slate-900/50 border-b border-slate-800 backdrop-blur-sm sticky top-0 z-10">
          <div className="text-slate-500 text-xs">AX-ERP / 운영 현황</div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg text-slate-400 hover:bg-slate-800 transition">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-indigo-700 flex items-center justify-center text-xs font-bold text-white">
              {user.name?.charAt(0) ?? 'U'}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
