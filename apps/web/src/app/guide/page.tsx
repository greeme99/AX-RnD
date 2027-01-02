// AX-R&D 사용자 가이드 전체 화면(/guide, STD-UI-10 v2.0).
'use client';

import { GuideScreen } from '@/components/GuideScreen';
import { RND_BOOKS, RND_MANUAL, RND_SCENARIOS } from '@/data/guide';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4080';

const store = {
  load: async () => {
    const res = await fetch(`${API_BASE}/api/v1/playbook-progress`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { progress?: Record<string, number[]> };
    return data.progress ?? {};
  },
  save: async (cases: Record<string, number[]>) => {
    const res = await fetch(`${API_BASE}/api/v1/playbook-progress`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cases }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  },
};

export default function RndGuidePage() {
  return (
    <GuideScreen
      brand="AX-R&D"
      badge="R&D HQ"
      mainName="ax-rnd-main"
      home="/dashboard"
      scenarios={RND_SCENARIOS}
      books={RND_BOOKS}
      manual={RND_MANUAL}
      store={store}
      note="AX-R&D 사용자 가이드 (STD-UI-10 v2.0 · API :4080 연동)"
    />
  );
}
