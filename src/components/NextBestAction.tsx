import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, AlertTriangle, FileCheck, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useTranslation } from '@/translations';
import { WhySeeingThisModal } from '@/components/WhySeeingThisModal';

export function NextBestAction() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { activeMismatch, documents, taxResults } = useApp();

  let action = {
    title: t('nextBestAction.aisMismatch'),
    route: '/ais',
    cta: t('dashboard.reviewAisBtn'),
    icon: AlertTriangle,
    color: 'border-amber-400/50 bg-amber-500/10 text-amber-300',
    factors: [
      'AIS reports ₹18,500 bank interest credited by HDFC Bank.',
      'Your TaxSaathi recorded figure is currently ₹15,500 (₹3,000 mismatch).',
      'Reconciling prevents automated section 143(1) intimation notices.',
    ],
  };

  if (!activeMismatch) {
    const unuploaded = documents.filter((d) => d.status === 'Needed').length;
    if (unuploaded > 0) {
      action = {
        title: t('nextBestAction.uploadDocs'),
        route: '/documents',
        cta: 'Upload Core Documents',
        icon: FileCheck,
        color: 'border-teal-400/50 bg-teal-500/10 text-teal-300',
        factors: [
          `${unuploaded} essential documents are currently pending upload.`,
          'Having complete certificates ensures accurate deduction claims.',
        ],
      };
    } else if (!taxResults) {
      action = {
        title: t('nextBestAction.compareRegimes'),
        route: '/calculator',
        cta: 'Calculate & Compare Regimes',
        icon: Sparkles,
        color: 'border-blue-400/50 bg-blue-500/10 text-blue-300',
        factors: [
          'Salaried profile with ₹8,40,000 gross salary.',
          'Home loan interest and 80C investments detected.',
          'Comparing Old vs New Regime maximizes your net tax savings.',
        ],
      };
    } else {
      action = {
        title: t('nextBestAction.completeReview'),
        route: '/workflow/review',
        cta: 'Perform Final Review',
        icon: ShieldCheck,
        color: 'border-emerald-400/50 bg-emerald-500/10 text-emerald-300',
        factors: [
          'All AIS records are 100% reconciled.',
          'All core documents have been reviewed.',
          'Tax regime comparison is complete.',
        ],
      };
    }
  }

  const Icon = action.icon;

  return (
    <div className="rounded-2xl border border-gold-400/40 bg-navy-900 p-5 shadow-lg text-white">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="text-gold-400" size={18} />
          <h3 className="font-serif text-sm font-bold text-white">{t('nextBestAction.title')}</h3>
        </div>
        <WhySeeingThisModal
          title={t('nextBestAction.title')}
          recommendationText={action.title}
          factors={action.factors}
        />
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${action.color}`}>
            <Icon size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-white leading-snug">{action.title}</p>
            <p className="mt-1 text-[11px] text-slate-400">
              TaxSaathi recommended step based on your current readiness score.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate(action.route)}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-navy-950 transition hover:bg-gold-400 shadow-sm"
        >
          {action.cta} <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
