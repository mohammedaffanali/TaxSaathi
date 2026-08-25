import { useState } from 'react';
import { ExternalLink, ArrowRight, PhoneCall, Mail, FileText, Building2, BadgeCheck, BookOpen, BarChart3, Briefcase, UserCheck, Scale, Globe, Search, Star, CheckCircle2, X, Calendar, Clock, User } from 'lucide-react';
import { Badge, Card, IconBox, Button, Input } from '@/components/ui';
import { Page } from '@/pages';
import { useApp } from '@/context/AppContext';

/* ─── Types ─────────────────────────────────────────────────────── */
type ServiceCategory = 'all' | 'registration' | 'compliance' | 'advisory' | 'filing' | 'cas';

interface DirectoryService {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: 'emerald' | 'blue' | 'amber' | 'rose' | 'teal';
  badge?: string;
  category: 'registration' | 'compliance' | 'advisory' | 'filing';
  portalLink?: string;
  portalLabel?: string;
  timeline?: string;
  govtFee?: string;
}

interface VerifiedCA {
  id: string;
  name: string;
  icaiNo: string;
  city: string;
  experienceYears: number;
  specializations: string[];
  rating: number;
  consultationFee: string;
  availableDays: string;
}

/* ─── Service Data ───────────────────────────────────────────────── */
const directoryServices: DirectoryService[] = [
  // Registration
  {
    id: 'gst-reg',
    title: 'GST Registration',
    description: 'Obtain GSTIN for your business. Mandatory for turnover above ₹40 lakh (goods) or ₹20 lakh (services). Includes preparation of ARN and tracking.',
    icon: BadgeCheck,
    color: 'emerald',
    category: 'registration',
    badge: 'Mandatory',
    portalLink: 'https://www.gst.gov.in/newregistration',
    portalLabel: 'GST Portal',
    timeline: '3–7 working days',
    govtFee: 'No fee',
  },
  {
    id: 'company-inc',
    title: 'Company Incorporation (Pvt Ltd)',
    description: 'Register a Private Limited Company via MCA21. Includes name reservation, DIN/DSC for directors, MoA/AoA drafting, and CIN issuance.',
    icon: Building2,
    color: 'blue',
    category: 'registration',
    badge: 'Popular',
    portalLink: 'https://www.mca.gov.in/content/mca/global/en/home.html',
    portalLabel: 'MCA Portal',
    timeline: '7–15 working days',
    govtFee: '₹2,000–₹10,000+',
  },
  {
    id: 'llp-reg',
    title: 'LLP Registration',
    description: 'Form a Limited Liability Partnership. Ideal for professionals. Covers DPIN, name approval, LLP Agreement, and Certificate of Incorporation.',
    icon: Scale,
    color: 'blue',
    category: 'registration',
    portalLink: 'https://www.mca.gov.in',
    portalLabel: 'MCA Portal',
    timeline: '7–12 working days',
    govtFee: '₹500–₹5,600',
  },
  {
    id: 'msme-udyam',
    title: 'MSME / Udyam Registration',
    description: 'Register as a Micro, Small or Medium enterprise to access priority sector lending, government schemes, and credit guarantees.',
    icon: Briefcase,
    color: 'teal',
    category: 'registration',
    badge: 'Free',
    portalLink: 'https://udyamregistration.gov.in',
    portalLabel: 'Udyam Portal',
    timeline: 'Same day',
    govtFee: 'No fee',
  },
  {
    id: 'tan-reg',
    title: 'TAN Registration',
    description: 'Apply for Tax Deduction Account Number required by all entities that deduct TDS from payments to employees, contractors, or vendors.',
    icon: FileText,
    color: 'amber',
    category: 'registration',
    portalLink: 'https://tin.tin.nsdl.com/tan/form49B.html',
    portalLabel: 'NSDL Portal',
    timeline: '5–7 working days',
    govtFee: '₹65',
  },
  {
    id: 'iec-code',
    title: 'Import–Export Code (IEC)',
    description: 'Obtain the 10-digit IEC from DGFT for businesses engaged in import or export of goods and services. Required for customs clearance.',
    icon: Globe,
    color: 'teal',
    category: 'registration',
    portalLink: 'https://www.dgft.gov.in',
    portalLabel: 'DGFT Portal',
    timeline: '2–3 working days',
    govtFee: '₹500',
  },
  // Compliance
  {
    id: 'gst-returns',
    title: 'GST Return Filing',
    description: 'Monthly/quarterly filing of GSTR-1, GSTR-3B, GSTR-9 (annual) and reconciliation with GSTR-2B. Penalty avoidance for late filing.',
    icon: BarChart3,
    color: 'emerald',
    category: 'compliance',
    badge: 'Recurring',
    portalLink: 'https://www.gst.gov.in',
    portalLabel: 'GST Portal',
    timeline: 'Monthly / Quarterly',
    govtFee: 'Late fee: ₹50/day',
  },
  {
    id: 'tds-compliance',
    title: 'TDS Filing & Compliance',
    description: 'Quarterly TDS returns (24Q, 26Q, 27Q, 27EQ), Form 16/16A generation, and TDS mismatch resolution with TRACES portal.',
    icon: FileText,
    color: 'blue',
    category: 'compliance',
    badge: 'Quarterly',
    portalLink: 'https://www.tdscpc.gov.in',
    portalLabel: 'TRACES Portal',
    timeline: 'Quarterly',
    govtFee: 'Late fee: ₹200/day',
  },
  {
    id: 'roc-compliance',
    title: 'ROC Annual Compliance',
    description: 'Filing of Annual Return (MGT-7), Financial Statements (AOC-4), and other MCA forms to keep your company in good standing.',
    icon: Building2,
    color: 'blue',
    category: 'compliance',
    portalLink: 'https://www.mca.gov.in',
    portalLabel: 'MCA Portal',
    timeline: 'Annual (Sep–Nov)',
    govtFee: '₹300–₹1,200',
  },
  {
    id: 'pf-esi',
    title: 'PF & ESI Compliance',
    description: 'Monthly Provident Fund (EPFO) and Employee State Insurance (ESIC) contribution filings and challan generation for eligible employers.',
    icon: UserCheck,
    color: 'teal',
    category: 'compliance',
    badge: 'Monthly',
    portalLink: 'https://unifiedportal-mem.epfindia.gov.in',
    portalLabel: 'EPFO Portal',
    timeline: 'Monthly (15th)',
    govtFee: 'Penalty if late',
  },
  // Advisory
  {
    id: 'tax-planning',
    title: 'Tax Planning & Structuring',
    description: 'Strategic income tax planning for salaried professionals, business owners and HNIs. Covers deduction optimization, advance tax, and SFT reporting.',
    icon: BookOpen,
    color: 'amber',
    category: 'advisory',
    badge: 'Advisory',
  },
  {
    id: 'due-diligence',
    title: 'Financial Due Diligence',
    description: 'Pre-investment audit support for startups, including statutory records review, compliance gap analysis and risk advisory for investors.',
    icon: Scale,
    color: 'rose',
    category: 'advisory',
  },
  // Filing
  {
    id: 'itr-filing',
    title: 'ITR Filing Assistance',
    description: 'Expert-assisted preparation and filing of ITR-1 through ITR-7 for individuals, HUFs, firms, and companies on the income-tax portal.',
    icon: FileText,
    color: 'emerald',
    category: 'filing',
    badge: 'Core Service',
    portalLink: 'https://www.incometax.gov.in',
    portalLabel: 'IT Portal',
    timeline: 'Before 31 July / 31 Oct',
  },
  {
    id: 'form-15ca-cb',
    title: 'Form 15CA / 15CB Assistance',
    description: 'CA-certified Form 15CB and online Form 15CA filing for remittances to non-residents, required by banks before cross-border wire transfers.',
    icon: Globe,
    color: 'rose',
    category: 'filing',
    badge: 'CA Required',
  },
];

const verifiedCAsList: VerifiedCA[] = [
  {
    id: 'ca-1',
    name: 'CA Rajesh Sharma',
    icaiNo: 'FCA - 089412',
    city: 'New Delhi / NCR',
    experienceYears: 14,
    specializations: ['Income Tax Assessment', 'GST Audit', 'NRI Taxation'],
    rating: 4.9,
    consultationFee: '₹1,500 / 30 mins',
    availableDays: 'Mon – Sat'
  },
  {
    id: 'ca-2',
    name: 'CA Ananya Gupta',
    icaiNo: 'FCA - 114205',
    city: 'Mumbai',
    experienceYears: 11,
    specializations: ['Company Incorporation', 'ROC Annual Filing', 'Startup Due Diligence'],
    rating: 4.8,
    consultationFee: '₹2,000 / 30 mins',
    availableDays: 'Mon – Fri'
  },
  {
    id: 'ca-3',
    name: 'CA Vikram Singh',
    icaiNo: 'ACA - 178930',
    city: 'Bengaluru',
    experienceYears: 8,
    specializations: ['Form 15CA/15CB', 'Cross-Border Wire', 'Capital Gains Planning'],
    rating: 4.9,
    consultationFee: '₹1,800 / 30 mins',
    availableDays: 'Tue – Sun'
  },
  {
    id: 'ca-4',
    name: 'CA Meera Patel',
    icaiNo: 'FCA - 067520',
    city: 'Ahmedabad / Remote',
    experienceYears: 16,
    specializations: ['Tax Audit (44AB)', 'Scrutiny Notice Reply', 'TDS Appeals'],
    rating: 5.0,
    consultationFee: '₹2,500 / 30 mins',
    availableDays: 'Mon – Sat'
  }
];

const categoryLabels: Record<ServiceCategory, string> = {
  all: 'All Services',
  registration: 'Business Registration',
  compliance: 'Ongoing Compliance',
  advisory: 'Tax & Legal Advisory',
  filing: 'Document Filing',
  cas: 'Verified CA Directory',
};

/* ─── Service Card Component ─────────────────────────────────────── */
function ServiceCard({ service, onBook }: { service: DirectoryService; onBook: (title: string) => void }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-lift flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between">
          <IconBox icon={service.icon} color={service.color} />
          {service.badge && (
            <Badge color={
              service.badge === 'Mandatory' ? 'rose'
              : service.badge === 'Free' || service.badge === 'No fee' ? 'emerald'
              : service.badge === 'Popular' || service.badge === 'Core Service' ? 'blue'
              : service.badge === 'CA Required' ? 'amber'
              : 'slate'
            }>
              {service.badge}
            </Badge>
          )}
        </div>

        <h3 className="mt-4 font-display text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition">
          {service.title}
        </h3>
        <p className="mt-2 text-xs leading-5 text-slate-500 flex-1">
          {service.description}
        </p>

        {/* Meta row */}
        {(service.timeline || service.govtFee) && (
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
            {service.timeline && (
              <span><strong className="text-slate-700">Timeline:</strong> {service.timeline}</span>
            )}
            {service.govtFee && (
              <span><strong className="text-slate-700">Govt fee:</strong> {service.govtFee}</span>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 gap-2">
        {service.portalLink ? (
          <a
            href={service.portalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            {service.portalLabel ?? 'Official Portal'}
            <ExternalLink size={11} />
          </a>
        ) : (
          <span className="text-[11px] font-semibold text-slate-400">Assisted Service</span>
        )}

        <Button
          variant="secondary"
          className="text-xs px-3 py-1.5 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300"
          onClick={() => onBook(service.title)}
        >
          Consult CA <UserCheck size={13} className="ml-1" />
        </Button>
      </div>
    </div>
  );
}

/* ─── CA Profile Card Component ───────────────────────────────────── */
function CACard({ ca, onBook }: { ca: VerifiedCA; onBook: (caName: string) => void }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:border-emerald-300 hover:shadow-md flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 font-serif text-sm font-bold text-gold-400 border border-gold-500/30">
              {ca.name.split(' ').map(n => n[0]).slice(1, 3).join('')}
            </span>
            <div>
              <h4 className="font-display text-sm font-bold text-slate-900 flex items-center gap-1.5">
                {ca.name}
                <Badge color="emerald" className="text-[10px] py-0 px-1.5">ICAI Verified</Badge>
              </h4>
              <p className="text-[11px] text-slate-500">{ca.icaiNo} · {ca.city}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700 border border-amber-200">
            <Star size={12} className="fill-amber-500 text-amber-500" />
            {ca.rating}
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <p className="text-[11px] font-semibold text-slate-500">Specialization & Focus Areas:</p>
          <div className="flex flex-wrap gap-1.5">
            {ca.specializations.map((spec) => (
              <span key={spec} className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                {spec}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500">
          <span>Experience: <strong className="text-slate-800">{ca.experienceYears} Years</strong></span>
          <span>Fee: <strong className="text-emerald-700">{ca.consultationFee}</strong></span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-[11px] text-slate-400 flex items-center gap-1">
          <Clock size={12} /> {ca.availableDays}
        </span>
        <Button
          className="text-xs px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-gold-400 border border-gold-500/30"
          onClick={() => onBook(`Consultation with ${ca.name}`)}
        >
          Book Session <ArrowRight size={13} className="ml-1" />
        </Button>
      </div>
    </div>
  );
}

/* ─── Page Component ─────────────────────────────────────────────── */
export function ServicesDirectoryPage() {
  const { toast } = useApp();
  const [activeTab, setActiveTab] = useState<ServiceCategory>('all');
  const [search, setSearch] = useState('');
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<string | null>(null);
  
  // Modal Form State
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [bookedRef, setBookedRef] = useState<string | null>(null);

  const filteredServices = directoryServices.filter((s) => {
    const matchesTab = activeTab === 'all' || s.category === activeTab;
    const matchesSearch = search === '' || 
      s.title.toLowerCase().includes(search.toLowerCase()) || 
      s.description.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const filteredCAs = verifiedCAsList.filter((ca) => {
    return search === '' || 
      ca.name.toLowerCase().includes(search.toLowerCase()) || 
      ca.specializations.some(sp => sp.toLowerCase().includes(search.toLowerCase())) ||
      ca.city.toLowerCase().includes(search.toLowerCase());
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantPhone) {
      toast('Please enter your name and phone number', 'info');
      return;
    }
    const randomRef = `TS-CA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookedRef(randomRef);
    toast(`Consultation request submitted! Reference: ${randomRef}`, 'success');
  };

  const closeModal = () => {
    setSelectedServiceForModal(null);
    setBookedRef(null);
    setApplicantName('');
    setApplicantPhone('');
    setApplicantEmail('');
    setNotes('');
  };

  return (
    <Page
      title="CA & Business Compliance Directory"
      description="Access government service portals, discover statutory compliance workflows, and connect directly with ICAI-verified Chartered Accountants."
      eyebrow="Workspace Section"
    >
      <div className="space-y-8">
        {/* Top Control Bar: Search & Category Tabs */}
        <Card className="p-4 md:p-6 bg-white border-slate-200">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search services (e.g., GST, Form 15CB, Company Registration, CA Delhi)..."
                className="pl-10 text-xs"
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'registration', 'compliance', 'advisory', 'filing', 'cas'] as ServiceCategory[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    activeTab === tab
                      ? 'bg-slate-900 text-gold-400 shadow-sm border border-gold-500/40 font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {categoryLabels[tab]}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Verified CAs Section (shown when 'all' or 'cas' tab is active) */}
        {(activeTab === 'all' || activeTab === 'cas') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                  <UserCheck size={20} className="text-gold-600" />
                  ICAI Verified Chartered Accountants
                </h2>
                <p className="text-xs text-slate-500">Connect with licensed practitioners for audits, tax appeals, and compliance certification.</p>
              </div>
              <Badge color="gold">{filteredCAs.length} Verified CAs</Badge>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredCAs.map((ca) => (
                <CACard key={ca.id} ca={ca} onBook={(serviceName) => setSelectedServiceForModal(serviceName)} />
              ))}
            </div>
          </div>
        )}

        {/* Directory Services Section */}
        {activeTab !== 'cas' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {activeTab === 'all' ? 'Government & Statutory Compliance Services' : categoryLabels[activeTab]}
              </h2>
              <Badge color="emerald">{filteredServices.length} Services Listed</Badge>
            </div>

            {filteredServices.length === 0 ? (
              <Card className="p-8 text-center text-slate-500 text-xs">
                No matching compliance services found for "{search}". Try searching for GST, MCA, TAN, or ITR.
              </Card>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onBook={(serviceTitle) => setSelectedServiceForModal(serviceTitle)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Quick Portal Access Banner */}
        <Card className="border-gold-500/30 bg-slate-950 p-6 text-white">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-2 text-gold-400">
                <Building2 size={20} />
                <h3 className="font-display text-base font-bold">Direct Government Portal Quick Gateway</h3>
              </div>
              <p className="mt-1 text-xs text-slate-300 max-w-2xl leading-5">
                TaxSaathi provides educational guidance and readiness tools. Navigate straight to official government portals for e-filing submissions.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href="https://www.incometax.gov.in" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-gold-400 hover:text-white transition flex items-center gap-1.5">
                Income Tax Portal <ExternalLink size={12} />
              </a>
              <a href="https://www.gst.gov.in" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-gold-400 hover:text-white transition flex items-center gap-1.5">
                GST Portal <ExternalLink size={12} />
              </a>
              <a href="https://www.mca.gov.in" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-gold-400 hover:text-white transition flex items-center gap-1.5">
                MCA21 Portal <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </Card>
      </div>

      {/* Interactive Consultation Booking Modal */}
      {selectedServiceForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs animate-in">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lift space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gold-700">CA & Business Compliance Assistance</p>
                <h3 className="font-display text-base font-bold text-slate-900">{selectedServiceForModal}</h3>
              </div>
              <button onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-800">
                <X size={18} />
              </button>
            </div>

            {bookedRef ? (
              <div className="space-y-4 py-3 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="font-display text-lg font-bold text-slate-900">Consultation Request Confirmed</h4>
                <p className="text-xs text-slate-600 leading-5">
                  We have registered your inquiry for <strong>{selectedServiceForModal}</strong>.<br />
                  A qualified Chartered Accountant will contact you within 2 business hours.
                </p>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs font-mono font-bold text-emerald-900">
                  Reference Code: {bookedRef}
                </div>
                <Button onClick={closeModal} className="w-full mt-2">Done</Button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Your Full Name *</label>
                  <Input value={applicantName} onChange={(e) => setApplicantName(e.target.value)} placeholder="e.g. Rajesh Kumar" required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Phone Number *</label>
                    <Input value={applicantPhone} onChange={(e) => setApplicantPhone(e.target.value)} placeholder="+91 98765 43210" required />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                    <Input value={applicantEmail} onChange={(e) => setApplicantEmail(e.target.value)} placeholder="name@domain.com" />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Preferred Consultation Date & Slot</label>
                  <Input type="date" value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Specific Requirements / Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe your tax requirement or company details..."
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div className="flex gap-2 pt-2 border-t border-slate-100">
                  <Button type="button" variant="secondary" onClick={closeModal} className="flex-1">Cancel</Button>
                  <Button type="submit" className="flex-1 bg-slate-900 hover:bg-slate-800 text-gold-400 font-bold border border-gold-500/30">
                    Submit Request <ArrowRight size={14} className="ml-1" />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </Page>
  );
}
