'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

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
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const demoUser: User = {
  id: 'demo-user',
  email: 'demo@ax-platform.local',
  name: 'Demo User',
  role: 'ADMIN',
  deptCode: 'RND',
  companyCode: 'AX',
};

const demoToken = 'demo-session';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(demoUser);
  const [token, setToken] = useState<string | null>(demoToken);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    localStorage.setItem('ax_token', demoToken);
  }, []);

  const login = async () => {
    localStorage.setItem('ax_token', demoToken);
    setToken(demoToken);
    setUser(demoUser);
    router.push('/dashboard');
  };

  const logout = () => {
    localStorage.setItem('ax_token', demoToken);
    setToken(demoToken);
    setUser(demoUser);
    router.push('/dashboard');
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
