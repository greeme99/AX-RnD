'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { clearSsoAttempt, startInteractiveSsoLogin } from '@/lib/oidc';

export default function LoginPage() {
  const { ssoError } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 포털을 거치지 않고 여기서 바로 Keycloak 로그인으로 진입한다 (2026-07-31 요구사항).
  async function signIn() {
    setBusy(true);
    setError(null);
    try {
      clearSsoAttempt();
      await startInteractiveSsoLogin();
    } catch (e) {
      setBusy(false);
      setError(e instanceof Error ? e.message : 'SSO 로그인에 실패했습니다.');
    }
  }

  const message = error ?? ssoError;

  return (
    <div className="min-h-screen bg-[#eef2f7] text-slate-800">
      <header className="rd-platform-header"><div className="rd-brand"><strong>R&amp;D Hub</strong><span>R&amp;D HQ</span></div><div className="rd-header-tools"><span className="rd-search">⌕ 과제, 문서, 시험 검색</span><span>● 사용자 로그인</span></div></header>
      <nav className="rd-domain-nav" aria-label="R&amp;D 업무 메뉴"><span title="홈"><svg className="ax-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></span><span>MY</span><span className="active">과제 관리</span><span>업무 문서</span><span>시험 계획</span><span>승인</span><span>변경 관리</span><span>이슈/Risk</span><span>시스템 설정</span></nav>
      <div className="flex min-h-[calc(100vh-112px)] items-center justify-center px-5">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-lg">AX</span>
            </div>
            <span className="text-slate-800 text-2xl font-bold tracking-tight">R&amp;D Hub</span>
          </div>
          <p className="text-slate-500 text-sm">연구개발 과제·설계·시험·승인 통합 관리</p>
        </div>

        {/* Card */}
        <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm">
          <h1 className="text-slate-800 text-xl font-semibold mb-6">로그인</h1>

          {message && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
              {message}
            </div>
          )}
          <p className="mb-5 text-sm text-slate-500">AX Platform Single Sign-On으로 계정을 확인합니다.</p>
          <button
            type="button"
            onClick={signIn}
            disabled={busy}
            className="block w-full py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-center text-white font-semibold transition"
          >
            {busy ? 'SSO 로그인 중…' : 'AX Platform SSO 로그인'}
          </button>
          <a href="http://localhost:3010/" className="mt-3 block text-center text-xs text-slate-500 underline">
            All-in-One 포털로 이동
          </a>
        </div>

        <p className="text-center text-slate-500 text-xs mt-6">
          © 2026 AX Platform · R&amp;D Hub v1.0
        </p>
      </div>
      </div>
    </div>
  );
}
