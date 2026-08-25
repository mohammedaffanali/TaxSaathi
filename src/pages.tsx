import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle, ArrowLeft, ArrowRight, BarChart3, BookOpen, Bot, Building2,
  Calculator as CalculatorIcon, CalendarDays, Check, CheckCircle2, CheckSquare, Circle,
  Clock3, Copy, FileCode, FileText, Info, Plus, RefreshCw, Search, Send, ShieldCheck,
  Sparkles, Square, Trash2, TrendingDown, TrendingUp, Upload, UserCheck, UserRound, Wallet, X, Zap
} from 'lucide-react';
import { AppShell, Footer, PublicHeader } from '@/components/layout';
import { Logo } from '@/components/Logo';
import { Badge, Button, Card, EmptyState, IconBox, Input, ProgressBar, SectionHeading, Select } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { deadlines, glossaryTerms } from '@/data';
import { calculateTax, formatINR, getITRRecommendation } from '@/utils';
import type { DocumentItem, ITRAnswers } from '@/types';
import { useTranslation } from '@/translations';
import { askOpenAI, decodeErrorWithOpenAI } from '@/services/openai';
import { featureRegistry, getNewFeatures } from '@/data/features';
import { DemoUserSwitcher } from '@/components/DemoUserSwitcher';
import { TaxSummaryPrintView } from '@/components/TaxSummaryPrintView';

/* ─── 1. HOME / LANDING ─────────────────────────────────────────── */
export function Home() {
  const { t } = useTranslation();

  const localFeaturesList = [
    { title: t('taxJourney'), desc: 'A guided path from profile to filing readiness.', icon: Zap, to: '/workflow', color: 'emerald' as const },
    { title: t('aisForm26as'), desc: 'Make sense of your tax statements.', icon: BarChart3, to: '/ais', color: 'blue' as const },
    { title: t('documents'), desc: 'Know exactly what to collect before filing.', icon: FileText, to: '/documents', color: 'teal' as const },
  ];

  const localToolsList = [
    { title: t('findMyItr'), desc: 'Answer a few questions to find your likely form.', icon: Search, to: '/itr-finder', color: 'blue' as const },
    { title: t('taxCalculator'), desc: 'Compare old and new regimes side by side.', icon: CalculatorIcon, to: '/calculator', color: 'amber' as const },
    { title: 'Error Decoder', desc: 'Know what portal errors mean and what to do.', icon: AlertTriangle, to: '/error-decoder', color: 'rose' as const },
    { title: 'Refund Tracker', desc: 'Follow your refund from processing to credit.', icon: RefreshCw, to: '/refund-tracker', color: 'teal' as const },
  ];

  const localResourcesList = [
    { title: t('askTaxSaathi'), desc: 'Chat with AI to decode tax jargon and get instant answers.', icon: Bot, to: '/assistant', color: 'emerald' as const },
    { title: t('taxGlossary'), desc: 'Understand difficult tax terms.', icon: BookOpen, to: '/glossary', color: 'amber' as const },
    { title: t('taxCalendar'), desc: 'Keep track of important tax deadlines and dates.', icon: CalendarDays, to: '/tax-calendar', color: 'blue' as const },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <PublicHeader />
      <section className="relative overflow-hidden bg-jali-pattern bg-[radial-gradient(circle_at_80%_20%,rgba(197,160,89,.14),transparent_40%),radial-gradient(circle_at_20%_80%,rgba(16,185,129,.12),transparent_35%)] pb-24 pt-36 md:pb-32 md:pt-48 border-b border-gold-500/20">
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_.95fr]">
          <div className="animate-rise">
            <Badge color="gold">TaxSathi AY 2026–27 Ready</Badge>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl font-bold leading-[1.14] tracking-tight text-white md:text-6xl">
              Understand, prepare & navigate<br /><span className="text-gold-400">your tax journey.</span>
            </h1>
            <p className="mt-6 max-w-xl text-xs leading-7 text-slate-300 md:text-sm">
              The official portal provides the tax services. TaxSathi helps you understand, prepare and navigate your taxes with proactive guidance and personalized insights.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/dashboard" className="rounded-xl bg-emerald-700 px-5 py-3.5 text-center text-xs font-bold text-white shadow-lg transition hover:bg-emerald-600 border border-emerald-600/50">
                {t('startJourney')} <ArrowRight className="ml-2 inline" size={16} />
              </Link>
              <Link to="/what-taxsaathi-adds" className="rounded-xl border border-gold-400/40 bg-slate-900/80 px-5 py-3.5 text-center text-xs font-bold text-gold-300 transition hover:border-gold-400 hover:bg-slate-900">
                What TaxSathi Adds
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
              <span><ShieldCheck className="mr-1.5 inline text-gold-400" size={15} />Independent Tax Assistance</span>
              <span><Check className="mr-1.5 inline text-gold-400" size={15} />Guided Readiness</span>
              <span><span className="mr-1.5 text-gold-400 font-serif font-bold">Aa</span>Multi-lingual support</span>
            </div>
          </div>
          <div className="animate-rise delay-2 relative">
            <div className="absolute -inset-8 rounded-full bg-gold-500/10 blur-3xl" />
            <Card goldAccent className="relative overflow-hidden border-gold-400/40 bg-navy-900/95 p-6 shadow-2xl backdrop-blur text-white">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="icon-box-classic flex h-9 w-9 items-center justify-center rounded-xl border border-gold-400/40 bg-navy-800 text-gold-400">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-serif font-bold text-white">{t('taxReadiness')}</p>
                    <p className="text-[10px] text-slate-400">Arjun Mehta · Demo profile</p>
                  </div>
                </div>
                <Badge color="gold">72% Ready</Badge>
              </div>
              <div className="flex items-center gap-6 py-6">
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full" style={{ background: 'conic-gradient(#C5A059 0deg 259deg, #1E293B 259deg)' }}>
                  <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-navy-950 border border-gold-500/30">
                    <span className="font-serif text-3xl font-bold text-gold-400">72%</span>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">ready</span>
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <p className="text-xs font-serif font-bold text-white">Your next best step</p>
                    <p className="mt-1 text-xs leading-5 text-slate-300">Review reported AIS interest mismatch (₹3,000 difference)</p>
                  </div>
                  <Link to="/ais" className="inline-flex items-center text-xs font-bold text-gold-400 hover:text-gold-300">
                    Review Mismatch <ArrowRight className="ml-1" size={13} />
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Section #features — Overview / Features */}
      <section id="features" className="bg-[#FAF8F5] bg-jali-pattern border-b border-slate-200/90 px-5 py-20 md:px-8 md:py-28 text-navy-900">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-gold-700">{t('overview')}</p>
            <h2 className="mt-3 font-serif text-3xl font-bold md:text-4xl text-navy-900">{t('featuresTitle')}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-6 text-slate-600">{t('featuresDesc')}</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {localFeaturesList.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} to={item.to} className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition hover:border-gold-400 hover:shadow-md card-classical">
                  <div>
                    <div className="icon-box-classic flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/40 bg-gold-50/60 text-gold-700">
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-5 font-serif text-lg font-bold text-navy-900 group-hover:text-gold-700 transition">{item.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-slate-500">{item.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-gold-700">
                    Explore feature <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
            <Link to="/what-taxsaathi-adds" className="group flex flex-col justify-between rounded-2xl border border-gold-400/60 bg-gradient-to-br from-gold-50/70 via-white to-ivory-100 p-6 transition hover:border-gold-500 hover:shadow-md card-classical-gold">
              <div>
                <div className="icon-box-classic flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/60 bg-white text-gold-700">
                  <Sparkles size={22} />
                </div>
                <h3 className="mt-5 font-serif text-lg font-bold text-navy-900 group-hover:text-gold-800 transition">What TaxSathi Adds</h3>
                <p className="mt-2 text-xs leading-5 text-slate-600">Explore proactive guidance, error decoding, and readiness features layered around official services.</p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-gold-800">
                See full capability matrix <ArrowRight size={14} className="transition group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Section #how — How it works */}
      <section id="how" className="bg-[#FAF8F5] bg-jali-pattern border-b border-slate-200/90 px-5 py-20 md:px-8 md:py-28 text-navy-900">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-gold-700">{t('howItWorksDesc')}</p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 md:text-4xl">{t('howItWorksTitle')}</h2>
            <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-slate-600">Four simple steps to get your return-ready checklist in order.</p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {[
              { title: t('howStep1'), desc: t('howStep1Desc') },
              { title: t('howStep2'), desc: t('howStep2Desc') },
              { title: t('howStep3'), desc: t('howStep3Desc') },
              { title: t('howStep4'), desc: t('howStep4Desc') },
            ].map((step, i) => (
              <div key={step.title} className="relative rounded-2xl border border-slate-200/90 bg-white p-6 text-center md:text-left transition hover:shadow-md card-classical">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-400/50 bg-slate-900 font-serif text-lg font-bold text-gold-400 md:mx-0">
                  0{i + 1}
                </div>
                <h3 className="mt-5 font-serif text-base font-bold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{step.desc}</p>
                {i < 3 && <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 hidden text-slate-300 lg:block z-10" size={20} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section #tools — Explore tools */}
      <section id="tools" className="bg-[#FAF8F5] bg-jali-pattern border-b border-slate-200/90 px-5 py-20 md:px-8 md:py-28 text-navy-900">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-gold-700">Smart Tax Utilities</p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 md:text-4xl">{t('toolsTitle')}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-6 text-slate-600">{t('toolsDesc')}</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {localToolsList.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link key={tool.title} to={tool.to} className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-gold-400 hover:shadow-md card-classical">
                  <div>
                    <div className="icon-box-classic flex h-10 w-10 items-center justify-center rounded-xl border border-gold-400/40 bg-gold-50/60 text-gold-700">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-4 font-serif text-sm font-bold text-navy-900 group-hover:text-gold-700 transition">{tool.title}</h3>
                    <p className="mt-1.5 text-xs leading-5 text-slate-500">{tool.desc}</p>
                  </div>
                  <div className="mt-5 flex items-center gap-1 text-xs font-bold text-gold-700">
                    Open tool <ArrowRight size={13} className="transition group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section #resources — More & Resources */}
      <section id="resources" className="bg-[#FAF8F5] bg-jali-pattern border-b border-slate-200/90 px-5 py-20 md:px-8 md:py-28 text-navy-900">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-gold-700">Knowledge & Guidance</p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 md:text-4xl">{t('resourcesTitle')}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-6 text-slate-600">{t('resourcesDesc')}</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {localResourcesList.map((res) => {
              const Icon = res.icon;
              return (
                <Link key={res.title} to={res.to} className="group rounded-2xl border border-slate-200/90 bg-white p-6 transition hover:border-gold-400 hover:shadow-md card-classical">
                  <div className="icon-box-classic flex h-10 w-10 items-center justify-center rounded-xl border border-gold-400/40 bg-gold-50/60 text-gold-700">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 font-serif text-base font-bold text-navy-900 group-hover:text-gold-700 transition">{res.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{res.desc}</p>
                  <div className="mt-5 flex items-center gap-1 text-xs font-bold text-gold-700">
                    Explore <ArrowRight size={13} className="transition group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-navy-950 px-5 py-16 text-center md:px-8 border-b border-gold-500/20 text-white">
        <h2 className="font-serif text-3xl font-bold text-white">{t('ctaTitle')}</h2>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-slate-300">{t('ctaDesc')}</p>
        <Link to="/dashboard" className="mt-7 inline-flex rounded-xl bg-gold-500 px-5 py-3.5 text-xs font-bold text-navy-900 shadow-lg hover:bg-gold-400 transition border border-gold-400/60 font-bold">
          {t('startJourney')} <ArrowRight className="ml-2" size={16} />
        </Link>
      </section>
      <Footer />
    </div>
  );
}

/* ─── 2. PAGE LAYOUT WRAPPER ────────────────────────────────────── */
export function Page({ children, title, description, eyebrow, action }: { children: ReactNode; title: string; description?: string; eyebrow?: string; action?: ReactNode }) {
  const { t } = useTranslation();

  const titleMap: Record<string, string> = {
    'My tax journey': t('taxJourney'),
    'Find my ITR': t('findMyItr'),
    'Tax calculator': t('taxCalculator'),
    'My documents': t('documents'),
    'Financial Portal (AIS, TIS & 26AS)': t('aisForm26as'),
    'Tax glossary': t('taxGlossary'),
    'Tax calendar': t('taxCalendar'),
    'Settings & Profile': t('settings'),
    'Settings': t('settings'),
    'Tax Services Directory': t('services'),
    'Verify Your PAN': t('verifyPan'),
    'Link Aadhaar': t('linkAadhaar'),
    'Instant e-PAN': t('instantEpan'),
    'Know Your TAN Details': t('knowTan'),
    'e-Pay Tax': t('epayTax'),
    'ITR Schema Validator': t('schemaValidator'),
    'e-Proceedings notice center': t('eProceedings'),
    'Rectification (Section 154)': t('rectification')
  };

  const displayTitle = titleMap[title] || title;
  return <AppShell><SectionHeading title={displayTitle} description={description} eyebrow={eyebrow} action={action} />{children}</AppShell>;
}

function DemoNotice() {
  return (
    <div className="mb-6 space-y-3">
      <DemoUserSwitcher />
      <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-3.5 text-xs text-blue-900">
        <Info size={16} className="mt-0.5 shrink-0 text-blue-600" />
        <p>
          <strong>Demo account · Fictional Data:</strong> This workspace uses realistic demo information. TaxSathi helps you understand, prepare and navigate your tax journey.
        </p>
      </div>
    </div>
  );
}

/* ─── 3. DASHBOARD ─────────────────────────────────────────────── */
export function Dashboard() {
  const { currentDataset, taxReadiness, activeMismatch, yoy, documents, seenFeatureIds } = useApp();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ready = taxReadiness.readyCount;
  const totalDocs = taxReadiness.totalCount;
  const newFeatures = getNewFeatures(seenFeatureIds);

  const quickActionsList = [
    { label: t('findMyItr'), to: '/itr-finder', icon: Search },
    { label: t('taxCalculator'), to: '/calculator', icon: CalculatorIcon },
    { label: t('documents'), to: '/documents', icon: Upload },
    { label: t('aisForm26as'), to: '/ais', icon: BarChart3 },
    { label: t('askTaxSaathi'), to: '/assistant', icon: Bot },
    { label: 'Decode error', to: '/error-decoder', icon: AlertTriangle }
  ];

  const recentActivitiesList = [
    { day: 'Today', title: 'Profile & Tax Readiness initialized', desc: `${currentDataset.profile.name} (${currentDataset.profile.employmentType}) workspace active` },
    { day: 'Yesterday', title: 'Form 26AS & AIS records processed', desc: activeMismatch ? 'Potential interest income mismatch flagged' : 'All reported records reconciled' },
    { day: '2 days ago', title: 'Tax Regime Comparison updated', desc: 'New Regime calculated with estimated savings' }
  ];

  const degree = Math.round((taxReadiness.score / 100) * 360);

  return (
    <Page title={`Welcome back, ${currentDataset.profile.name.split(' ')[0]}`} description={t('dashboardDesc')} action={<Badge color="gold">AY 2026–27</Badge>}>
      <DemoNotice />

      <div className="grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
        <Card goldAccent className="overflow-hidden bg-navy-950 p-6 text-white md:p-7 card-classical-gold">
          <div className="flex items-start justify-between">
            <div>
              <Badge color="gold">TaxSathi Readiness</Badge>
              <h2 className="mt-4 font-serif text-2xl font-bold">{t('taxReadiness')}</h2>
              <p className="mt-1 text-xs text-slate-300">Based on your preparation steps and document checks</p>
            </div>
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full" style={{ background: `conic-gradient(#C5A059 0deg ${degree}deg, #1E293B ${degree}deg)` }}>
              <div className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-navy-950 font-serif text-xl font-bold text-gold-400 border border-gold-500/30">{taxReadiness.score}%</div>
            </div>
          </div>
          <div className="mt-7">
            <ProgressBar value={taxReadiness.score} color="gold" />
            <div className="mt-3 flex justify-between text-xs text-slate-300 font-medium">
              <span>{taxReadiness.completedTasks.length} tasks completed</span>
              <span>{taxReadiness.pendingTasks.length} pending</span>
            </div>
          </div>
          <div className="mt-7 grid gap-2 sm:grid-cols-2">
            {taxReadiness.completedTasks.map((task) => (
              <div key={task} className="flex items-center gap-2 text-xs text-gold-300 font-medium">
                <CheckCircle2 size={15} className="shrink-0 text-gold-400" /> {task}
              </div>
            ))}
            {taxReadiness.pendingTasks.map((task) => (
              <div key={task} className="flex items-center gap-2 text-xs text-slate-400">
                <Circle size={15} className="shrink-0" /> {task}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gold-700 font-serif">Taxpayer Profile</p>
              <p className="mt-1 font-serif text-xl font-bold text-navy-900">{currentDataset.profile.name}</p>
            </div>
            <div className="icon-box-classic flex h-10 w-10 items-center justify-center rounded-xl border border-gold-400/40 bg-gold-50 text-gold-700">
              <UserRound size={19} />
            </div>
          </div>
          <div className="mt-6 space-y-3.5 border-t border-slate-100 pt-5 text-xs">
            <div className="flex justify-between"><span className="text-slate-500">PAN</span><strong className="text-navy-900">{currentDataset.profile.pan}</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Employment</span><strong className="text-navy-900">{currentDataset.profile.employmentType}</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">City / Status</span><strong className="text-navy-900">{currentDataset.profile.city} · {currentDataset.profile.residency}</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Documents Ready</span><strong className="text-emerald-700 font-bold">{ready} of {totalDocs}</strong></div>
          </div>
          <Link to="/settings" className="mt-6 inline-flex items-center text-xs font-bold text-gold-700 hover:text-gold-800">{t('editProfile')} <ArrowRight size={15} className="ml-1" /></Link>
        </Card>
      </div>

      {activeMismatch && (
        <div className="mt-6 rounded-2xl border border-gold-300/80 bg-gold-50/70 p-5 shadow-xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="icon-box-classic flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-400/60 bg-white text-gold-700">
                <AlertTriangle size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-sm font-bold text-navy-900">Potential AIS Mismatch Detected</h3>
                  <Badge color="gold">Action Required</Badge>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-700">
                  {activeMismatch.description}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 italic">
                  Why it matters: {activeMismatch.whyItMatters}
                </p>
              </div>
            </div>
            <Link
              to="/ais"
              className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-gold-400 border border-gold-500/50 hover:bg-slate-800 transition"
            >
              Review Mismatch <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Card className="p-6">
          <h3 className="font-serif text-base font-bold text-navy-900">{t('dashboard.quickActions')}</h3>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {quickActionsList.map(({ label, to, icon: Icon }) => (
              <Link key={to} to={to} className="flex flex-col gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3.5 text-xs font-semibold text-slate-700 transition hover:border-gold-400 hover:bg-gold-50/40 hover:text-navy-900 shadow-xs">
                <IconBox icon={Icon} color="gold" />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          {/* SIMULATED NEW FEATURE WIDGET (Requirement #12) */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <div className="rounded-xl border border-gold-300/80 bg-gradient-to-r from-gold-50/90 to-ivory-100 p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold-500 text-navy-900 font-bold text-xs">NEW</span>
                  <h4 className="font-serif text-xs font-bold text-navy-900">{t('features.taxHealthScore.title')}</h4>
                </div>
                <Badge color="gold">94 / 100</Badge>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">{t('features.taxHealthScore.description')}</p>
              <button
                onClick={() => navigate('/tax-health-score')}
                className="mt-3 text-xs font-bold text-gold-800 hover:text-gold-900 inline-flex items-center gap-1"
              >
                {t('features.taxHealthScore.cta')} <ArrowRight size={13} />
              </button>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Year-over-Year Tax Insight</span>
              <span className="text-xs font-semibold text-emerald-600">{yoy.previousYear} vs {yoy.currentYear}</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center rounded-xl bg-slate-50 p-3">
              <div>
                <p className="text-[11px] text-slate-400">Income</p>
                <p className="mt-0.5 text-xs font-bold text-slate-800">+{yoy.incomeChangePct}%</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Deductions</p>
                <p className="mt-0.5 text-xs font-bold text-emerald-600">₹{formatINR(yoy.currentDeductions)}</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Tax Trend</p>
                <p className={`mt-0.5 text-xs font-bold ${yoy.taxChangePct <= 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {yoy.taxChangePct <= 0 ? `${yoy.taxChangePct}%` : `+${yoy.taxChangePct}%`}
                </p>
              </div>
            </div>
            <Link to="/comparison" className="mt-3 inline-flex items-center text-xs font-bold text-emerald-700">
              View Full Comparison <ArrowRight size={13} className="ml-1" />
            </Link>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-800">{t('recentActivity')}</h3>
            <Clock3 size={18} className="text-slate-400" />
          </div>
          <div className="mt-5 space-y-5">
            {recentActivitiesList.map(({ day, title, desc }) => (
              <div key={title} className="flex gap-3">
                <div className="relative flex w-5 justify-center">
                  <span className="z-10 mt-1 flex h-3 w-3 rounded-full border-2 border-emerald-500 bg-white" />
                  <span className="absolute top-4 h-full w-px bg-slate-200 last:hidden" />
                </div>
                <div className="-mt-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{day}</p>
                  <p className="mt-1 text-sm font-bold text-slate-800">{title}</p>
                  <p className="mt-1 text-xs text-slate-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/workflow" className="mt-6 inline-flex items-center text-sm font-bold text-emerald-700">{t('continueJourney')} <ArrowRight size={15} className="ml-1" /></Link>
        </Card>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
            <Sparkles size={19} />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-slate-900">Discover What TaxSathi Adds</p>
            <p className="mt-0.5 text-xs leading-5 text-slate-500">Explore features designed to make tax preparation simpler, more transparent, and proactive.</p>
          </div>
        </div>
        <Link
          to="/what-taxsaathi-adds"
          className="shrink-0 flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition shadow-sm"
        >
          Explore Features <ArrowRight size={13} />
        </Link>
      </div>

      {newFeatures.length > 0 && (
        <div className="mt-5 rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <p className="font-display text-sm font-bold text-slate-900">What's new in TaxSathi?</p>
              <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">{newFeatures.length} new</span>
            </div>
            <Link to="/what-taxsaathi-adds" className="text-xs font-bold text-emerald-700">See all <ArrowRight size={13} className="inline" /></Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {newFeatures.slice(0, 4).map((feature) => {
              const Icon = feature.icon;
              return (
                <Link key={feature.id} to="/what-taxsaathi-adds" className="flex items-start gap-3 rounded-xl border border-slate-100 p-3 hover:border-emerald-200 hover:bg-emerald-50 transition">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 truncate">{feature.title}</p>
                    <p className="mt-0.5 text-[11px] leading-4 text-slate-500 line-clamp-2">{feature.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </Page>
  );
}

/* ─── 4. TAX WORKFLOW ───────────────────────────────────────────── */
function WorkflowStepper() {
  const { workflowStep } = useApp();
  const steps = [['Profile', '/workflow/profile'], ['ITR eligibility', '/workflow/itr'], ['Tax calculation', '/workflow/tax'], ['Documents', '/workflow/documents'], ['Review', '/workflow/review']];
  return (
    <div className="mb-7 overflow-x-auto">
      <div className="flex min-w-[650px] items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
        {steps.map(([label, to], i) => (
          <div key={to} className="flex flex-1 items-center">
            <Link to={to} className="flex items-center gap-2">
              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${i + 1 < workflowStep ? 'bg-emerald-600 text-white' : i + 1 === workflowStep ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'}`}>
                {i + 1 < workflowStep ? <Check size={14} /> : i + 1}
              </span>
              <span className={`hidden text-xs font-semibold sm:block ${i + 1 === workflowStep ? 'text-slate-900' : 'text-slate-400'}`}>{label}</span>
            </Link>
            {i < 4 && <div className={`mx-3 h-px flex-1 ${i + 1 < workflowStep ? 'bg-emerald-300' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Workflow({ step = 1 }: { step?: number }) {
  return (
    <Page title="My tax journey" description="A clear, guided path to get your return-ready checklist in order.">
      <WorkflowStepper />
      {step === 1 ? <ProfileStep /> : step === 2 ? <ITRForm /> : step === 3 ? <TaxStep /> : step === 4 ? <DocumentsStep /> : <ReviewStep />}
    </Page>
  );
}

function ProfileStep() {
  const { profile, setProfile, setWorkflowStep, toast } = useApp();
  const nav = useNavigate();
  return (
    <Card className="max-w-3xl p-6 md:p-8">
      <div className="mb-7">
        <Badge color="emerald">Step 1 of 5</Badge>
        <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">Tell us about yourself</h2>
        <p className="mt-2 text-sm text-slate-500">This helps us tailor the guidance to your situation.</p>
      </div>
      <div className="space-y-6">
        <Select label="Taxpayer type" value={profile.taxpayerType} onChange={(e) => setProfile({ taxpayerType: e.target.value as typeof profile.taxpayerType })}>
          <option>Salaried</option>
          <option>Freelancer / Professional</option>
          <option>Senior Citizen</option>
        </Select>
        <div>
          <p className="mb-2 text-sm font-semibold text-slate-700">Residency status</p>
          <div className="grid gap-2 sm:grid-cols-3">
            {['Resident', 'RNOR', 'Non-Resident'].map((value) => (
              <button key={value} onClick={() => setProfile({ residency: value as typeof profile.residency })} className={`rounded-xl border p-3 text-left text-sm font-semibold transition ${profile.residency === value ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>{value}</button>
            ))}
          </div>
        </div>
        <Select label="Assessment year" value={profile.assessmentYear} onChange={(e) => setProfile({ assessmentYear: e.target.value })}>
          <option>AY 2026–27</option>
          <option>AY 2025–26</option>
        </Select>
        <div className="flex justify-end border-t border-slate-100 pt-5">
          <Button onClick={() => { setProfile({ completed: true }); setWorkflowStep(2); toast('Profile saved'); nav('/workflow/itr'); }}>Continue <ArrowRight size={16} /></Button>
        </div>
      </div>
    </Card>
  );
}

function ITRForm({ compact = false }: { compact?: boolean }) {
  const { itrAnswers, setITRAnswers, setWorkflowStep, toast } = useApp();
  const nav = useNavigate();
  const recommendation = getITRRecommendation(itrAnswers);
  const toggleIncome = (income: string) => setITRAnswers({ incomeSources: itrAnswers.incomeSources.includes(income) ? itrAnswers.incomeSources.filter((x) => x !== income) : [...itrAnswers.incomeSources, income] });
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <Card className="p-6 md:p-8">
        <div className="mb-7">
          <Badge color="blue">{compact ? 'ITR finder' : 'Step 2 of 5'}</Badge>
          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">Let’s find your ITR form</h2>
          <p className="mt-2 text-sm text-slate-500">Select everything that applies. You can change these answers anytime.</p>
        </div>
        <div className="space-y-6">
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">What are your income sources?</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {['Salary', 'House Property', 'Capital Gains', 'Business / Profession', 'Foreign Income'].map((income) => (
                <label key={income} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${itrAnswers.incomeSources.includes(income) ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-700' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                  <input type="checkbox" checked={itrAnswers.incomeSources.includes(income)} onChange={() => toggleIncome(income)} className="accent-emerald-600" />{income}
                </label>
              ))}
            </div>
          </div>
          <Select label="House property" value={itrAnswers.houseProperty} onChange={(e) => setITRAnswers({ houseProperty: e.target.value })}>
            <option>None</option>
            <option>One property</option>
            <option>Two or more</option>
          </Select>
          <Select label="Annual income range" value={itrAnswers.incomeRange} onChange={(e) => setITRAnswers({ incomeRange: e.target.value })}>
            <option>Below ₹5 lakh</option>
            <option>₹5–10 lakh</option>
            <option>₹10–20 lakh</option>
            <option>₹20–50 lakh</option>
            <option>Above ₹50 lakh</option>
          </Select>
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">A few additional questions</p>
            <div className="space-y-2">
              {[
                ['foreignAssets', 'Do you have foreign assets?'],
                ['companyDirector', 'Are you a company director?'],
                ['unlistedShares', 'Do you hold unlisted shares?'],
                ['agriculturalIncome', 'Agricultural income above ₹5,000?'],
                ['broughtForwardLosses', 'Do you have brought-forward losses?']
              ].map(([key, label]) => (
                <label key={key} className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-3 text-sm text-slate-600">
                  <span>{label}</span>
                  <input type="checkbox" checked={Boolean(itrAnswers[key as keyof ITRAnswers])} onChange={(e) => setITRAnswers({ [key]: e.target.checked })} className="h-4 w-4 accent-emerald-600" />
                </label>
              ))}
            </div>
          </div>
          {!compact && (
            <div className="flex justify-between border-t border-slate-100 pt-5">
              <Button variant="secondary" onClick={() => nav('/workflow/profile')}><ArrowLeft size={16} /> Back</Button>
              <Button onClick={() => { setWorkflowStep(3); toast('ITR recommendation generated'); nav('/workflow/tax'); }}>Continue <ArrowRight size={16} /></Button>
            </div>
          )}
        </div>
      </Card>
      <Card className="h-fit border-emerald-100 bg-emerald-50/50 p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Live recommendation</p>
        <div className="mt-4 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 font-display text-sm font-bold text-white">{recommendation.form}</span>
          <div>
            <Badge color="emerald">Likely eligible</Badge>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900">Recommended: {recommendation.form}</h3>
          </div>
        </div>
        <p className="mt-5 text-xs font-bold text-slate-700">Why this form?</p>
        <ul className="mt-2 space-y-2">
          {recommendation.reason.map((reason) => <li key={reason} className="flex gap-2 text-xs leading-5 text-slate-600"><Check size={14} className="mt-0.5 shrink-0 text-emerald-600" />{reason}</li>)}
        </ul>
        <p className="mt-5 text-xs font-bold text-slate-700">Required schedules</p>
        <div className="mt-2 flex flex-wrap gap-1.5">{recommendation.schedules.map((s) => <Badge key={s} color="slate">{s}</Badge>)}</div>
        <p className="mt-6 border-t border-emerald-100 pt-4 text-[11px] leading-5 text-slate-500">Guidance recommendation only, not a final filing determination.</p>
      </Card>
    </div>
  );
}

export function ITRFinder() {
  return <Page title="Find my ITR" description="A quick, friendly way to understand which return form may fit your profile." eyebrow="Tax tool"><ITRForm compact /></Page>;
}

/* ─── 5. TAX CALCULATOR ─────────────────────────────────────────── */
function TaxStep() {
  const { taxInputs, setTaxInputs, calculate, taxResults, toast } = useApp();
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const update = (key: keyof typeof taxInputs, value: string) => setTaxInputs({ [key]: Number(value) || 0 });
  const run = () => {
    setLoading(true);
    window.setTimeout(() => { calculate(); setLoading(false); toast('Calculation updated'); }, 450);
  };
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <Card className="p-6 md:p-8">
        <Badge color="amber">Step 3 of 5</Badge>
        <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">Understand your tax estimate</h2>
        <p className="mt-2 text-sm text-slate-500">Use the demo figures or adjust them to see how the regimes compare.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          {[
            ['basicSalary', 'Basic salary'], ['hra', 'HRA'], ['rentPaid', 'Rent paid'],
            ['otherAllowances', 'Other allowances'], ['otherIncome', 'Other income'],
            ['section80C', 'Section 80C'], ['section80D', 'Section 80D'],
            ['homeLoanInterest', 'Home loan interest'], ['nps', 'NPS contribution']
          ].map(([key, label]) => (
            <Input key={key} label={label} type="number" value={taxInputs[key as keyof typeof taxInputs]} onChange={(e) => update(key as keyof typeof taxInputs, e.target.value)} />
          ))}
        </div>
        <div className="mt-7 flex justify-between border-t border-slate-100 pt-5">
          <Button variant="secondary" onClick={() => nav('/workflow/itr')}><ArrowLeft size={16} /> Back</Button>
          <Button onClick={run} disabled={loading}>{loading ? 'Calculating…' : 'Calculate estimate'} <CalculatorIcon size={16} /></Button>
        </div>
      </Card>
      <TaxResultCard results={taxResults} />
    </div>
  );
}

function TaxResultCard({ results }: { results: { old: ReturnType<typeof calculateTax>; newer: ReturnType<typeof calculateTax> } | null }) {
  const old = results?.old;
  const newer = results?.newer;
  const savings = old && newer ? old.totalTax - newer.totalTax : 0;
  return (
    <Card className="h-fit overflow-hidden">
      <div className="bg-slate-900 p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Estimated outcome</p>
        <h3 className="mt-2 font-display text-2xl font-bold">{newer ? formatINR(newer.totalTax) : '—'}</h3>
        <p className="mt-1 text-xs text-slate-400">New regime total tax</p>
      </div>
      <div className="p-6">
        {newer ? (
          <>
            <div className="flex items-center justify-between rounded-xl bg-emerald-50 p-3">
              <span className="text-xs font-semibold text-emerald-800">Recommended regime</span>
              <Badge color="emerald">New regime</Badge>
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Old regime</span><strong>{formatINR(old?.totalTax ?? 0)}</strong></div>
              <div className="flex justify-between"><span className="text-slate-500">New regime</span><strong>{formatINR(newer.totalTax)}</strong></div>
              <div className="flex justify-between border-t border-slate-100 pt-3"><span className="font-semibold text-slate-700">Estimated savings</span><strong className="text-emerald-600">{formatINR(Math.max(savings, 0))}</strong></div>
            </div>
            <p className="mt-5 text-[11px] leading-5 text-slate-400">For guidance only. Verify current rules before filing.</p>
          </>
        ) : (
          <EmptyState icon={CalculatorIcon} title="Ready when you are" description="Enter your figures and calculate an estimate to compare both regimes." />
        )}
      </div>
    </Card>
  );
}

export function CalculatorPage() {
  return <Page title="Tax calculator" description="Compare old and new tax regimes with a clear, personal estimate." eyebrow="Tax tool"><TaxStep /></Page>;
}

/* ─── 6. DOCUMENTS ─────────────────────────────────────────────── */
function DocumentCard({ document, onUpload, onRemove }: { document: DocumentItem; onUpload: (file: File) => void; onRemove: () => void }) {
  const colors = { Needed: 'amber', Uploaded: 'blue', Reviewed: 'emerald', Optional: 'slate' } as const;
  return (
    <Card className="p-5 transition hover:shadow-lift">
      <div className="flex items-start justify-between">
        <IconBox icon={document.name.includes('Statement') || document.name.includes('26AS') ? BarChart3 : FileText} color={document.status === 'Needed' ? 'amber' : document.status === 'Reviewed' ? 'emerald' : 'blue'} />
        <Badge color={colors[document.status]}>{document.status}</Badge>
      </div>
      <h3 className="mt-5 text-sm font-bold text-slate-800">{document.name}</h3>
      <p className="mt-1 min-h-[40px] text-xs leading-5 text-slate-500">{document.description}</p>
      {document.filename ? (
        <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
          <span className="max-w-[160px] truncate text-[11px] font-semibold text-slate-600">{document.filename}</span>
          <button onClick={onRemove} className="text-slate-400 hover:text-rose-600" aria-label={`Remove ${document.name}`}><X size={14} /></button>
        </div>
      ) : (
        <label className={`mt-4 flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed px-3 py-2 text-xs font-bold ${document.status === 'Optional' ? 'border-slate-200 text-slate-400' : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'}`}>
          {document.status === 'Optional' ? 'Add if relevant' : 'Add document'}
          <Upload size={13} />
          <input type="file" className="hidden" onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])} />
        </label>
      )}
    </Card>
  );
}

export function DocumentsPage() {
  const { documents, addDocument, removeDocument, toast } = useApp();
  const ready = documents.filter((d) => d.status === 'Uploaded' || d.status === 'Reviewed').length;
  return (
    <Page title="My documents" description="A simple checklist for the documents that make filing easier." eyebrow="Document center" action={<Badge color="emerald">{ready} of {documents.length} ready</Badge>}>
      <div className="mb-6"><ProgressBar value={(ready / documents.length) * 100} /><p className="mt-2 text-xs text-slate-500">{ready} documents ready · {documents.length - ready} remaining</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {documents.map((doc) => (
          <DocumentCard key={doc.id} document={doc} onUpload={(file) => { addDocument(doc.id, file.name); toast('Document added'); }} onRemove={() => { removeDocument(doc.id); toast('Document removed', 'info'); }} />
        ))}
      </div>
      <div className="mt-7 flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-5 text-slate-500">
        <ShieldCheck size={17} className="shrink-0 text-emerald-600" />Your files stay in this demo workspace and are not uploaded to a server.
      </div>
    </Page>
  );
}

function DocumentsStep() {
  const nav = useNavigate();
  const { documents, setWorkflowStep } = useApp();
  const ready = documents.filter((d) => d.status === 'Uploaded' || d.status === 'Reviewed').length;
  return (
    <Card className="p-6 md:p-8">
      <Badge color="teal">Step 4 of 5</Badge>
      <h2 className="mt-4 font-display text-2xl font-bold">Get your documents in order</h2>
      <p className="mt-2 text-sm text-slate-500">You can add documents now or come back later.</p>
      <div className="mt-7 rounded-2xl bg-slate-50 p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-display text-3xl font-bold text-slate-900">{ready}<span className="text-lg text-slate-400">/{documents.length}</span></p>
            <p className="mt-1 text-xs text-slate-500">documents ready</p>
          </div>
          <Link to="/documents" className="text-sm font-bold text-emerald-700">Manage documents <ArrowRight size={14} className="ml-1 inline" /></Link>
        </div>
        <div className="mt-4"><ProgressBar value={(ready / documents.length) * 100} /></div>
      </div>
      <div className="mt-7 flex justify-between border-t border-slate-100 pt-5">
        <Button variant="secondary" onClick={() => nav('/workflow/tax')}><ArrowLeft size={16} /> Back</Button>
        <Button onClick={() => { setWorkflowStep(5); nav('/workflow/review'); }}>Continue <ArrowRight size={16} /></Button>
      </div>
    </Card>
  );
}

function ReviewStep() {
  const { profile, itrAnswers, taxResults, documents, reviewComplete, setReviewComplete, toast } = useApp();
  const nav = useNavigate();
  const recommendation = getITRRecommendation(itrAnswers);
  const ready = documents.filter((d) => d.status === 'Uploaded' || d.status === 'Reviewed').length;
  if (reviewComplete) return (
    <Card className="mx-auto max-w-2xl p-8 text-center md:p-12">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><CheckCircle2 size={34} /></div>
      <h2 className="mt-6 font-display text-2xl font-bold">Your TaxSathi checklist is complete</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">You’ve reviewed your profile, ITR recommendation, estimated tax, and document readiness.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button onClick={() => nav('/dashboard')}>Go to dashboard <ArrowRight size={16} /></Button>
        <Button variant="secondary" onClick={() => setReviewComplete(false)}>View summary</Button>
      </div>
    </Card>
  );
  return (
    <Card className="p-6 md:p-8">
      <Badge color="emerald">Step 5 of 5</Badge>
      <h2 className="mt-4 font-display text-2xl font-bold">Your final review</h2>
      <p className="mt-2 text-sm text-slate-500">Everything looks good. Here’s a snapshot of your readiness.</p>
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {[
          ['Your profile', `${profile.taxpayerType} · ${profile.residency} · ${profile.assessmentYear}`],
          ['ITR recommendation', `${recommendation.form} · Likely eligible`],
          ['Tax regime', `New regime · ${taxResults ? formatINR(Math.max(taxResults.old.totalTax - taxResults.newer.totalTax, 0)) + ' estimated savings' : 'Calculate to compare'}`],
          ['Documents', `${ready}/${documents.length} ready`]
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-100 p-4">
            <p className="text-xs font-semibold text-slate-400">{label}</p>
            <p className="mt-2 text-sm font-bold text-slate-800">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50 p-4">
        <p className="text-xs font-bold text-amber-900">Outstanding items</p>
        <ul className="mt-2 space-y-1 text-xs text-amber-800">
          <li>• Review AIS statement & interest records</li>
          <li>• Upload Form 26AS tax credit statement</li>
          <li>• Confirm potential deductions</li>
        </ul>
      </div>

      {/* Export / Print Summary */}
      <div className="mt-6">
        <TaxSummaryPrintView />
      </div>

      <div className="mt-7 flex justify-between border-t border-slate-100 pt-5">
        <Button variant="secondary" onClick={() => nav('/workflow/documents')}><ArrowLeft size={16} /> Go back</Button>
        <Button onClick={() => { setReviewComplete(true); toast('Review complete'); }}>Complete review <Check size={16} /></Button>
      </div>
    </Card>
  );
}

/* ─── 7. AIS & 26AS ─────────────────────────────────────────────── */
export function AIS() {
  const { activeMismatch, resolveMismatch, toast } = useApp();
  const [analyzing, setAnalyzing] = useState(false);

  return (
    <Page title="Financial Portal (AIS, TIS & 26AS)" description="Check financial reports, TDS credits, and aggregated transaction history." eyebrow="Tax statements">
      <div className="space-y-6">
        {/* Actionable AIS Mismatch Guidance */}
        {activeMismatch ? (
          <Card className="border-amber-200 bg-amber-50/70 p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <AlertTriangle size={22} />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-amber-950">Actionable Mismatch: {activeMismatch.category}</h3>
                  <Badge color="amber">Potential Mismatch</Badge>
                </div>
                <p className="mt-2 text-xs leading-5 text-amber-900 font-medium">
                  {activeMismatch.description}
                </p>

                <div className="mt-4 space-y-2 rounded-xl bg-white/80 p-4 text-xs">
                  <p className="font-bold text-slate-800">Why does it matter?</p>
                  <p className="text-slate-600 leading-5">{activeMismatch.whyItMatters}</p>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-xs font-bold text-amber-950">What can I do?</p>
                  <ol className="space-y-1 text-xs text-amber-900">
                    {activeMismatch.whatToCheck.map((step, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-bold text-amber-700">{i + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-5 flex justify-end border-t border-amber-200/60 pt-4">
                  <Button
                    onClick={() => {
                      resolveMismatch();
                      toast('AIS mismatch marked as reconciled', 'success');
                    }}
                    className="bg-amber-700 hover:bg-amber-800 text-white"
                  >
                    Mark Mismatch as Reconciled <Check size={16} />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="border-emerald-100 bg-emerald-50/60 p-5">
            <div className="flex items-center gap-3 text-xs text-emerald-900">
              <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold">All AIS records reconciled</p>
                <p className="mt-0.5 text-emerald-700">No active income mismatches detected between AIS reports and TaxSathi records.</p>
              </div>
            </div>
          </Card>
        )}

        <Card className="p-6 md:p-8">
          <h2 className="font-display text-lg font-bold">Uploaded Statement Summary</h2>
          <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100 text-xs">
            <div className="flex justify-between p-3.5"><span className="text-slate-500">Form 26AS Tax Credits</span><strong className="text-emerald-600">₹79,800 TDS Deposited</strong></div>
            <div className="flex justify-between p-3.5"><span className="text-slate-500">AIS Reported Gross Income</span><strong className="text-slate-800">₹12,98,500</strong></div>
            <div className="flex justify-between p-3.5"><span className="text-slate-500">Reconciliation Status</span><strong className={activeMismatch ? 'text-amber-600' : 'text-emerald-600'}>{activeMismatch ? 'Pending Mismatch Check' : '100% Reconciled'}</strong></div>
          </div>
        </Card>
      </div>
    </Page>
  );
}

/* ─── 8. OTHER CORE UTILITY PAGES ───────────────────────────────── */
export function Assistant() {
  const { language, toast } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<{
    id: string;
    sender: 'user' | 'bot';
    text: string;
    actionCard?: { title: string; actionText: string; path: string; color: 'emerald' | 'blue' | 'amber' | 'rose' | 'teal' };
    timestamp: string;
  }[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hello! I am your TaxSaathi AI Chatbot. Ask me anything about ITR forms, tax regimes, AIS reconciliation, 80C deductions, or CA consultation.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actionCard: {
        title: 'Tax Services Directory',
        actionText: 'Explore CA & Compliance Hub',
        path: '/services-directory',
        color: 'emerald'
      }
    }
  ]);

  const quickPromptChips = [
    { label: 'Form Selector', prompt: 'Which ITR form fits salaried income?' },
    { label: 'Old vs New Regime', prompt: 'Compare Old vs New Tax Regime for AY 2026-27' },
    { label: 'HRA Rules', prompt: 'How is HRA exemption calculated under Section 10(13A)?' },
    { label: '80C Deductions', prompt: 'What qualifies for Section 80C tax deduction limit?' },
    { label: 'AIS Mismatch', prompt: 'How do I resolve interest mismatch in AIS report?' },
    { label: 'Book CA', prompt: 'How can I consult a Chartered Accountant for business compliance?' },
    { label: 'Error Code 104', prompt: 'How do I fix Portal Error Code 104 TDS mismatch?' },
  ];

  const getSmartFallbackResponse = (userPrompt: string) => {
    const p = userPrompt.toLowerCase().trim();

    const isGreeting = ['hi', 'hello', 'hey', 'good morning', 'good evening', 'namaste', 'greetings', 'help', 'start'].some(g => p === g || p.startsWith(g + ' ') || p.endsWith(' ' + g));
    if (isGreeting) {
      return {
        text: `Hello! 👋 Welcome to TaxSaathi AI Assistant.\n\nI can help you navigate your tax journey for AY 2026-27. Here are a few topics you can ask me about:\n• "Which ITR form fits salaried income?"\n• "Compare Old vs New Tax Regime"\n• "How is HRA exemption calculated?"\n• "What qualifies under Section 80C?"\n• "Consult a Chartered Accountant for business compliance"\n• "Fix AIS interest mismatch"\n\nHow can I assist you today?`,
        actionCard: { title: 'Tax Services Hub', actionText: 'Explore All Tools', path: '/services', color: 'emerald' as const }
      };
    }

    if (p.includes('itr') || p.includes('form') || p.includes('sahaj') || p.includes('sugam')) {
      return {
        text: `Based on Indian Income Tax rules for AY 2026-27:\n\n• **ITR-1 (Sahaj)**: For resident individuals with total income up to ₹50 Lakh from Salary, 1 house property, and interest income.\n• **ITR-2**: For individuals/HUFs with capital gains, foreign assets, or multiple house properties (no business income).\n• **ITR-3**: For individuals with business or professional income (PGBP).\n• **ITR-4 (Sugam)**: For presumptive business income under Sec 44AD/44ADA up to ₹2 Crore.\n\nYou can use our interactive **ITR Form Finder** tool to verify your form in 3 quick questions.`,
        actionCard: { title: 'ITR Form Finder', actionText: 'Launch Form Finder', path: '/itr-finder', color: 'blue' as const }
      };
    }

    if (p.includes('regime') || p.includes('old vs new') || p.includes('rate') || p.includes('calculator') || p.includes('slab')) {
      return {
        text: `Here is a comparison under AY 2026-27 provisions:\n\n• **New Tax Regime (Default)**: Concessional tax slabs (0% up to ₹3L, 5% 3L-7L, 10% 7L-10L, 15% 10L-12L, 20% 12L-15L, 30% above 15L). Includes ₹75,000 Standard Deduction and Sec 87A rebate for taxable income up to ₹7 Lakh.\n• **Old Tax Regime**: Higher slab rates but allows deductions like 80C (₹1.5L), 80D (health insurance), HRA, LTA, and Sec 24(b) home loan interest (₹2L).\n\nUse our **Tax Calculator** to compare side-by-side with your exact income figures.`,
        actionCard: { title: 'Tax Regime Calculator', actionText: 'Compare Regimes Now', path: '/calculator', color: 'amber' as const }
      };
    }

    if (p.includes('80c') || p.includes('deduction') || p.includes('investment') || p.includes('save tax')) {
      return {
        text: `Key tax deduction limits under the Old Tax Regime for AY 2026-27:\n\n• **Section 80C** (Max ₹1.5 Lakh): EPF, PPF, ELSS funds, LIC premium, home loan principal repayment, school fees.\n• **Section 80D**: Health Insurance premium (up to ₹25,000 for self/family, ₹50,000 for senior citizen parents).\n• **Section 80CCD(1B)**: Additional NPS investment deduction up to ₹50,000.\n• **Section 24(b)**: Home loan self-occupied interest deduction up to ₹2 Lakh.\n\nExplore missing deduction areas using our Proactive Deduction Discovery utility.`,
        actionCard: { title: 'Proactive Deduction Finder', actionText: 'Explore Deductions', path: '/deductions', color: 'emerald' as const }
      };
    }

    if (p.includes('hra') || p.includes('rent')) {
      return {
        text: `HRA Exemption under Section 10(13A) is calculated as the **MINIMUM** of:\n1. Actual HRA received from employer\n2. Rent paid minus 10% of Basic Salary + DA\n3. 50% of Basic Salary (if living in Metro: Delhi, Mumbai, Kolkata, Chennai) or 40% (Non-Metro)\n\n*Note: HRA exemption is claimed under Old Tax Regime.*`,
        actionCard: { title: 'Tax Regime Calculator', actionText: 'Calculate HRA Savings', path: '/calculator', color: 'blue' as const }
      };
    }

    if (p.includes('ais') || p.includes('26as') || p.includes('mismatch') || p.includes('interest')) {
      return {
        text: `AIS (Annual Information Statement) contains all financial transactions reported to the Income Tax Dept.\n\nIf you find a mismatch:\n1. Check your Bank Savings & Fixed Deposit interest entries in your passbook.\n2. Compare reported TDS against Form 26AS Part A.\n3. Mark the record as reconciled in TaxSaathi or submit feedback on the official e-filing portal.`,
        actionCard: { title: 'AIS & Form 26AS Hub', actionText: 'Reconcile AIS Records', path: '/ais', color: 'rose' as const }
      };
    }

    if (p.includes('ca') || p.includes('compliance') || p.includes('company') || p.includes('gst') || p.includes('consult')) {
      return {
        text: `TaxSaathi features a dedicated **CA & Business Compliance Directory** where you can:\n• Browse statutory business compliance services (GST, MCA Private Limited, TAN, Import-Export Code).\n• Connect with ICAI-Verified Chartered Accountants for tax audits, notice responses, and corporate compliance.\n• Book a consultation session directly online.`,
        actionCard: { title: 'CA & Business Compliance Directory', actionText: 'Open CA Directory', path: '/services-directory', color: 'emerald' as const }
      };
    }

    if (p.includes('error') || p.includes('code 104') || p.includes('schema') || p.includes('notice')) {
      return {
        text: `Encountered an official portal error message or notice?\n\nOur interactive **AI Error Decoder** translates complex portal errors (TDS mismatch, schema validation, DSC errors, bank verification) into plain language with step-by-step resolution checklists.`,
        actionCard: { title: 'AI Error Decoder', actionText: 'Decode Portal Error', path: '/error-decoder', color: 'rose' as const }
      };
    }

    return {
      text: `I've analyzed your question regarding "${userPrompt}".\n\nTaxSaathi provides interactive tax preparation utilities across Form Selection, Regime Comparison, AIS Reconciliation, Document Checklists, and CA Business Compliance.\n\nChoose an action card below to navigate directly to the appropriate workspace tool.`,
      actionCard: { title: 'Tax Services Hub', actionText: 'Explore Workspace Hub', path: '/services', color: 'emerald' as const }
    };
  };

  const handleSendPrompt = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;
    const userText = textToSend.trim();
    setQuery('');

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user' as const,
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const history = messages.map((m) => ({ role: m.sender === 'user' ? ('user' as const) : ('assistant' as const), content: m.text }));
      const replyText = await askOpenAI(userText, history, language);
      const smartMeta = getSmartFallbackResponse(userText);

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: replyText,
          actionCard: smartMeta.actionCard,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch {
      // Smart Fallback Local Engine Response
      const fallbackData = getSmartFallbackResponse(userText);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'bot',
            text: fallbackData.text,
            actionCard: fallbackData.actionCard,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 400);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: 'Hello! I am your TaxSaathi AI Chatbot. Ask me anything about ITR forms, tax regimes, AIS reconciliation, 80C deductions, or CA consultation.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionCard: { title: 'Tax Services Directory', actionText: 'Explore CA & Compliance Hub', path: '/services-directory', color: 'emerald' }
      }
    ]);
    toast('Chat reset', 'info');
  };

  const exportTranscript = () => {
    const textData = messages.map(m => `[${m.timestamp}] ${m.sender.toUpperCase()}: ${m.text}`).join('\n\n');
    const blob = new Blob([textData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TaxSaathi_Chat_Transcript_${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    toast('Chat transcript exported', 'success');
  };

  return (
    <Page title="Ask TaxSaathi AI Chatbot" description="Interactive, plain-language tax assistant with smart tool recommendations." eyebrow="AI Chatbot">
      <Card className="flex flex-col h-[640px] p-0 overflow-hidden border-slate-200 shadow-soft bg-white">
        {/* Chatbot Header */}
        <div className="bg-slate-900 px-5 py-3.5 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/20 text-gold-400 border border-gold-500/30">
              <Bot size={18} />
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border border-slate-900" />
            </span>
            <div>
              <h3 className="text-xs font-bold text-white flex items-center gap-2">
                TaxSaathi AI Chatbot
                <Badge color="gold" className="text-[9px] py-0 px-1.5">AY 2026-27 Live</Badge>
              </h3>
              <p className="text-[10px] text-slate-400">Interactive Tax Assistance & Tool Navigator</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={exportTranscript} className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 hover:bg-slate-700 hover:text-white transition flex items-center gap-1">
              <FileCode size={13} /> Export
            </button>
            <button onClick={clearChat} className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[11px] font-semibold text-rose-300 hover:bg-rose-900/40 transition flex items-center gap-1">
              <Trash2 size={13} /> Clear
            </button>
          </div>
        </div>

        {/* Quick Suggested Prompt Bar */}
        <div className="bg-slate-50/80 px-4 py-2.5 border-b border-slate-100 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Sparkles size={11} className="text-gold-600" /> Quick Topics:
          </span>
          {quickPromptChips.map((chip) => (
            <button
              key={chip.label}
              onClick={() => handleSendPrompt(chip.prompt)}
              className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 transition"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/40">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div className="flex items-center gap-1.5 mb-1 px-1">
                <span className="text-[10px] font-bold text-slate-400">
                  {msg.sender === 'user' ? 'You' : 'TaxSaathi Bot'}
                </span>
                <span className="text-[10px] text-slate-400">· {msg.timestamp}</span>
              </div>

              <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-6 shadow-xs border ${
                msg.sender === 'user'
                  ? 'bg-slate-900 text-white border-slate-900 rounded-tr-none'
                  : 'bg-white text-slate-800 border-slate-200/90 rounded-tl-none'
              }`}>
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {msg.sender === 'bot' && (
                  <div className="mt-2 pt-2 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(msg.text);
                        toast('Response copied to clipboard', 'info');
                      }}
                      className="text-[10px] text-slate-400 hover:text-slate-700 flex items-center gap-1"
                    >
                      <Copy size={11} /> Copy text
                    </button>
                  </div>
                )}
              </div>

              {/* Interactive Tool Action Card */}
              {msg.actionCard && (
                <div className="mt-2.5 w-full max-w-[85%] rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs flex items-center justify-between gap-3 animate-in">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700">Recommended Tool</span>
                    <h4 className="text-xs font-bold text-slate-900">{msg.actionCard.title}</h4>
                  </div>
                  <Button
                    className="text-xs py-1.5 px-3 whitespace-nowrap"
                    onClick={() => {
                      navigate(msg.actionCard!.path);
                      toast(`Navigating to ${msg.actionCard!.title}`, 'info');
                    }}
                  >
                    {msg.actionCard.actionText} <ArrowRight size={12} className="ml-1" />
                  </Button>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-slate-400 text-xs pl-2 py-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-600 animate-pulse">
                <Bot size={13} />
              </span>
              <span className="italic">TaxSaathi Chatbot is searching tax knowledge base...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-200 bg-white flex gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendPrompt(query)}
            placeholder="Ask a tax question (e.g. Which ITR for salary? How to calculate HRA?)..."
            className="flex-1 text-xs"
          />
          <Button
            onClick={() => handleSendPrompt(query)}
            disabled={loading || !query.trim()}
            className="bg-slate-900 hover:bg-slate-800 text-gold-400 border border-gold-500/30"
          >
            Send <Send size={15} className="ml-1" />
          </Button>
        </div>
      </Card>
    </Page>
  );
}

export function Glossary() {
  const [search, setSearch] = useState('');
  const filtered = glossaryTerms.filter((t) => t.term.toLowerCase().includes(search.toLowerCase()) || t.explanation.toLowerCase().includes(search.toLowerCase()));
  return (
    <Page title="Tax Glossary" description="Plain language definitions for confusing tax terminology." eyebrow="Knowledge base">
      <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tax terms (e.g. AIS, TDS, Section 80C)…" className="mb-6" />
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((item) => (
          <Card key={item.term} className="p-5">
            <Badge color="blue">{item.category}</Badge>
            <h3 className="mt-3 font-display text-base font-bold text-slate-900">{item.term}</h3>
            <p className="text-xs font-semibold text-slate-400">{item.short}</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">{item.explanation}</p>
          </Card>
        ))}
      </div>
    </Page>
  );
}

export function ErrorDecoder() {
  const { language, toast } = useApp();
  const navigate = useNavigate();
  const [errorCode, setErrorCode] = useState('');
  const [activeChecklist, setActiveChecklist] = useState<Record<number, boolean>>({});

  interface DecodedResult {
    codeTitle: string;
    severity: 'High' | 'Medium' | 'Action Required';
    severityColor: 'rose' | 'amber' | 'blue';
    meaning: string;
    causes: string[];
    actions: string[];
    toolCta?: { title: string; path: string };
  }

  const [decoded, setDecoded] = useState<DecodedResult | null>(null);

  const errorPresets = [
    {
      label: 'TDS Mismatch Code 104',
      code: 'Code 104: TDS credit claimed in return does not match Form 26AS Part A',
      result: {
        codeTitle: 'TDS Mismatch (Error Code 104)',
        severity: 'High' as const,
        severityColor: 'rose' as const,
        meaning: 'The tax deduction amount claimed in your ITR return exceeds or differs from the actual TDS deposited under your PAN in Form 26AS / AIS records.',
        causes: [
          'Employer or deductor filed quarterly TDS return with a typo in your PAN',
          'TDS deducted in Q4 has not yet been deposited or updated on TRACES portal',
          'Bank deducted TDS under a different TAN branch'
        ],
        actions: [
          'Download Form 26AS Part A and cross-check TAN of deductor',
          'Open AIS Hub in TaxSaathi and review interest TDS records',
          'Request deductor to file a TDS correction statement (Form 26Q/24Q correction)',
          'Adjust TDS credit claimed in ITR to match Form 26AS amount'
        ],
        toolCta: { title: 'Reconcile TDS in AIS Hub', path: '/ais' }
      }
    },
    {
      label: 'JSON Schema Error',
      code: 'Schema Validation Error: Invalid XML/JSON value at line 142 field [TaxPayable]',
      result: {
        codeTitle: 'ITR JSON Schema Validation Failure',
        severity: 'Action Required' as const,
        severityColor: 'amber' as const,
        meaning: 'The generated ITR JSON file contains invalid formatting, missing mandatory fields, or mismatched totals that violate official ITD schema rules.',
        causes: [
          'Negative values entered in exemption input fields',
          'Special characters or quotes in taxpayer address lines',
          'Schedule DPM/CG totals do not balance'
        ],
        actions: [
          'Run your JSON file through TaxSaathi ITR Schema Validator',
          'Ensure no negative numbers are entered in salary breakdown fields',
          'Re-export JSON from official offline utility'
        ],
        toolCta: { title: 'Open Schema Validator', path: '/schema-validator' }
      }
    },
    {
      label: 'DSC Validation Failed',
      code: 'Digital Signature Certificate (DSC) validation failed or token expired',
      result: {
        codeTitle: 'DSC Validation / Token Error',
        severity: 'Medium' as const,
        severityColor: 'blue' as const,
        meaning: 'The e-filing portal could not authenticate your Digital Signature Certificate (Class 3 USB Token) during return submission or notice response.',
        causes: [
          'emBridge / emSigner PKI component driver is not running on your PC',
          'DSC certificate has expired or PAN in DSC does not match portal profile',
          'Browser extension blocking USB token communication'
        ],
        actions: [
          'Download and restart latest emBridge driver from e-filing portal',
          'Re-register DSC under Profile Settings on Income Tax Portal',
          'Verify DSC expiry date with your CA or USB token provider'
        ],
        toolCta: { title: 'Consult CA for DSC Registration', path: '/services-directory' }
      }
    },
    {
      label: 'Sec 143(1) Notice Demand',
      code: 'Intimation under Section 143(1) - Outstanding tax demand payable ₹4,200',
      result: {
        codeTitle: 'Section 143(1) Tax Demand Notice',
        severity: 'High' as const,
        severityColor: 'rose' as const,
        meaning: 'The Income Tax Centralized Processing Center (CPC) processed your return and computed a tax shortfall compared to your filed return.',
        causes: [
          'Disallowance of Chapter VI-A deduction due to missing Form 10E / 80G details',
          'Interest under Sec 234B/234C recalculated by portal',
          'Bank interest in AIS not reported in filed ITR'
        ],
        actions: [
          'Compare CPC computation column against Filed Return column in notice PDF',
          'If computation is incorrect, file a Rectification Request under Section 154',
          'If tax demand is genuine, pay via e-Pay Tax challan'
        ],
        toolCta: { title: 'File Sec 154 Rectification', path: '/rectification' }
      }
    }
  ];

  const handleSelectPreset = (preset: typeof errorPresets[0]) => {
    setErrorCode(preset.code);
    setDecoded(preset.result);
    setActiveChecklist({});
    toast(`Loaded preset: ${preset.label}`, 'info');
  };

  const decodeCustom = async () => {
    if (!errorCode.trim()) return;
    try {
      const res = await decodeErrorWithOpenAI(errorCode, language);
      setDecoded({
        codeTitle: `Decoded Portal Error Analysis`,
        severity: (res.severity as any) || 'High',
        severityColor: res.severity === 'High' ? 'rose' : 'amber',
        meaning: res.meaning || 'Discrepancy detected between portal records and return data.',
        causes: res.reasons || ['Portal schema validation mismatch', 'TDS credit mismatch in Form 26AS'],
        actions: res.actions || ['Verify Form 26AS Part A', 'Reconcile AIS records', 'File rectification if needed'],
        toolCta: { title: 'Open AIS Reconciliation', path: '/ais' }
      });
      setActiveChecklist({});
    } catch {
      // Fallback matching
      const p = errorCode.toLowerCase();
      let fallbackRes: DecodedResult = {
        codeTitle: `Portal Error Analysis: ${errorCode.slice(0, 30)}...`,
        severity: 'High',
        severityColor: 'rose',
        meaning: 'TDS or income disclosure mismatch detected between Form 26AS/AIS and your filed tax return.',
        causes: [
          'Deductor deposited tax under wrong quarter or TAN',
          'Interest income reported in AIS was omitted from ITR schedule OS',
          'Portal database processing delay'
        ],
        actions: [
          'Cross-check Form 26AS Part A tax credit ledger',
          'Reconcile reported bank interest in TaxSaathi AIS Hub',
          'If data is correct, file Section 154 rectification or contact your deductor'
        ],
        toolCta: { title: 'Open AIS Hub', path: '/ais' }
      };

      if (p.includes('schema') || p.includes('json') || p.includes('xml')) {
        fallbackRes = errorPresets[1].result;
      } else if (p.includes('dsc') || p.includes('signature') || p.includes('token')) {
        fallbackRes = errorPresets[2].result;
      } else if (p.includes('143') || p.includes('notice') || p.includes('demand')) {
        fallbackRes = errorPresets[3].result;
      }

      setDecoded(fallbackRes);
      setActiveChecklist({});
    }
  };

  const toggleChecklistStep = (index: number) => {
    setActiveChecklist(prev => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <Page title="Tax Error Decoder" description="Understand confusing official income tax portal error messages and follow guided fix steps." eyebrow="Troubleshooting Tool">
      <div className="space-y-6">
        {/* Presets Header */}
        <Card className="p-6 bg-white border-slate-200">
          <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle size={18} className="text-amber-500" />
            Quick Error Presets (Select to Diagnose)
          </h2>
          <p className="mt-1 text-xs text-slate-500">Click any common Income Tax portal error below for instant decoding & action steps.</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {errorPresets.map((preset) => (
              <button
                key={preset.label}
                onClick={() => handleSelectPreset(preset)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-gold-500 hover:bg-gold-50 hover:text-gold-900 transition text-left"
              >
                ⚡ {preset.label}
              </button>
            ))}
          </div>
        </Card>

        {/* Input & Decoder Card */}
        <Card className="p-6">
          <h2 className="font-display text-base font-bold text-slate-900">Paste Custom Error Message or Code</h2>
          <p className="mt-1 text-xs text-slate-500">Paste error text from the portal, PDF notice, or upload your error log.</p>

          <div className="mt-4 space-y-3">
            <textarea
              value={errorCode}
              onChange={(e) => setErrorCode(e.target.value)}
              placeholder="e.g. Code 104: TDS credit claimed does not match Form 26AS&#10;or paste any portal message here..."
              rows={3}
              className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-xs text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400 resize-none font-mono"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400">Supported formats: Plain Text, Error Codes, JSON Validation Messages</span>
              <Button onClick={decodeCustom} disabled={!errorCode.trim()} className="bg-slate-900 text-gold-400 hover:bg-slate-800 border border-gold-500/30">
                Decode Error Diagnostic <Search size={14} className="ml-1" />
              </Button>
            </div>
          </div>

          {/* Decoded Diagnostic Result */}
          {decoded && (
            <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-5 animate-in">
              <div className="flex items-start justify-between border-b border-slate-200/80 pb-4">
                <div>
                  <Badge color={decoded.severityColor}>{decoded.severity}</Badge>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900">{decoded.codeTitle}</h3>
                </div>
                {decoded.toolCta && (
                  <Button onClick={() => navigate(decoded.toolCta!.path)} className="text-xs">
                    {decoded.toolCta.title} <ArrowRight size={13} className="ml-1" />
                  </Button>
                )}
              </div>

              <div>
                <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">Likely Meaning:</p>
                <p className="mt-1 text-xs text-slate-700 leading-6 bg-white p-3.5 rounded-xl border border-slate-200">{decoded.meaning}</p>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">Possible Root Causes:</p>
                <ul className="mt-1.5 space-y-1.5 text-xs text-slate-600">
                  {decoded.causes.map((cause, i) => (
                    <li key={i} className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-100">
                      <span className="font-bold text-amber-600">•</span>
                      <span>{cause}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">Interactive Resolution Checklist:</p>
                  <span className="text-[11px] font-semibold text-emerald-700">
                    {Object.values(activeChecklist).filter(Boolean).length} / {decoded.actions.length} Completed
                  </span>
                </div>
                <div className="space-y-2">
                  {decoded.actions.map((action, i) => {
                    const isDone = !!activeChecklist[i];
                    return (
                      <button
                        key={i}
                        onClick={() => toggleChecklistStep(i)}
                        className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left text-xs transition ${
                          isDone
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0 text-emerald-600">
                          {isDone ? <CheckSquare size={16} /> : <Square size={16} className="text-slate-400" />}
                        </span>
                        <span className={isDone ? 'line-through opacity-80' : ''}>{action}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </Page>
  );
}

export function RefundTracker() {
  return (
    <Page title="Refund Tracker" description="Follow your refund from processing to credit." eyebrow="Status">
      <Card className="p-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
          <RefreshCw size={26} />
        </div>
        <h2 className="mt-4 font-display text-xl font-bold">Estimated Refund Status</h2>
        <p className="mt-1 text-xs text-slate-500">AY 2026–27 Refund Estimate: ₹8,500</p>
        <div className="mt-6 max-w-md mx-auto space-y-3 text-left text-xs">
          {['Return Filed', 'Processing Complete', 'Refund Approved', 'Credited to Bank Account'].map((step, i) => (
            <div key={step} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${i <= 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'}`}>{i + 1}</span>
              <span className={i <= 1 ? 'font-bold text-slate-800' : 'text-slate-400'}>{step}</span>
            </div>
          ))}
        </div>
      </Card>
    </Page>
  );
}

export function TaxCalendar() {
  return (
    <Page title="Tax Calendar" description="Keep track of important tax deadlines and dates." eyebrow="Deadlines">
      <div className="grid gap-4 sm:grid-cols-2">
        {deadlines.map((d) => (
          <Card key={d.title} className="p-5">
            <div className="flex justify-between items-start">
              <Badge color="blue">{d.type}</Badge>
              <span className="font-display text-lg font-bold text-emerald-600">{d.date}</span>
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-slate-900">{d.title}</h3>
            <p className="mt-1 text-xs text-slate-500">{d.detail}</p>
          </Card>
        ))}
      </div>
    </Page>
  );
}

export function Deductions() {
  const { currentDataset } = useApp();
  return (
    <Page title="Proactive Deduction Discovery" description="Discover deduction areas you may be eligible to review." eyebrow="Tax optimization">
      <div className="space-y-4">
        {currentDataset.deductionOpportunities.map((opp) => (
          <Card key={opp.id} className="p-6">
            <div className="flex justify-between items-start">
              <Badge color="emerald">{opp.section}</Badge>
              <span className="text-xs font-bold text-emerald-700">{opp.potentialBenefit}</span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{opp.title}</h3>
            <p className="mt-1 text-xs text-slate-600">Circumstance: {opp.circumstance}</p>
            <p className="mt-2 text-[11px] leading-4 text-slate-400 italic">Caveat: {opp.caveat}</p>
            <div className="mt-4 flex justify-end">
              <Button variant="secondary" className="text-xs">{opp.reviewAction}</Button>
            </div>
          </Card>
        ))}
      </div>
    </Page>
  );
}

export function AdvanceTax() {
  return (
    <Page title="Advance Tax Planner" description="Estimate and schedule quarterly advance tax payments." eyebrow="Planning">
      <Card className="p-6 text-center">
        <Badge color="amber">Advance Tax</Badge>
        <h2 className="mt-3 font-display text-xl font-bold">Estimated Advance Tax Liability</h2>
        <p className="mt-1 text-xs text-slate-500">Calculated based on estimated non-TDS income sources</p>
      </Card>
    </Page>
  );
}

export function TDSMismatch() {
  const { activeMismatch } = useApp();
  return (
    <Page title="TDS & AIS Mismatch Center" description="Identify and reconcile tax credit discrepancies." eyebrow="Reconciliation">
      <Card className="p-6">
        <h2 className="font-display text-lg font-bold">TDS Credit Summary</h2>
        <p className="mt-1 text-xs text-slate-500">Form 26AS records: ₹79,800 credited across employers and institutions.</p>
      </Card>
    </Page>
  );
}

export function Comparison() {
  const { yoy } = useApp();
  const metrics = [
    ['Gross income', `₹${(yoy.previousIncome / 100000).toFixed(1)}L`, `₹${(yoy.currentIncome / 100000).toFixed(1)}L`, yoy.incomeChangePct],
    ['Deductions', `₹${(yoy.previousDeductions / 100000).toFixed(1)}L`, `₹${(yoy.currentDeductions / 100000).toFixed(1)}L`, Math.round(((yoy.currentDeductions - yoy.previousDeductions) / yoy.previousDeductions) * 100)],
    ['TDS Credited', `₹${(yoy.previousTDS / 1000).toFixed(1)}K`, `₹${(yoy.currentTDS / 1000).toFixed(1)}K`, Math.round(((yoy.currentTDS - yoy.previousTDS) / yoy.previousTDS) * 100)],
    ['Estimated tax', `₹${(yoy.previousTax / 100000).toFixed(2)}L`, `₹${(yoy.currentTax / 100000).toFixed(2)}L`, yoy.taxChangePct]
  ];

  return (
    <Page title="Year comparison" description="See how your tax picture has shifted year over year." eyebrow="Insights">
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="border-slate-900 bg-slate-900 p-6 text-white">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{yoy.previousYear}</p>
          <p className="mt-3 font-display text-2xl font-bold">Your previous year</p>
          <p className="mt-1 text-sm text-slate-400">Reference point for year-over-year comparison.</p>
        </Card>
        <Card className="border-emerald-600 bg-emerald-600 p-6 text-white">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-100">{yoy.currentYear}</p>
          <p className="mt-3 font-display text-2xl font-bold">Your current year</p>
          <p className="mt-1 text-sm text-emerald-100">Based on your active demo profile.</p>
        </Card>
      </div>

      <Card className="mt-5 overflow-hidden">
        <div className="grid grid-cols-3 gap-4 bg-slate-50 px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
          <span>Metric</span><span>{yoy.previousYear}</span><span>{yoy.currentYear}</span>
        </div>
        {metrics.map(([metric, old, current, change]) => (
          <div key={String(metric)} className="grid grid-cols-3 gap-4 border-t border-slate-100 px-5 py-5 text-sm">
            <span className="font-semibold text-slate-800">{metric}</span>
            <span className="text-slate-500">{old}</span>
            <span className="flex items-center gap-2 font-semibold text-slate-700">
              {current}
              <span className={`text-[11px] ${Number(change) > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {Number(change) > 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}{Math.abs(Number(change))}%
              </span>
            </span>
          </div>
        ))}
      </Card>
    </Page>
  );
}

export function Settings() {
  const { language, setLanguage, theme, setTheme, lowDataMode, setLowDataMode, toast } = useApp();
  const [activeTab, setActiveTab] = useState<'profile' | 'bank' | 'dsc' | 'heir' | 'audit' | 'config'>('profile');

  return (
    <Page title="Settings" description="Manage your preferences and app settings.">
      <Card className="p-6">
        <h2 className="font-display text-lg font-bold">App Preferences</h2>
        <div className="mt-5 space-y-5">
          <div>
            <p className="text-sm font-bold text-slate-800">App Theme</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {([
                { value: 'light', label: '☀️ Light' },
                { value: 'dark', label: '🌙 Dark' },
                { value: 'system', label: '💻 System' },
              ] as { value: import('@/types').Theme; label: string }[]).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { setTheme(opt.value); toast(`Theme set to ${opt.value}`, 'info'); }}
                  className={`rounded-xl border-2 p-3 text-center transition ${theme === opt.value ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-700' : 'border-slate-200'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Page>
  );
}

export function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5 text-center">
      <div>
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><ShieldCheck size={28} /></span>
        <h1 className="mt-6 font-display text-4xl font-bold">Page not found</h1>
        <p className="mt-3 text-sm text-slate-500">The page you’re looking for doesn’t exist.</p>
        <Link to="/dashboard" className="mt-6 inline-flex rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white">Back to dashboard <ArrowRight className="ml-2" size={16} /></Link>
      </div>
    </div>
  );
}

export { VerifyPanPage } from './pages/VerifyPanPage';
export { LinkAadhaarPage } from './pages/LinkAadhaarPage';
export { InstantEPanPage } from './pages/InstantEPanPage';
export { KnowTanPage } from './pages/KnowTanPage';
export { EPayTaxPage } from './pages/EPayTaxPage';
export { SchemaValidatorPage } from './pages/SchemaValidatorPage';
export { RectificationPage } from './pages/RectificationPage';
export { EProceedingsPage } from './pages/EProceedingsPage';
export { ServicesPage } from './pages/ServicesPage';
