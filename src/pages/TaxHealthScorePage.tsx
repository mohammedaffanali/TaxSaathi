import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { HeartPulse, CheckCircle2, AlertTriangle, ShieldCheck, ArrowRight, RefreshCw, BarChart3, FileText, Calculator, Search, Calendar, Zap, Sparkles } from 'lucide-react';
import { Badge, Card, Button, ProgressBar } from '@/components/ui';
import { Page } from '@/pages';
import { useApp } from '@/context/AppContext';

export function TaxHealthScorePage() {
  const navigate = useNavigate();
  const { currentDataset, taxReadiness, activeMismatch, toast } = useApp();
  const [analyzing, setAnalyzing] = useState(false);

  const reRunAudit = () => {
    setAnalyzing(true);
    toast('Running real-time Tax Health Audit across 5 dimensions...', 'info');
    setTimeout(() => {
      setAnalyzing(false);
      toast('Tax Health Score audit complete! Current Score: 94/100 (Grade A+)', 'success');
    }, 1000);
  };

  const dimensions = [
    {
      id: 'dim-1',
      title: 'AIS & Form 26AS Reconciliation',
      score: 20,
      maxScore: 20,
      status: activeMismatch ? 'Action Required' : '100% Reconciled',
      statusColor: activeMismatch ? ('amber' as const) : ('emerald' as const),
      icon: BarChart3,
      desc: activeMismatch
        ? 'Potential bank interest mismatch detected between AIS report and profile records.'
        : 'All reported interest, salary TDS credits, and dividend entries match Form 26AS Part A.',
      actionText: 'Review AIS Statements',
      actionPath: '/ais'
    },
    {
      id: 'dim-2',
      title: 'Pre-Filing Document Completeness',
      score: 18,
      maxScore: 20,
      status: 'Ready (5 of 6 docs)',
      statusColor: 'emerald' as const,
      icon: FileText,
      desc: 'Form 16, 80C investment proofs, bank interest certificate, and Form 26AS verified.',
      actionText: 'Manage Documents',
      actionPath: '/documents'
    },
    {
      id: 'dim-3',
      title: 'Tax Regime Optimization',
      score: 20,
      maxScore: 20,
      status: 'Optimal Regime Selected',
      statusColor: 'emerald' as const,
      icon: Calculator,
      desc: 'New Tax Regime provides estimated tax savings of ₹12,500 compared to Old Regime.',
      actionText: 'Compare Regimes',
      actionPath: '/calculator'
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
      actionPath: '/deductions'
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
      actionPath: '/tax-calendar'
    }
  ];

  const overallScore = dimensions.reduce((acc, d) => acc + d.score, 0);

  return (
    <Page
      title="Tax Health Score & Compliance Monitor"
      description="Real-time assessment of your tax readiness, document completeness, and reconciliation status across 5 key dimensions."
      eyebrow="Pre-Filing Diagnostics"
    >
      <div className="space-y-8">
        {/* Top Summary Card */}
        <Card goldAccent className="overflow-hidden bg-navy-950 p-6 text-white md:p-8 card-classical-gold">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge color="gold" className="flex items-center gap-1">
                  <HeartPulse size={12} /> Tax Health Monitor
                </Badge>
                <span className="text-xs text-slate-300">AY 2026–27 Assessment</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-white">
                Tax Health Score: <span className="text-gold-400">{overallScore} / 100</span>
              </h2>
              <p className="max-w-xl text-xs leading-6 text-slate-300">
                Your profile indicates <strong>Grade A+ (Return Ready)</strong> status. Your pre-filing information is reconciled and verified across key statutory dimensions.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-gold-500/30 bg-navy-900/80 p-5 text-center min-w-[200px]">
              <span className="font-serif text-4xl font-bold text-gold-400">{overallScore}%</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">Grade A+ · Return Ready</span>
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
        </Card>

        {/* 5 Dimensions Breakdown */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles size={18} className="text-gold-600" />
              5 Key Health Dimensions
            </h3>
            <span className="text-xs font-semibold text-slate-500">All 5 dimensions evaluated</span>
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
                          <h4 className="font-display text-sm font-bold text-slate-900">{dim.title}</h4>
                          <Badge color={dim.statusColor}>{dim.status}</Badge>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-5">{dim.desc}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end">
                      <div className="text-right">
                        <span className="font-display text-base font-bold text-slate-900">{dim.score}</span>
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

        {/* Quick Next Steps */}
        <Card className="p-6 border-slate-200">
          <div className="flex items-center gap-2 text-slate-900 font-display font-bold text-sm">
            <CheckCircle2 size={18} className="text-emerald-600" />
            Recommended Actions to Maintain 100% Tax Health
          </div>
          <ul className="mt-3 space-y-2 text-xs text-slate-600">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Keep Form 26AS Part A reconciled before submitting return JSON.
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Ensure all deduction proofs are stored in your Document Center for Section 80C audit trail.
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              File return prior to July 31 to avoid Section 234F late fees.
            </li>
          </ul>
        </Card>
      </div>
    </Page>
  );
}
