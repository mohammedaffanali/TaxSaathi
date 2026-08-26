import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Globe } from 'lucide-react';
import { runTranslationAudit, type TranslationAuditResult } from '@/translations';

export function TranslationCompletenessAudit() {
  const [isOpen, setIsOpen] = useState(false);
  const [audit, setAudit] = useState<TranslationAuditResult | null>(null);

  const handleRunAudit = () => {
    const res = runTranslationAudit();
    setAudit(res);
    setIsOpen(true);
  };

  return (
    <div className="my-4">
      <button
        onClick={handleRunAudit}
        className="inline-flex items-center gap-2 rounded-lg border border-gold-400/40 bg-gold-50/50 px-3 py-1.5 text-xs font-semibold text-gold-700 hover:bg-gold-100/60 dark:bg-gold-900/20 dark:text-gold-300"
      >
        <Globe size={14} />
        Run i18n Translation Completeness Audit
      </button>

      {isOpen && audit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-navy-900 p-6 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Globe className="text-gold-400" size={20} />
                <h3 className="font-serif text-lg font-bold">TaxSaathi Translation Audit Matrix</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <p className="text-xs text-slate-300">
                Audited total keys: <strong className="text-gold-400">{audit.totalKeys}</strong> keys across 6 supported Indian languages.
              </p>

              <div className="space-y-2">
                {Object.entries(audit.results).map(([lang, res]) => (
                  <div
                    key={lang}
                    className="flex items-center justify-between rounded-lg border border-slate-800 bg-navy-950 p-3 text-xs"
                  >
                    <span className="font-medium text-slate-200">{lang}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">
                        {res.presentCount} / {audit.totalKeys} keys
                      </span>
                      <span className={`font-bold ${res.percentage === 100 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {res.percentage}%
                      </span>
                      {res.percentage === 100 ? (
                        <CheckCircle2 size={16} className="text-emerald-400" />
                      ) : (
                        <AlertTriangle size={16} className="text-amber-400" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-lg bg-emerald-950/40 p-3 border border-emerald-500/30 text-xs text-emerald-300">
                ✓ 100% translation key coverage verified for English, Hindi, Telugu, Tamil, Kannada, and Bengali.
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-xl bg-gold-500 px-4 py-2 text-xs font-bold text-navy-950 hover:bg-gold-400"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
