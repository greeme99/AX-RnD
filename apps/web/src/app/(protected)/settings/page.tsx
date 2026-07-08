import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl font-bold">시스템 설정</h1>
        <p className="text-slate-400 text-sm mt-0.5">회사, 권한, 승인 정책, 마감 기준을 설정합니다.</p>
      </div>
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
        <Settings size={20} className="text-indigo-400 mb-4" />
        <h2 className="text-white font-semibold">운영 설정</h2>
        <p className="text-slate-500 text-sm mt-2">
          현재 데모 단계에서는 기준정보와 정책 설정 화면의 구조만 제공합니다.
        </p>
      </div>
    </div>
  );
}
