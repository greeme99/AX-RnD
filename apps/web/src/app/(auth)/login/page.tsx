'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('greeme99@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message ?? '로그인에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#eef2f7] text-slate-800">
      <header className="rd-platform-header"><div className="rd-brand"><strong>AX Platform</strong><span>R&amp;D</span></div><div className="rd-header-tools"><span className="rd-search">⌕ 과제, 문서, 시험 검색</span><span>● 사용자 로그인</span></div></header>
      <nav className="rd-domain-nav" aria-label="AX Platform 메뉴"><span>⌂</span><span>MY</span><span>PLM</span><span>MES</span><span>WMS</span><span>QMS</span><span>CRM</span><span>ERP</span><span>EIS</span><span className="active">R&amp;D</span></nav>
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

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-slate-600 text-sm font-medium mb-1.5">이메일</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-md bg-white border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
                placeholder="user@company.com"
                required
              />
            </div>

            <div>
              <label className="block text-slate-600 text-sm font-medium mb-1.5">비밀번호</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 pr-16 rounded-md bg-white border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 px-4 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  {showPassword ? '숨기기' : '보기'}
                </button>
              </div>
            </div>

            <button
              id="login-btn"
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold transition"
            >
              {loading ? '로그인 중...' : '로그인'}
            </button>
          </form>
        </div>

        <p className="text-center text-slate-500 text-xs mt-6">
          © 2026 AX Platform · R&amp;D Portal v1.0
        </p>
      </div>
      </div>
    </div>
  );
}
