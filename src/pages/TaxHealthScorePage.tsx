import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, BarChart3, FileText, Calculator, Search, Calendar, Sparkles, HelpCircle } from 'lucide-react';
import { Badge, Card, Button, ProgressBar } from '@/components/ui';
import { Page } from '@/pages';
import { useApp } from '@/context/AppContext';
import { WhySeeingThisModal } from '@/components/WhySeeingThisModal';
import { NextBestAction } from '@/components/NextBestAction';
export function TaxHealthScorePage() {
  const navigate = useNavigate();
  const { taxReadiness, activeMismatch, resolveMismatch, toast } = useApp();
  const [analyzing, setAnalyzing] = useState(false);
  const [showWhyNot100, setShowWhyNot100] = useState(false);

  const score = taxReadiness.score;

  const reRunAudit = () => {
    setAnalyzing(true);
    toast('Running real-time Tax Health Audit across 5 dimensions...', 'info');
    setTimeout(() => {
      setAnalyzing(false);
      toast(`Tax Health Score audit complete! Current Score: ${score}%`, 'success');
    }, 800);
  };

  const checklistItems = [
    { label: 'Profile complete', status: 'complete', desc: 'Basic taxpayer details saved' },
    { label: 'ITR selection complete', status: 'complete', desc: 'ITR-1 (Sahaj) recommended' },
    { label: 'Documents ready', status: 'complete', desc: 'Form 16 & Investment proofs verified' },
    {
      label: 'AIS reconciliation',
      status: activeMismatch ? 'needs-attention' : 'complete',
      desc: activeMismatch ? 'Bank interest mismatch of ₹3,000 pending review' : 'All AIS interest records reconciled',
    },
    { label: 'Tax regime selected', status: 'complete', desc: 'New Tax Regime optimization calculated' },
    { label: 'Final review', status: activeMismatch ? 'upcoming' : 'complete', desc: 'Ready for demo return submission' },
  ];

  const dimensions = [
    {
      id: 'dim-1',
      title: 'AIS & Form 26AS Reconciliation',
      score: activeMismatch ? 10 : 20,
      maxScore: 20,
      status: activeMismatch ? 'Action Required' : '100% Reconciled',
      statusColor: activeMismatch ? ('amber' as const) : ('emerald' as const),
      icon: BarChart3,
      desc: activeMismatch
        ? 'Potential bank interest mismatch (₹3,000 difference) detected between AIS report and profile records.'
        : 'All reported interest, salary TDS credits, and dividend entries match Form 26AS Part A.',
      actionText: activeMismatch ? 'Resolve Mismatch Now' : 'View AIS Statements',
      actionPath: '/ais',
    },
    {
      id: 'dim-2',
      title: 'Pre-Filing Document Completeness',
      score: 18,
      maxScore: 20,
      status: 'Ready (6 of 7 docs)',
      statusColor: 'emerald' as const,
      icon: FileText,
      desc: 'Form 16, 80C investment proofs, bank interest certificate, and Form 26AS verified.',
      actionText: 'Manage Documents',
      actionPath: '/documents',
    },
    {
      id: 'dim-3',
      title: 'Tax Regime Optimization',
      score: 20,
      maxScore: 20,
      status: 'Optimal Regime Selected',
      statusColor: 'emerald' as const,
      icon: Calculator,
      desc: 'New Tax Regime provides optimal tax calculation for your ₹8,40,000 salary profile.',
      actionText: 'Compare Regimes',
      actionPath: '/calculator',
    },
    {
      id: 'dim-4',
      title: 'Deduction & Exemption Accuracy',
      score: 18,
      maxScore: 20,
      status: 'High Accuracy',
      statusColor: 'emerald' as const,
      icon: Search,
      desc: 'Standard Deduction (₹75,000) applied. Section 80C and Section 80D opportunities reviewed.',
      actionText: 'Explore Deductions',
      actionPath: '/deductions',
    },
    {
      id: 'dim-5',
      title: 'Deadline & Verification Readiness',
      score: 18,
      maxScore: 20,
      status: 'On Track for July 31',
      statusColor: 'emerald' as const,
      icon: Calendar,
      desc: 'PAN is active and linked with Aadhaar card. E-verification ready.',
      actionText: 'Check Tax Calendar',
      actionPath: '/tax-calendar',
    },
  ];

  return (
    <Page
      title="Your Tax Readiness & Health Score"
      description="Dynamic pre-filing diagnostics and compliance monitoring derived from actual application state."
      eyebrow="Tax Readiness Diagnostics"
    >
      <div className="space-y-8">
        {/* Main Score Overview Card (Top Prominent Hero Placement) */}
        <Card goldAccent className="overflow-hidden bg-navy-950 p-6 text-white md:p-8 card-classical-gold">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge color="gold" className="flex items-center gap-1">
                  <HeartPulse size={12} /> Real-Time Readiness Monitor
                </Badge>
                <span className="text-xs text-slate-300">AY 2026–27 Assessment</span>
              </div>

              <h2 className="font-serif text-3xl font-bold text-white">
                Your Tax Readiness: <span className="text-gold-400">{score}% Ready</span>
              </h2>

              <p className="max-w-xl text-xs leading-6 text-slate-300">
                {score >= 90
                  ? 'Your profile is 100% return ready! All AIS records are reconciled and core documents are complete.'
                  : 'You are making steady progress. Resolving your remaining AIS mismatch will increase your score to over 90%.'}
              </p>

              <button
                onClick={() => setShowWhyNot100(!showWhyNot100)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-300 hover:text-gold-200 underline underline-offset-4"
              >
                <HelpCircle size={14} />
                Why isn't my score 100%?
              </button>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-gold-500/30 bg-navy-900/80 p-5 text-center min-w-[220px]">
              <span className="font-serif text-5xl font-bold text-gold-400">{score}%</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                {score >= 90 ? 'Grade A+ · Return Ready' : 'Needs Action · 1 Issue Remaining'}
              </span>

              <Button
                onClick={reRunAudit}
                disabled={analyzing}
                className="mt-4 text-xs py-1.5 px-3 bg-gold-500 text-navy-900 font-bold hover:bg-gold-400 border border-gold-400/60"
              >
                <RefreshCw size={13} className={`mr-1 ${analyzing ? 'animate-spin' : ''}`} />
                {analyzing ? 'Auditing...' : 'Re-Run Audit'}
              </Button>
            </div>
          </div>

          {/* Collapsible "Why isn't my score 100%?" detail box */}
          {showWhyNot100 && (
            <div className="mt-6 rounded-2xl border border-gold-400/40 bg-navy-900 p-5 text-xs text-slate-200 animate-rise">
              <h4 className="font-serif text-sm font-bold text-gold-300 flex items-center gap-2">
                <AlertTriangle size={16} className="text-amber-400" />
                Score Deduction Factors
              </h4>
              <ul className="mt-3 space-y-2">
                {activeMismatch ? (
                  <li className="flex items-start justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-950/30 p-3">
                    <div>
                      <strong className="text-amber-300">AIS Reconciliation Needed (-20%):</strong>
                      <p className="mt-0.5 text-slate-300">
                        AIS reports ₹18,500 bank interest vs TaxSaathi record of ₹15,500.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        resolveMismatch();
                        toast('AIS mismatch marked as reconciled! Tax Health updated to 92%', 'success');
                      }}
                      className="shrink-0 rounded-lg bg-emerald-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-600"
                    >
                      Resolve Mismatch Now
                    </button>
                  </li>
                ) : (
                  <li className="flex items-center gap-2 text-emerald-400 font-bold">
                    <CheckCircle2 size={16} /> All reconciliation issues resolved! Your score is 100% ready.
                  </li>
                )}
              </ul>
            </div>
          )}
        </Card>

        {/* Next Best Action Card */}
        <NextBestAction />

        {/* Itemized Readiness Checklist */}
        <Card className="p-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 size={20} className="text-emerald-600" />
              Tax Readiness Checklist Status
            </h3>
            <WhySeeingThisModal
              title="Tax Readiness Checklist"
              recommendationText="Itemized status of the 6 steps required for filing readiness."
              factors={[
                'Profile: Rahul Sharma (29, Salaried Software Engineer)',
                'ITR Recommendation: ITR-1 Sahaj',
                'AIS Mismatch Status: ' + (activeMismatch ? 'Discrepancy Pending (₹3,000)' : 'Reconciled'),
              ]}
            />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {checklistItems.map((item, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 rounded-xl border p-4 text-xs transition ${
                  item.status === 'complete'
                    ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/40 dark:bg-emerald-950/20'
                    : item.status === 'needs-attention'
                    ? 'border-amber-300 bg-amber-50/70 dark:border-amber-900/40 dark:bg-amber-950/20'
                    : 'border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-navy-950/40'
                }`}
              >
                {item.status === 'complete' ? (
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                ) : item.status === 'needs-attention' ? (
                  <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" />
                ) : (
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-slate-400 text-[10px] font-bold text-slate-500">
                    ○
                  </span>
                )}
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{item.label}</p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 5 Dimensions Breakdown */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles size={18} className="text-gold-600" />
              5 Key Statutory Dimensions Evaluated
            </h3>
          </div>

          <div className="grid gap-4">
            {dimensions.map((dim) => {
              const Icon = dim.icon;
              const pct = (dim.score / dim.maxScore) * 100;
              return (
                <Card key={dim.id} className="p-5 hover:border-gold-300 transition">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-700 border border-gold-400/30">
                        <Icon size={20} />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">{dim.title}</h4>
                          <Badge color={dim.statusColor}>{dim.status}</Badge>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-5">{dim.desc}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end">
                      <div className="text-right">
                        <span className="font-display text-base font-bold text-slate-900 dark:text-white">{dim.score}</span>
                        <span className="text-xs text-slate-400">/{dim.maxScore}</span>
                      </div>
                      <Button
                        variant="secondary"
                        className="text-xs px-3 py-1.5"
                        onClick={() => navigate(dim.actionPath)}
                      >
                        {dim.actionText} <ArrowRight size={13} className="ml-1" />
                      </Button>
                    </div>
                  </div>

                  <div className="mt-4">
                    <ProgressBar value={pct} color={pct === 100 ? 'gold' : 'emerald'} />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </Page>
  );
}
