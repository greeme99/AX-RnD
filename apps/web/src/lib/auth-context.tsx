'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from './api';
import { consumeSsoCallback, hasSsoError, startSilentSsoLogin } from './oidc';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  deptCode?: string;
  companyCode?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  ssoError: string | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [ssoError, setSsoError] = useState<string | null>(null);
  const started = useRef(false);
  const router = useRouter();

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const storedToken = localStorage.getItem('ax_token');
    if (storedToken) {
      setToken(storedToken);
      authApi.me()
        .then((u) => setUser(u))
        .catch(() => {
          localStorage.removeItem('ax_token');
          setToken(null);
        })
        .finally(() => setIsLoading(false));
      return;
    }
    const restoreSsoSession = async () => {
      try {
        const oidcAccessToken = await consumeSsoCallback();
        if (oidcAccessToken) {
          const res = await authApi.sso(oidcAccessToken);
          localStorage.setItem('ax_token', res.accessToken);
          setToken(res.accessToken);
          setUser(res.user);
          router.push('/dashboard');
          return;
        }
        if (hasSsoError()) {
          setSsoError('All-in-One에서 먼저 로그인한 뒤 다시 접속하세요.');
          return;
        }
        await startSilentSsoLogin();
      } catch (error) {
        setSsoError(error instanceof Error ? error.message : 'SSO 로그인에 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };
    restoreSsoSession();
  }, []);

  const logout = () => {
    localStorage.removeItem('ax_token');
    setToken(null);
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, ssoError, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
