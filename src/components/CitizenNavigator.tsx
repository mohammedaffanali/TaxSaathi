import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, FileText, Calculator, AlertTriangle, RefreshCw, CheckSquare, ShieldCheck, ArrowRight, Sparkles, X } from 'lucide-react';
import { useTranslation } from '@/translations';

export function CitizenNavigator() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showQuiz, setShowQuiz] = useState(false);
  const [q1, setQ1] = useState<string | null>(null);
  const [q2, setQ2] = useState<string | null>(null);
  const [quizResult, setQuizResult] = useState<{ title: string; desc: string; route: string } | null>(null);

  const options = [
    { title: t('navigator.option1'), icon: FileText, route: '/workflow', color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' },
    { title: t('navigator.option2'), icon: Calculator, route: '/calculator', color: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300' },
    { title: t('navigator.option3'), icon: CheckSquare, route: '/documents', color: 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300' },
    { title: t('navigator.option4'), icon: AlertTriangle, route: '/error-decoder', color: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300' },
    { title: t('navigator.option5'), icon: RefreshCw, route: '/refund-tracker', color: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300' },
    { title: t('navigator.option6'), icon: HelpCircle, route: '/ais', color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' },
    { title: t('navigator.option7'), icon: ShieldCheck, route: '/verify-pan', color: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300' },
  ];

  const handleCalculateQuiz = (employment: string) => {
    if (employment === 'salaried') {
      setQuizResult({
        title: 'ITR-1 Salaried Tax Readiness Journey',
        desc: 'Based on your salaried income, TaxSaathi recommends starting with your Form 16 document review and tax regime comparison.',
        route: '/workflow',
      });
    } else if (employment === 'business') {
      setQuizResult({
        title: 'ITR-3/4 Professional & Business Journey',
        desc: 'TaxSaathi will help you calculate presumptive tax under 44ADA or 44AD and reconcile client TDS certificates.',
        route: '/itr-finder',
      });
    } else {
      setQuizResult({
        title: 'Senior Citizen Tax & Refund Journey',
        desc: 'Check Section 80TTB interest deductions and Form 15H eligibility.',
        route: '/workflow',
      });
    }
  };

  return (
    <div className="rounded-3xl border border-gold-400/30 bg-white p-6 shadow-md dark:border-gold-500/20 dark:bg-navy-900 md:p-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-slate-200/80 pb-5 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-50/70 px-3 py-1 text-[11px] font-bold text-gold-800 dark:bg-gold-900/30 dark:text-gold-300">
            <Sparkles size={13} />
            <span>Citizen Navigation Layer</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold text-navy-900 dark:text-white">
            {t('navigator.title')}
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {t('navigator.subtitle')}
          </p>
        </div>
        <button
          onClick={() => setShowQuiz(true)}
          className="self-start md:self-auto rounded-xl border border-gold-400 bg-gold-500 px-4 py-2.5 text-xs font-bold text-navy-950 transition hover:bg-gold-400 shadow-sm"
        >
          {t('navigator.notSureOption')} →
        </button>
      </div>

      {/* Grid of Options */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {options.map((opt, i) => {
          const Icon = opt.icon;
          return (
            <button
              key={i}
              onClick={() => navigate(opt.route)}
              className="group flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/50 p-3.5 text-left transition hover:border-gold-400 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-navy-950/60 dark:hover:border-gold-500 dark:hover:bg-navy-950"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${opt.color}`}>
                  <Icon size={18} />
                </div>
                <span className="text-xs font-bold text-slate-900 group-hover:text-gold-700 dark:text-slate-100 dark:group-hover:text-gold-400">
                  {opt.title}
                </span>
              </div>
              <ArrowRight size={14} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-gold-600" />
            </button>
          );
        })}
        <button
          onClick={() => setShowQuiz(true)}
          className="group flex items-center justify-between rounded-xl border border-dashed border-gold-400/70 bg-gold-50/40 p-3.5 text-left transition hover:border-gold-500 hover:bg-gold-50 dark:border-gold-500/40 dark:bg-gold-950/20 dark:hover:bg-gold-950/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500 text-navy-950">
              <Sparkles size={18} />
            </div>
            <span className="text-xs font-bold text-gold-900 dark:text-gold-300">
              {t('navigator.notSureOption')}
            </span>
          </div>
          <ArrowRight size={14} className="text-gold-600 transition group-hover:translate-x-1" />
        </button>
      </div>

      {/* Guided Quiz Modal */}
      {showQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-navy-900 p-6 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="text-gold-400" size={20} />
                <h3 className="font-serif text-lg font-bold">{t('navigator.quizTitle')}</h3>
              </div>
              <button onClick={() => setShowQuiz(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {!quizResult ? (
              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-gold-300 uppercase tracking-wider">Step 1 of 2</p>
                  <p className="mt-1 text-sm font-bold">{t('navigator.q1')}</p>
                  <div className="mt-3 space-y-2">
                    {[
                      { id: 'salaried', label: t('navigator.q1a1') },
                      { id: 'business', label: t('navigator.q1a2') },
                      { id: 'retired', label: t('navigator.q1a3') },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => { setQ1(item.id); if (q2) handleCalculateQuiz(item.id); }}
                        className={`w-full rounded-xl border p-3 text-left text-xs font-medium transition ${
                          q1 === item.id ? 'border-gold-400 bg-gold-950/40 text-gold-300' : 'border-slate-800 bg-navy-950 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {q1 && (
                  <div>
                    <p className="text-xs font-semibold text-gold-300 uppercase tracking-wider">Step 2 of 2</p>
                    <p className="mt-1 text-sm font-bold">{t('navigator.q2')}</p>
                    <div className="mt-3 space-y-2">
                      {[
                        { id: 'interest_yes', label: t('navigator.q2a1') },
                        { id: 'interest_no', label: t('navigator.q2a2') },
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => { setQ2(item.id); handleCalculateQuiz(q1); }}
                          className={`w-full rounded-xl border p-3 text-left text-xs font-medium transition ${
                            q2 === item.id ? 'border-gold-400 bg-gold-950/40 text-gold-300' : 'border-slate-800 bg-navy-950 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    {t('navigator.recommendedJourney')}
                  </span>
                  <h4 className="mt-1 font-serif text-base font-bold text-white">{quizResult.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{quizResult.desc}</p>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={() => { setQuizResult(null); setQ1(null); setQ2(null); }}
                    className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800"
                  >
                    Retake Quiz
                  </button>
                  <button
                    onClick={() => { setShowQuiz(false); navigate(quizResult.route); }}
                    className="rounded-xl bg-gold-500 px-5 py-2 text-xs font-bold text-navy-950 hover:bg-gold-400"
                  >
                    {t('navigator.startJourneyBtn')} →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
