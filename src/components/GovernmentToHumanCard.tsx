import { HelpCircle, AlertCircle, CheckCircle, FileText, ArrowRight } from 'lucide-react';
import { useTranslation } from '@/translations';

interface GovernmentToHumanCardProps {
  govtWording: string;
  simpleExplanation: string;
  reasons?: string[];
  recommendedActions?: string[];
  onActionClick?: () => void;
  actionButtonText?: string;
  sectionCode?: string;
}

export function GovernmentToHumanCard({
  govtWording,
  simpleExplanation,
  reasons = [],
  recommendedActions = [],
  onActionClick,
  actionButtonText,
  sectionCode,
}: GovernmentToHumanCardProps) {
  const { t } = useTranslation();

  return (
    <div className="overflow-hidden rounded-2xl border border-gold-400/30 bg-white shadow-sm transition hover:shadow-md dark:border-gold-500/20 dark:bg-navy-900">
      {/* Top Banner: Official Government Wording */}
      <div className="border-b border-slate-200/80 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-navy-950">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-gold-600 dark:text-gold-400" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('govtToHuman.govtTitle')}
            </span>
          </div>
          {sectionCode && (
            <span className="rounded-md bg-gold-100 px-2 py-0.5 text-[10px] font-bold text-gold-800 dark:bg-gold-900/50 dark:text-gold-300">
              {sectionCode}
            </span>
          )}
        </div>
        <p className="mt-1.5 font-serif text-sm font-semibold text-slate-900 dark:text-white">
          "{govtWording}"
        </p>
      </div>

      {/* Main Body */}
      <div className="p-5 space-y-4">
        {/* In Simple Words */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
            <HelpCircle size={15} />
            <span>{t('govtToHuman.simpleTitle')}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {simpleExplanation}
          </p>
        </div>

        {/* Why Might This Happen */}
        {reasons.length > 0 && (
          <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3.5 dark:border-amber-900/40 dark:bg-amber-950/20">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
              <AlertCircle size={15} />
              <span>{t('govtToHuman.reasonsTitle')}</span>
            </div>
            <ul className="mt-2 space-y-1 pl-5 text-xs text-amber-900 list-disc dark:text-amber-200/90">
              {reasons.map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
          </div>
        )}

        {/* What Should I Do */}
        {recommendedActions.length > 0 && (
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
              <CheckCircle size={15} />
              <span>{t('govtToHuman.actionsTitle')}</span>
            </div>
            <ul className="mt-2 space-y-1 pl-5 text-xs text-emerald-900 list-disc dark:text-emerald-200/90">
              {recommendedActions.map((action, idx) => (
                <li key={idx}>{action}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Button */}
        {onActionClick && actionButtonText && (
          <div className="pt-2">
            <button
              onClick={onActionClick}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-gold-500 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
            >
              {actionButtonText} <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
