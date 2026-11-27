'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from './api';
import {
  clearSsoAttempt,
  consumeSsoCallback,
  hasSsoError,
  isSessionMissingError,
  OidcError,
  ssoErrorMessage,
  startInteractiveSsoLogin,
  startSilentSsoLogin,
} from './oidc';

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
      let redirecting = false;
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
          // Keycloak 세션만 없는 경우라면 안내로 끝내지 않고 곧바로 로그인 화면으로 보낸다.
          // R&D에서 바로 SSO 로그인이 되어야 한다는 요구사항(2026-07-31).
          if (isSessionMissingError()) {
            redirecting = true;
            await startInteractiveSsoLogin();
            return;
          }
          setSsoError(ssoErrorMessage() ?? 'SSO 로그인에 실패했습니다.');
          return;
        }
        redirecting = true;
        await startSilentSsoLogin();
      } catch (error) {
        redirecting = false;
        // silent 시도가 이미 소진된 경우에도 대화형 로그인으로 한 번 더 진행한다.
        if (error instanceof OidcError && !hasSsoError()) {
          try {
            redirecting = true;
            await startInteractiveSsoLogin();
            return;
          } catch (interactiveError) {
            redirecting = false;
            setSsoError(interactiveError instanceof Error ? interactiveError.message : 'SSO 로그인에 실패했습니다.');
            return;
          }
        }
        setSsoError(error instanceof Error ? error.message : 'SSO 로그인에 실패했습니다.');
      } finally {
        if (!redirecting) setIsLoading(false);
      }
    };
    restoreSsoSession();
  }, []);

  const logout = () => {
    localStorage.removeItem('ax_token');
    // 가드를 풀어두지 않으면 로그아웃 후 재진입 시 SSO 재시도가 막힌다.
    clearSsoAttempt();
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
