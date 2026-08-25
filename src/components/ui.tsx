import { X, Check, AlertTriangle, Info, type LucideIcon } from 'lucide-react';
import { cn } from '@/utils';
import { useApp } from '@/context/AppContext';
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';

export function Button({ className, variant = 'primary', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'gold' }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500/30 disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.99]',
        variant === 'primary' && 'bg-emerald-700 text-white shadow-sm hover:bg-emerald-800 hover:shadow-md border border-emerald-800/40',
        variant === 'gold' && 'bg-gold-500 text-navy-900 shadow-sm hover:bg-gold-600 hover:text-white border border-gold-600/40 font-bold',
        variant === 'secondary' && 'border border-slate-200/90 bg-white text-navy-900 hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-800 shadow-xs',
        variant === 'ghost' && 'text-slate-600 hover:bg-slate-100/80 hover:text-navy-900',
        variant === 'danger' && 'bg-rose-50 text-rose-800 border border-rose-200/60 hover:bg-rose-100',
        className
      )}
      {...props}
    />
  );
}

export function Card({ className, children, goldAccent = false, ...props }: { className?: string; goldAccent?: boolean; children: ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('card-classical', goldAccent && 'card-classical-gold', className)} {...props}>
      {children}
    </div>
  );
}

export function Badge({ children, color = 'slate', className }: { children: ReactNode; color?: 'slate' | 'emerald' | 'amber' | 'blue' | 'rose' | 'teal' | 'gold'; className?: string }) {
  const colors = {
    slate: 'bg-slate-100/90 text-slate-700 border-slate-200/80',
    emerald: 'bg-emerald-50/90 text-emerald-800 border-emerald-200/80',
    amber: 'bg-amber-50/90 text-amber-800 border-amber-200/80',
    blue: 'bg-blue-50/90 text-blue-800 border-blue-200/80',
    rose: 'bg-rose-50/90 text-rose-800 border-rose-200/80',
    teal: 'bg-teal-50/90 text-teal-800 border-teal-200/80',
    gold: 'bg-gold-50 text-gold-800 border-gold-200',
  };
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-tight', colors[color], className)}>
      {children}
    </span>
  );
}

export function Input({ label, hint, ...props }: InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string }) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="block text-xs font-bold uppercase tracking-wider text-slate-600">{label}</span>}
      <input
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 placeholder:text-slate-400"
        {...props}
      />
      {hint && <span className="block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

export function Select({ label, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label?: string }) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="block text-xs font-bold uppercase tracking-wider text-slate-600">{label}</span>}
      <select
        className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
        {...props}
      >
        {children}
      </select>
    </label>
  );
}

export function SectionHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-700">{eyebrow}</p>}
        <h1 className="font-serif text-2xl font-bold text-navy-900 md:text-3xl break-words">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-xs leading-5 text-slate-500 break-words">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function IconBox({ icon: Icon, color = 'emerald' }: { icon: LucideIcon; color?: 'emerald' | 'blue' | 'amber' | 'rose' | 'teal' | 'gold' }) {
  const colors = {
    emerald: 'text-emerald-700 border-emerald-200/80 bg-emerald-50/70',
    blue: 'text-blue-700 border-blue-200/80 bg-blue-50/70',
    amber: 'text-amber-800 border-amber-200/80 bg-amber-50/70',
    rose: 'text-rose-700 border-rose-200/80 bg-rose-50/70',
    teal: 'text-teal-700 border-teal-200/80 bg-teal-50/70',
    gold: 'text-gold-700 border-gold-300 bg-gold-50',
  };

  return (
    <div className={cn('icon-box-classic flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', colors[color])}>
      <Icon size={19} />
    </div>
  );
}

export function ProgressBar({ value, color = 'emerald' }: { value: number; color?: 'emerald' | 'blue' | 'amber' | 'gold' }) {
  const barColor = {
    emerald: 'bg-emerald-600',
    blue: 'bg-blue-600',
    amber: 'bg-amber-600',
    gold: 'bg-gold-500',
  }[color];

  return (
    <div className="h-2 overflow-hidden rounded-full bg-slate-100 border border-slate-200/50">
      <div className={cn('h-full rounded-full transition-all duration-700', barColor)} style={{ width: `${value}%` }} />
    </div>
  );
}

export function Toasts() {
  const { notifications } = useApp();
  return (
    <div className="fixed bottom-5 right-5 z-[60] flex max-w-[calc(100vw-40px)] flex-col gap-2">
      {notifications.map((n) => (
        <div key={n.id} className="animate-rise flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-xs font-semibold text-navy-900 shadow-lift">
          <span className={cn('flex h-6 w-6 items-center justify-center rounded-full', n.type === 'success' && 'bg-emerald-100 text-emerald-700', n.type === 'warning' && 'bg-amber-100 text-amber-700', n.type === 'error' && 'bg-rose-100 text-rose-700', n.type === 'info' && 'bg-blue-100 text-blue-700')}>
            {n.type === 'success' ? <Check size={14} /> : n.type === 'warning' ? <AlertTriangle size={14} /> : n.type === 'error' ? <X size={14} /> : <Info size={14} />}
          </span>
          {n.message}
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center">
      <div className="mb-4 rounded-2xl border border-gold-200/60 bg-gold-50/50 p-4 text-gold-700 shadow-xs">
        <Icon size={26} />
      </div>
      <h3 className="font-serif text-base font-bold text-navy-900">{title}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-5 text-slate-500">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
