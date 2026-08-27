import { useState, type ReactNode } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FloatingAssistant } from '@/components/FloatingAssistant';
import { AlertTriangle, ArrowRight, BarChart3, BookOpen, Building2, Calculator, CalendarDays, ChevronDown, FileText, Gauge, Home, LayoutGrid, LogOut, Menu, MessageCircle, PanelLeftClose, PanelLeftOpen, RefreshCw, Search, Settings, ShieldCheck, Sparkles, X } from 'lucide-react';
import { Logo as MainLogo } from '@/components/Logo';
import { cn } from '@/utils';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { useTranslation, translations } from '@/translations';

const primaryLinks = [
  { to: '/dashboard', label: 'Overview', icon: Home },
  { to: '/services', label: 'Services Hub', icon: LayoutGrid },
  { to: '/services-directory', label: 'CA & Business Compliance Directory', icon: Building2 },
  { to: '/workflow', label: 'My Tax Journey', icon: Gauge },
  { to: '/calculator', label: 'Tax Calculator', icon: Calculator },
  { to: '/documents', label: 'Documents', icon: FileText }
];

const toolLinks = [
  { to: '/what-taxsaathi-adds', label: 'What TaxSaathi Adds', icon: Sparkles },
  { to: '/deductions', label: 'Deduction Finder', icon: Search },
  { to: '/itr-finder', label: 'Find My ITR', icon: Search },
  { to: '/ais', label: 'AIS & Form 26AS', icon: BarChart3 },
  { to: '/error-decoder', label: 'Error Decoder', icon: AlertTriangle },
  { to: '/refund-tracker', label: 'Refund Tracker', icon: RefreshCw },
  { to: '/assistant', label: 'Ask TaxSaathi', icon: MessageCircle },
  { to: '/glossary', label: 'Tax Glossary', icon: BookOpen }
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group shrink-0">
      <MainLogo light={light} />
    </Link>
  );
}

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="absolute inset-x-0 top-0 z-30 border-b border-gold-500/20 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Logo light />
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#features" onClick={(e) => { e.preventDefault(); scrollTo('features'); }} className="text-xs font-semibold uppercase tracking-wider text-slate-300 transition hover:text-gold-400">{t('overview')}</a>
          <a href="#how" onClick={(e) => { e.preventDefault(); scrollTo('how'); }} className="text-xs font-semibold uppercase tracking-wider text-slate-300 transition hover:text-gold-400">{t('howItWorksTitle')}</a>
          <a href="#tools" onClick={(e) => { e.preventDefault(); scrollTo('tools'); }} className="text-xs font-semibold uppercase tracking-wider text-slate-300 transition hover:text-gold-400">{t('exploreTools')}</a>
          <a href="#resources" onClick={(e) => { e.preventDefault(); scrollTo('resources'); }} className="text-xs font-semibold uppercase tracking-wider text-slate-300 transition hover:text-gold-400">{t('more')}</a>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="rounded-xl border border-slate-700/80 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-gold-500/50 hover:text-white transition">Sign in</Link>
          <Link to="/register" className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-emerald-600 transition border border-emerald-600/40">Get started <ArrowRight className="ml-1 inline" size={14} /></Link>
        </div>
        <button className="rounded-lg p-2 text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Open menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="mx-4 rounded-2xl border border-gold-500/30 bg-slate-900 p-4 shadow-2xl md:hidden">
          <div className="flex flex-col gap-1">
            <a href="#features" onClick={(e) => { e.preventDefault(); scrollTo('features'); }} className="rounded-lg px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300">{t('overview')}</a>
            <a href="#how" onClick={(e) => { e.preventDefault(); scrollTo('how'); }} className="rounded-lg px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300">{t('howItWorksTitle')}</a>
            <a href="#tools" onClick={(e) => { e.preventDefault(); scrollTo('tools'); }} className="rounded-lg px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300">{t('exploreTools')}</a>
            <a href="#resources" onClick={(e) => { e.preventDefault(); scrollTo('resources'); }} className="rounded-lg px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300">{t('more')}</a>
            <Link to="/login" className="rounded-lg px-3 py-3 text-xs font-semibold text-slate-300">Sign in</Link>
            <Link to="/register" className="mt-2 rounded-xl bg-emerald-700 px-3 py-3 text-center text-xs font-bold text-white">Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function AppHeader({ onMenu }: { onMenu: () => void }) {
  const { signOut } = useAuth();
  const { language, setLanguage, currentDataset, toast } = useApp();
  const { t } = useTranslation();
  const [langOpen, setLangOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);

  const initials = currentDataset.profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="flex h-[60px] items-center justify-between px-4 md:px-7">
        <div className="flex items-center gap-3">
          <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" onClick={onMenu} aria-label="Open navigation"><Menu size={21} /></button>
          <Logo />
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="relative">
            <button onClick={() => setLangOpen(!langOpen)} className="hidden items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/60 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-white sm:flex">
              <span className="text-sm font-bold text-gold-700">Aa</span>
              {language}
              <ChevronDown size={13} className="text-slate-400" />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-11 z-30 w-36 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lift">
                {['English', 'हिन्दी', 'తెలుగు', 'தமிழ்', 'ಕನ್ನಡ', 'বাংলা'].map((lang) => (
                  <button key={lang} onClick={() => { setLanguage(lang as typeof language); setLangOpen(false); }} className="block w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800">
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="hidden h-7 w-px bg-slate-200 sm:block" />
          <div className="relative">
            <button className="flex items-center gap-2.5 rounded-xl border border-transparent p-1.5 pr-2 hover:border-slate-200 hover:bg-slate-50 transition" onClick={() => setAcctOpen(!acctOpen)} aria-label="Account menu">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-400/60 bg-slate-900 font-serif text-xs font-bold text-gold-400 shadow-xs">
                {initials}
              </span>
              <span className="hidden text-left md:block">
                <span className="block text-xs font-bold text-slate-900">{currentDataset.profile.name}</span>
                <span className="block text-[10px] font-medium text-gold-700">Demo Profile · {currentDataset.profile.employmentType}</span>
              </span>
              <ChevronDown size={14} className={`hidden text-slate-400 transition md:block ${acctOpen ? 'rotate-180' : ''}`} />
            </button>
            {acctOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setAcctOpen(false)} />
                <div className="absolute right-0 top-12 z-40 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift animate-rise">
                  <div className="border-b border-slate-100 bg-slate-50/80 p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/60 bg-slate-900 font-serif text-sm font-bold text-gold-400">
                        {initials}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{currentDataset.profile.name}</p>
                        <p className="text-[11px] text-slate-500">{currentDataset.profile.pan} · {currentDataset.profile.city}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-1.5">
                    <Link to="/settings" onClick={() => setAcctOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900">
                      <Settings size={15} /> {t('accountSettings')}
                    </Link>
                    <button onClick={() => { setAcctOpen(false); signOut(); toast('You have been signed out', 'info'); }} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-50">
                      <LogOut size={15} /> {t('signOut')}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const loc = useLocation();
  const { t } = useTranslation();
  const [collapsed, setCollapsed] = useState(false);

  const labelKeys: Record<string, keyof typeof translations.English> = {
    'Overview': 'overview',
    'Services Hub': 'services',
    'CA & Business Compliance Directory': 'caComplianceDirectory',
    'My Tax Journey': 'taxJourney',
    'Tax Calculator': 'taxCalculator',
    'Documents': 'documents',
    'Find My ITR': 'findMyItr',
    'AIS & Form 26AS': 'aisForm26as',
    'Error Decoder': 'errorDecoder',
    'Refund Tracker': 'refundTracker',
    'Ask TaxSaathi': 'askTaxSaathi',
    'Tax Glossary': 'taxGlossary',
    'What TaxSaathi Adds': 'dashboard.discoverAddsTitle',
    'Deduction Finder': 'navigation.deductions',
    'Tax calendar': 'taxCalendar',
    'Settings': 'settings'
  };

  const renderLink = (item: typeof primaryLinks[number]) => {
    const labelKey = labelKeys[item.label];
    const label = labelKey ? t(labelKey) : item.label;
    const active = loc.pathname === item.to || (item.to === '/workflow' && loc.pathname.startsWith('/workflow'));

    return (
      <NavLink
        key={item.to}
        to={item.to}
        onClick={onClose}
        className={cn(
          'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-150',
          active
            ? 'bg-slate-900 text-gold-400 shadow-sm border-l-2 border-gold-500 font-bold'
            : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900',
          collapsed && 'justify-center px-2'
        )}
        title={collapsed ? label : undefined}
      >
        <item.icon size={17} className={active ? 'text-gold-400' : 'text-slate-500 group-hover:text-slate-800'} />
        <span className={cn(collapsed && 'hidden')}>{label}</span>
      </NavLink>
    );
  };

  return (
    <>
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-[252px] -translate-x-full flex-col border-r border-slate-200/90 bg-white transition-transform lg:static lg:translate-x-0',
          open && 'translate-x-0',
          collapsed && 'lg:w-[76px]'
        )}
      >
        <div className="flex h-[68px] items-center justify-between border-b border-slate-100 px-5">
          <Logo />
          <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-5">
          <p className={cn('mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-700/90', collapsed && 'hidden')}>
            {t('workspace')}
          </p>
          <div className="space-y-1">{primaryLinks.map(renderLink)}</div>

          <p className={cn('mb-2 mt-7 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-700/90', collapsed && 'hidden')}>
            {t('exploreTools')}
          </p>
          <div className="space-y-1">{toolLinks.map(renderLink)}</div>

          <p className={cn('mb-2 mt-7 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-700/90', collapsed && 'hidden')}>
            {t('more')}
          </p>
          <div className="space-y-1">
            {[{ to: '/tax-calendar', label: 'Tax calendar', icon: CalendarDays }, { to: '/settings', label: 'Settings', icon: Settings }].map(renderLink)}
          </div>
        </div>

        <div className={cn('m-3 rounded-2xl border border-gold-500/20 bg-slate-950 p-4 shadow-sm', collapsed && 'p-2')}>
          <div className="flex items-center gap-2 text-gold-400">
            <ShieldCheck size={16} />
            <span className={cn('text-[11px] font-bold tracking-tight', collapsed && 'hidden')}>{t('privacyTitle')}</span>
          </div>
          <p className={cn('mt-1.5 text-[10px] leading-4 text-slate-400', collapsed && 'hidden')}>{t('privacyDesc')}</p>
        </div>

        <button onClick={() => setCollapsed(!collapsed)} className="m-3 hidden items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-400 hover:bg-slate-50 lg:flex">
          {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </aside>
      {open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-30 bg-slate-950/25 lg:hidden" />}
    </>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { onlineStatus } = useApp();
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen bg-[#FAF8F5] bg-jali-pattern text-slate-900">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="min-w-0 flex-1">
        <AppHeader onMenu={() => setMenuOpen(true)} />
        {!onlineStatus && <div className="bg-amber-50 px-4 py-2 text-center text-xs font-semibold text-amber-800 border-b border-amber-200">{t('offline')}</div>}
        <main className="mx-auto max-w-[1440px] px-4 py-7 md:px-7 md:py-9">{children}</main>
      </div>
      <FloatingAssistant />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200/90 bg-white px-5 py-12 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <Logo />
          <p className="mt-2.5 max-w-md text-xs leading-5 text-slate-500">
            TaxSathi is an independent tax-assistance platform and does not replace the official Income Tax e-Filing portal.
          </p>
        </div>
        <p className="text-xs text-slate-400 font-medium">© 2026 TaxSathi. Educational tax preparation & guidance.</p>
      </div>
    </footer>
  );
}
