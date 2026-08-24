import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/Logo';

export function AuthShell({ children, maxWidth = 'max-w-md' }: { children: ReactNode; maxWidth?: string }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-5 py-10">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-600/10 blur-3xl" />
      <div className="relative w-full max-w-xl">
        <Link to="/" className="mb-8 flex justify-center"><Logo light /></Link>
        <div className={maxWidth + ' mx-auto'}>{children}</div>
        <div className="mx-auto mt-6 flex max-w-md items-center justify-center gap-2 text-center text-[11px] leading-5 text-slate-500">
          <ShieldCheck size={13} className="shrink-0 text-emerald-500" />
          <span>Your data stays private. TaxSaathi never stores real PAN, Aadhaar, OTP, or password data.</span>
        </div>
      </div>
    </div>
  );
}

export function AuthStepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-1.5">
        {steps.map((step, i) => (
          <div key={step} className="flex flex-1 items-center gap-1.5">
            <div className="flex items-center gap-2">
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition ${i < current ? 'bg-emerald-600 text-white' : i === current ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-400'}`}>{i < current ? '✓' : i + 1}</span>
            </div>
            {i < steps.length - 1 && <div className={`h-px flex-1 ${i < current ? 'bg-emerald-500' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex justify-between">
        {steps.map((step, i) => (
          <span key={step} className={`text-[10px] font-semibold ${i === current ? 'text-slate-900' : 'text-slate-400'}`}>{step}</span>
        ))}
      </div>
    </div>
  );
}

export function AuthCard({ children }: { children: ReactNode }) {
  return <div className="rounded-2.5xl border border-slate-200 bg-white p-6 shadow-lift md:p-8">{children}</div>;
}
