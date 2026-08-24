import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle, ArrowLeft, ArrowRight, Bot, Check, CheckCircle2,
  FileText, Layers, Search, Sparkles, TrendingUp, Wifi, X, Zap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import type { FeatureCategory } from '@/data/features';

/* ─── Transparent Category Badges ─────────────────────────────── */
function FeatureBadge({ category }: { category: FeatureCategory }) {
  const styles = {
    'TaxSathi Enhancement': 'bg-emerald-100/90 text-emerald-800 border-emerald-200',
    'TaxSathi Experience': 'bg-blue-100/90 text-blue-800 border-blue-200',
    'Official Tax Service': 'bg-amber-100/90 text-amber-800 border-amber-200',
  }[category];

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${styles}`}>
      {category}
    </span>
  );
}

/* ─── 8 Slide Definitions ─────────────────────────────────────── */
const slides = [
  {
    id: 'tax-readiness-journey',
    category: 'TaxSathi Enhancement' as const,
    tag: 'Guided Tax Readiness',
    icon: Zap,
    iconColor: 'bg-emerald-100 text-emerald-600',
    title: 'Your Complete Tax Journey',
    body: 'TaxSathi brings important preparation steps together into one guided journey.',
    extra: (
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-600">
        {['Profile', 'ITR', 'Tax', 'Documents', 'Review'].map((s, i, arr) => (
          <span key={s} className="flex items-center gap-2">
            <span className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-emerald-700">{s}</span>
            {i < arr.length - 1 && <ArrowRight size={13} className="text-slate-400 shrink-0" />}
          </span>
        ))}
      </div>
    ),
    footer: 'Instead of navigating through separate tax services, TaxSathi helps you move step by step toward being tax-ready.',
  },
  {
    id: 'tax-error-decoder',
    category: 'TaxSathi Enhancement' as const,
    tag: 'Tax Error Decoder',
    icon: AlertTriangle,
    iconColor: 'bg-rose-100 text-rose-600',
    title: "Don't Let Tax Errors Confuse You",
    body: 'When an Income Tax portal message is difficult to understand, TaxSathi can explain the likely meaning and suggest what to check next.',
    extra: (
      <div className="mt-5 space-y-3 text-xs">
        <div className="rounded-xl border border-rose-100 bg-rose-50 p-3">
          <p className="font-bold text-rose-800">Error message:</p>
          <p className="mt-1 font-mono text-rose-700">"TDS amount does not match."</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Possible reason', val: 'Employer may have deposited TDS under a different PAN or quarter.' },
            { label: 'What to check next', val: 'Verify Form 26AS and cross-check with Form 16 Part A.' },
          ].map(({ label, val }) => (
            <div key={label} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
              <p className="font-bold text-slate-700">{label}</p>
              <p className="mt-1 leading-5 text-slate-500">{val}</p>
            </div>
          ))}
        </div>
      </div>
    ),
    footer: 'TaxSathi adds plain-language interpretation and guided resolution — not a replacement for official portal error handling.',
  },
  {
    id: 'deduction-discovery',
    category: 'TaxSathi Enhancement' as const,
    tag: 'Proactive Deduction Discovery',
    icon: Search,
    iconColor: 'bg-blue-100 text-blue-600',
    title: 'Find Deductions You May Be Missing',
    body: "You shouldn't need to know every tax section before you begin. TaxSathi asks simple questions and highlights deductions you may need to review.",
    extra: (
      <div className="mt-5 grid grid-cols-2 gap-2 text-xs">
        {[
          'Do you have health insurance?',
          'Any eligible investments (PPF, ELSS)?',
          'NPS contributions this year?',
          'Home loan interest payments?',
          'Eligible charitable donations?',
          'Education loan interest?',
        ].map((q) => (
          <div key={q} className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-2.5">
            <Check size={13} className="mt-0.5 shrink-0 text-blue-500" />
            <span className="leading-4 text-blue-800">{q}</span>
          </div>
        ))}
      </div>
    ),
    footer: 'Uses "may be eligible" language. Never guarantees a deduction without validating applicable rules, limits, and documents.',
  },
  {
    id: 'tax-trend-analysis',
    category: 'TaxSathi Experience' as const,
    tag: 'Personal Tax Trend Analysis',
    icon: TrendingUp,
    iconColor: 'bg-amber-100 text-amber-600',
    title: 'Understand How Your Taxes Are Changing',
    body: 'TaxSathi can turn your available tax information into simple year-over-year insights.',
    extra: (
      <div className="mt-5">
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-500 mb-3">
          <span className="font-semibold">AY 2025–26 → AY 2026–27</span>
          <span className="italic text-slate-400">Illustrative demo data</span>
        </div>
        <div className="overflow-hidden rounded-xl border border-slate-100">
          {[
            { metric: 'Income', change: '↑ 13.9%', color: 'text-amber-600' },
            { metric: 'Deductions', change: '↑ 8.3%', color: 'text-emerald-600' },
            { metric: 'Estimated tax', change: '↓ 14.8%', color: 'text-emerald-600' },
          ].map(({ metric, change, color }, i) => (
            <div key={metric} className={`flex justify-between px-4 py-2.5 text-xs ${i > 0 ? 'border-t border-slate-100' : ''}`}>
              <span className="text-slate-600">{metric}</span>
              <span className={`font-bold ${color}`}>{change}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    footer: 'See what is changing in your tax situation instead of looking at isolated numbers. Figures above are illustrative.',
  },
  {
    id: 'tax-assistant',
    category: 'TaxSathi Experience' as const,
    tag: 'Personalized Tax Guidance',
    icon: Bot,
    iconColor: 'bg-emerald-100 text-emerald-600',
    title: 'Ask Tax Questions in Simple Language',
    body: 'Ask TaxSathi questions in plain language instead of searching through complicated tax terminology.',
    extra: (
      <div className="mt-5 space-y-2">
        {[
          'Which ITR should I file?',
          'What is Form 26AS?',
          'Should I compare old and new tax regimes?',
          'Why is my TDS different?',
          'What does Section 80C mean?',
        ].map((q) => (
          <div key={q} className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs">
            <Sparkles size={13} className="shrink-0 text-emerald-500" />
            <span className="text-slate-700">{q}</span>
          </div>
        ))}
      </div>
    ),
    footer: 'TaxSathi provides informational guidance only. Verify important decisions against current rules and official sources.',
  },
  {
    id: 'document-readiness',
    category: 'TaxSathi Enhancement' as const,
    tag: 'Pre-Filing Document Readiness',
    icon: FileText,
    iconColor: 'bg-teal-100 text-teal-600',
    title: 'Know What You Need Before Filing',
    body: 'TaxSathi helps you identify documents and preparation tasks before you start filing.',
    extra: (
      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between rounded-xl border border-teal-100 bg-teal-50 px-4 py-2.5">
          <span className="text-xs font-bold text-teal-800">Document readiness</span>
          <span className="font-display text-sm font-bold text-teal-700">5 / 7 <span className="text-xs font-normal text-teal-500">completed</span></span>
        </div>
        <div className="space-y-1.5">
          {[
            { name: 'Form 16', done: true },
            { name: 'Form 26AS statement', done: true },
            { name: 'Investment proofs (80C)', done: true },
            { name: 'Bank interest statement', done: true },
            { name: 'AIS interest review', done: false },
            { name: 'Home loan certificate', done: false },
          ].map(({ name, done }) => (
            <div key={name} className="flex items-center gap-2.5 text-xs">
              <CheckCircle2 size={14} className={done ? 'text-teal-500' : 'text-slate-300'} />
              <span className={done ? 'text-slate-700' : 'text-slate-400'}>{name}{!done && ' · Pending'}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    footer: 'Prepare first. File with confidence.',
  },
  {
    id: 'low-data-experience',
    category: 'TaxSathi Enhancement' as const,
    tag: 'Low-Data Experience',
    icon: Wifi,
    iconColor: 'bg-slate-100 text-slate-600',
    title: 'Built for Real-World Connectivity',
    body: 'TaxSathi is designed so supported core tools remain useful when the connection is weak or temporarily unavailable.',
    extra: (
      <div className="mt-5 space-y-2">
        {[
          { label: 'Online', detail: 'Full experience', color: 'bg-emerald-50 border-emerald-100', dot: 'bg-emerald-500', text: 'text-emerald-700' },
          { label: 'Weak connection', detail: 'Low Data Mode', color: 'bg-amber-50 border-amber-100', dot: 'bg-amber-500', text: 'text-amber-700' },
          { label: 'Offline', detail: 'Supported cached tools only', color: 'bg-slate-50 border-slate-100', dot: 'bg-slate-400', text: 'text-slate-600' },
        ].map(({ label, detail, color, dot, text }) => (
          <div key={label} className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-xs ${color}`}>
            <span className="flex items-center gap-2 font-semibold text-slate-700">
              <span className={`h-2 w-2 rounded-full ${dot}`} />{label}
            </span>
            <span className={`font-bold ${text}`}>{detail}</span>
          </div>
        ))}
      </div>
    ),
    footer: 'Does not claim complete offline tax filing, offline submission, or offline access to live government records.',
  },
  {
    id: 'unified-workspace',
    category: 'TaxSathi Enhancement' as const,
    tag: 'Unified Tax Workspace',
    icon: Layers,
    iconColor: 'bg-indigo-100 text-indigo-600',
    title: 'Everything in One Tax Workspace',
    body: 'TaxSathi brings preparation tools, guidance, and insights together so you do not have to jump between multiple places.',
    extra: (
      <div className="mt-5 grid grid-cols-2 gap-2 text-[11px] font-semibold">
        {['Tax Journey', 'Deduction Finder', 'Error Decoder', 'Tax Insights', 'Tax Assistant', 'Document Readiness', 'Tax Calendar', 'AIS / 26AS Review'].map((item) => (
          <div key={item} className="flex items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-2 text-slate-600">
            <Check size={11} className="text-emerald-500 shrink-0" />
            {item}
          </div>
        ))}
      </div>
    ),
    footer: 'The official portal provides the tax services. TaxSathi helps you understand, prepare and navigate your tax journey.',
    isFinal: true,
  },
] as const;

export function OnboardingCarousel() {
  const { completeOnboarding, skipOnboarding, markFeatureSeen } = useApp();
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [exiting, setExiting] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const total = slides.length;
  const slide = slides[current];

  useEffect(() => {
    modalRef.current?.focus();
  }, [current]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft' && current > 0) goPrev();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  });

  function goTo(idx: number) {
    setExiting(true);
    setTimeout(() => { setCurrent(idx); setExiting(false); }, 200);
  }
  function goNext() { if (current < total - 1) goTo(current + 1); else handleComplete(); }
  function goPrev() { if (current > 0) goTo(current - 1); }

  function handleComplete() {
    slides.forEach((s) => markFeatureSeen(s.id));
    completeOnboarding();
    navigate('/dashboard');
  }
  function handleSkip() {
    skipOnboarding();
    navigate('/dashboard');
  }

  const Icon = slide.icon;
  const isFinal = 'isFinal' in slide && slide.isFinal;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="TaxSathi feature tour"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-8 backdrop-blur-md"
      onClick={(e) => { if (e.target === e.currentTarget) handleSkip(); }}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-gold-400/30 bg-[#FAF8F5] bg-jali-pattern shadow-2xl focus:outline-none"
        style={{ maxHeight: '92vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          aria-label="Skip onboarding"
          onClick={handleSkip}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-200/60 hover:text-slate-700 transition"
        >
          <X size={18} />
        </button>

        <div className="h-1.5 w-full bg-slate-200/60">
          <div
            className="h-1.5 bg-gold-500 transition-all duration-300"
            style={{ width: `${((current + 1) / total) * 100}%` }}
          />
        </div>

        <div className="overflow-y-auto flex-1 px-6 pb-6 pt-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold-700 font-serif">
            Step {current + 1} of {total}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <FeatureBadge category={slide.category} />
            <span className="text-[11px] font-semibold text-slate-500">· {slide.tag}</span>
          </div>

          <div className={`mt-5 transition-all duration-200 ${exiting ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
            <div className="icon-box-classic flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-400/50 bg-white text-gold-700 shadow-sm">
              <Icon size={26} />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold leading-tight text-navy-900">
              {slide.title}
            </h2>
            <p className="mt-2 text-xs leading-6 text-slate-600">{slide.body}</p>

            {slide.extra}

            <p className="mt-5 text-xs leading-5 text-slate-400 italic">{slide.footer}</p>

            {isFinal && (
              <div className="mt-5 rounded-xl border border-gold-200 bg-gold-50/60 p-4 text-[11px] leading-5 text-navy-900">
                <strong className="text-gold-900">Note:</strong> TaxSathi is an independent tax-assistance platform. It does not replace the official Income Tax e-Filing portal. Tax calculations and guidance should be verified against applicable rules and official sources before filing.
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200/80 bg-white px-6 py-4">
          <div className="flex items-center gap-1.5" aria-label={`Slide ${current + 1} of ${total}`}>
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${i === current ? 'w-5 bg-gold-500' : 'w-1.5 bg-slate-300 hover:bg-slate-400'}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {current > 0 ? (
              <button
                onClick={goPrev}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
              >
                <ArrowLeft size={16} />
              </button>
            ) : (
              <button
                onClick={handleSkip}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
              >
                Skip for now
              </button>
            )}

            {isFinal ? (
              <button
                onClick={handleComplete}
                className="flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-800 transition border border-emerald-800/40"
              >
                Start My Tax Journey <ArrowRight size={15} />
              </button>
            ) : (
              <button
                onClick={goNext}
                aria-label="Next slide"
                className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-gold-400 border border-gold-500/50 hover:bg-slate-800 transition"
              >
                Next <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OnboardingWelcome() {
  const { skipOnboarding, currentDataset, taxReadiness, activeMismatch } = useApp();
  const navigate = useNavigate();
  const [showTour, setShowTour] = useState(false);

  if (showTour) return <OnboardingCarousel />;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur-md">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-gold-400/40 bg-[#FAF8F5] bg-jali-pattern shadow-2xl text-center p-8">
        <div className="mx-auto icon-box-classic flex h-16 w-16 items-center justify-center rounded-2xl border border-gold-400/60 bg-white text-gold-700 shadow-sm">
          <Sparkles size={28} />
        </div>
        <h1 className="mt-6 font-serif text-2xl font-bold text-navy-900">Welcome to TaxSathi</h1>
        <p className="mt-2 text-xs leading-6 text-slate-600">
          Your tax journey doesn't have to be complicated.<br />
          TaxSathi helps you understand, prepare, and review your taxes through one simple guided experience.
        </p>

        {/* Personalized snapshot */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 text-left space-y-2 text-xs shadow-xs">
          <p className="font-serif font-bold text-navy-900">Your Tax Readiness Snapshot ({currentDataset.profile.name}):</p>
          <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-slate-600">
            <span>Tax Readiness Score:</span>
            <strong className="text-emerald-700 font-serif font-bold text-sm">{taxReadiness.score}%</strong>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>Reported AIS mismatches:</span>
            <strong className={activeMismatch ? 'text-amber-700' : 'text-emerald-700'}>{activeMismatch ? '1 potential mismatch' : '0'}</strong>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>Document readiness:</span>
            <strong className="text-slate-800">{taxReadiness.readyCount} / {taxReadiness.totalCount} ready</strong>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <button
            onClick={() => setShowTour(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-gold-400 border border-gold-500/60 hover:bg-slate-800 transition shadow-sm"
          >
            <Sparkles size={16} /> Show Me What TaxSathi Adds
          </button>
          <button
            onClick={() => { skipOnboarding(); navigate('/dashboard'); }}
            className="w-full rounded-xl border border-slate-200/90 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
          >
            Skip for Now
          </button>
        </div>

        <p className="mt-6 text-[11px] leading-5 text-slate-400">
          TaxSathi is an independent tax-assistance platform and does not replace the official Income Tax e-Filing portal.
        </p>
      </div>
    </div>
  );
}
