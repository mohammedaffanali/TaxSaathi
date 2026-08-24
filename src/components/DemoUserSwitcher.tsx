import { UserCheck, Users, RotateCcw } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { demoTaxpayers } from '@/data/mockData';

export function DemoUserSwitcher({ compact = false }: { compact?: boolean }) {
  const { activeUserId, setActiveUser, resetDemoData, toast } = useApp();

  return (
    <div className={`rounded-xl border border-gold-300/60 bg-gradient-to-r from-gold-50/80 via-ivory-100 to-gold-50/50 p-3 shadow-xs ${compact ? 'text-xs' : 'text-sm'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-navy-900 font-semibold">
          <Users size={compact ? 14 : 16} className="text-gold-700" />
          <span className="font-serif font-bold text-xs uppercase tracking-wider text-gold-800">Demo Taxpayer Profile:</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {demoTaxpayers.map((t) => {
            const isActive = t.profile.id === activeUserId;
            return (
              <button
                key={t.profile.id}
                onClick={() => {
                  setActiveUser(t.profile.id);
                  toast(`Switched to demo profile: ${t.profile.name}`, 'info');
                }}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  isActive
                    ? 'bg-slate-900 text-gold-400 border border-gold-500/80 shadow-xs'
                    : 'bg-white text-navy-900 hover:bg-gold-50 border border-slate-200/90'
                }`}
              >
                {isActive && <UserCheck size={12} className="text-gold-400" />}
                <span>{t.profile.name}</span>
                <span className={`text-[10px] ${isActive ? 'text-gold-300' : 'text-slate-400'}`}>
                  ({t.profile.employmentType})
                </span>
              </button>
            );
          })}
          <button
            onClick={() => {
              resetDemoData();
              toast('Demo state reset', 'info');
            }}
            title="Reset Demo Data"
            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 transition"
          >
            <RotateCcw size={12} />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
