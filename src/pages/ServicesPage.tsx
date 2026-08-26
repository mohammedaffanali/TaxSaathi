import { Link } from 'react-router-dom';
import { 
  Zap, Calculator, BarChart3, FolderCheck, Bot, AlertTriangle, 
  Search, ShieldCheck, FileCheck2, Database, DollarSign, FileCode, 
  Mail, Settings2, RefreshCw, CalendarDays, ArrowRight 
} from 'lucide-react';
import { IconBox } from '@/components/ui';
import { Page } from '@/pages';

type ServiceItem = {
  title: string;
  desc: string;
  to: string;
  icon: import('lucide-react').LucideIcon;
  color: 'emerald' | 'blue' | 'amber' | 'rose' | 'teal';
  badge?: string;
  category: 'core' | 'statements' | 'utilities' | 'compliance';
};

const servicesList: ServiceItem[] = [
  // Core ITR Filing
  { title: 'My Tax Journey', desc: 'A guided, step-by-step path from tax profile builder to review and filing readiness checklist.', to: '/workflow', icon: Zap, color: 'emerald', category: 'core', badge: 'Primary Flow' },
  { title: 'Tax Calculator', desc: 'Side-by-side comparison of old vs new regime liability including Section 87A rebate calculations.', to: '/calculator', icon: Calculator, color: 'amber', category: 'core' },
  { title: 'Document Center', desc: 'Build a personalized checklist of documents required for your tax filing based on your income.', to: '/documents', icon: FolderCheck, color: 'teal', category: 'core' },
  { title: 'Ask TaxSaathi', desc: 'Chat with our OpenAI-powered assistant to translate complicated tax jargon and get immediate answers.', to: '/assistant', icon: Bot, color: 'emerald', category: 'core', badge: 'AI Assistant' },
  
  // Statements & Portals
  { title: 'AIS, TIS & 26AS Hub', desc: 'The comprehensive financial statements portal combining AIS transactions, TIS summaries, and Form 26AS TDS credits.', to: '/ais', icon: BarChart3, color: 'blue', category: 'statements' },
  { title: 'Refund Status Tracker', desc: 'Follow your tax refund status lifecycle from Return Filed to Amount Credited.', to: '/refund-tracker', icon: RefreshCw, color: 'teal', category: 'statements' },
  { title: 'Tax Calendar', desc: 'Check upcoming deadlines, advance tax instalments, and receive reminders.', to: '/tax-calendar', icon: CalendarDays, color: 'blue', category: 'statements' },
  
  // Quick Utilities
  { title: 'Verify Your PAN', desc: 'Check the operational status of any PAN card and run instant Name and DoB verification matches.', to: '/verify-pan', icon: ShieldCheck, color: 'blue', category: 'utilities' },
  { title: 'Link Aadhaar', desc: 'Link PAN card with Aadhaar number or query existing link pairing status.', to: '/link-aadhaar', icon: Search, color: 'blue', category: 'utilities' },
  { title: 'Instant e-PAN', desc: 'Request zero-cost allocation of digital PAN using Aadhaar e-KYC validation.', to: '/instant-epan', icon: FileCheck2, color: 'blue', category: 'utilities' },
  { title: 'Know TAN Details', desc: 'Search corporate and government deductor Tax Deduction Account Numbers (TAN) by name.', to: '/know-tan', icon: Database, color: 'blue', category: 'utilities' },
  { title: 'e-Pay Tax', desc: 'Skip login for direct bank gateway payment routing of self-assessment and advance taxes.', to: '/epay-tax', icon: DollarSign, color: 'blue', category: 'utilities' },
  
  // Compliance & Tools
  { title: 'AI Error Decoder', desc: 'Paste confusing income-tax portal error messages and receive step-by-step resolution advice.', to: '/error-decoder', icon: AlertTriangle, color: 'rose', category: 'compliance', badge: 'AI Tool' },
  { title: 'ITR Schema Validator', desc: 'Offline developer utility validating JSON/XML filing schema compatibility.', to: '/schema-validator', icon: FileCode, color: 'rose', category: 'compliance' },
  { title: 'e-Proceedings Notices', desc: 'A secure notice center to view compliance notifications and file reconciliations.', to: '/e-proceedings', icon: Mail, color: 'rose', category: 'compliance' },
  { title: 'Rectification (Sec 154)', desc: 'Submit formal contest requests to reprocess returns and correct tax credit mismatches.', to: '/rectification', icon: Settings2, color: 'rose', category: 'compliance' }
];

export function ServicesPage() {
  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'core': return 'Core ITR Filing';
      case 'statements': return 'Financial Statements & Tracking';
      case 'utilities': return 'Pre-Login Quick Utilities';
      case 'compliance': return 'Compliance & Post-Filing';
      default: return '';
    }
  };

  const categories: ServiceItem['category'][] = ['core', 'statements', 'utilities', 'compliance'];

  return (
    <Page 
      title="Tax Services Directory" 
      description="Launch and manage your income tax filing tools, statements, compliance notices, and quick verification utilities all from a single central workspace." 
      eyebrow="Portal Hub"
    >
      <div className="space-y-8">
        {categories.map((cat) => {
          const items = servicesList.filter(x => x.category === cat);
          return (
            <div key={cat} className="space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-800 border-b border-slate-100 pb-2">
                {getCategoryLabel(cat)}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((service) => (
                  <Link 
                    key={service.to} 
                    to={service.to} 
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lift"
                  >
                    <div className="flex items-start justify-between">
                      <IconBox icon={service.icon} color={service.color} />
                      <div className="flex items-center gap-2">
                        {service.badge && (
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                            {service.badge}
                          </span>
                        )}
                        <ArrowRight size={15} className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-emerald-600" />
                      </div>
                    </div>
                    <h3 className="mt-5 font-display text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-slate-500 min-h-[40px]">
                      {service.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}

        {/* CA & Business Directory banner */}
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 p-5 shadow-soft">
          <div>
            <p className="font-display text-sm font-bold text-slate-900">CA &amp; Business Compliance Directory</p>
            <p className="mt-0.5 text-xs leading-5 text-slate-500">
              Explore GST registration, company incorporation, TDS compliance, annual ROC filings, and more — with direct links to official government portals.
            </p>
          </div>
          <Link
            to="/services-directory"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-sm"
          >
            Explore Directory <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </Page>
  );
}
