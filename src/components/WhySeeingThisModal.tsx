import { useState } from 'react';
import { Info, X, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/translations';

interface WhySeeingThisModalProps {
  title: string;
  recommendationText: string;
  factors: string[];
  buttonLabel?: string;
}

export function WhySeeingThisModal({ title, recommendationText, factors, buttonLabel }: WhySeeingThisModalProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-700 hover:text-gold-800 dark:text-gold-400 dark:hover:text-gold-300 underline decoration-dotted underline-offset-4"
      >
        <Info size={13} />
        <span>{buttonLabel || t('common.whySeeingThisBtn')}</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-navy-900 p-6 shadow-2xl text-white animate-rise">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Info className="text-gold-400" size={18} />
                <h3 className="font-serif text-base font-bold">{title}</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-gold-400/30 bg-gold-950/20 p-3.5 text-xs text-gold-200">
                <strong>Recommendation:</strong> {recommendationText}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Key Mock Profile Factors Evaluated:
                </p>
                <ul className="mt-2.5 space-y-2">
                  {factors.map((factor, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-xl bg-gold-500 px-4 py-2 text-xs font-bold text-navy-950 hover:bg-gold-400"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
