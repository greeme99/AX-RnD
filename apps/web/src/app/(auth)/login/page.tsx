'use client';

import { useAuth } from '@/lib/auth-context';

export default function LoginPage() {
  const { ssoError } = useAuth();

  return (
    <div className="min-h-screen bg-[#eef2f7] text-slate-800">
      <header className="rd-platform-header"><div className="rd-brand"><strong>R&amp;D Portal</strong><span>R&amp;D HQ</span></div><div className="rd-header-tools"><span className="rd-search">⌕ 과제, 문서, 시험 검색</span><span>● 사용자 로그인</span></div></header>
      <nav className="rd-domain-nav" aria-label="R&amp;D 업무 메뉴"><span>⌂</span><span>MY</span><span className="active">과제 관리</span><span>업무 문서</span><span>시험 계획</span><span>승인</span><span>변경 관리</span><span>이슈/Risk</span><span>시스템 설정</span></nav>
      <div className="flex min-h-[calc(100vh-112px)] items-center justify-center px-5">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-lg">AX</span>
            </div>
            <span className="text-slate-800 text-2xl font-bold tracking-tight">AX R&amp;D Portal</span>
          </div>
          <p className="text-slate-500 text-sm">연구개발 과제·설계·시험·승인 통합 관리</p>
        </div>

        {/* Card */}
        <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm">
          <h1 className="text-slate-800 text-xl font-semibold mb-6">로그인</h1>

          {ssoError && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {ssoError}
            </div>
          )}
          <p className="mb-5 text-sm text-slate-500">AX Platform Single Sign-On으로 계정을 확인하고 있습니다.</p>
          <a href="http://localhost:3010/" className="block w-full py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 text-center text-white font-semibold transition">All-in-One 로그인으로 이동</a>
        </div>

        <p className="text-center text-slate-500 text-xs mt-6">
          © 2026 AX Platform · R&amp;D Portal v1.0
        </p>
      </div>
      </div>
    </div>
  );
}
