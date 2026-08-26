import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Home as HomeIcon, Heart, Baby, TrendingUp, Building, DollarSign, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { useTranslation } from '@/translations';
import { WhySeeingThisModal } from '@/components/WhySeeingThisModal';

export function TaxLifeEvents() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['buyHouse', 'investments']);

  const events = [
    { id: 'newJob', title: t('lifeEvents.newJob'), icon: Briefcase, section: 'Form 16 & Previous Employer TDS' },
    { id: 'changeJob', title: t('lifeEvents.changeJob'), icon: Briefcase, section: 'Multiple Form 16s & 80C Deduction Duplicate Check' },
    { id: 'buyHouse', title: t('lifeEvents.buyHouse'), icon: HomeIcon, section: 'Section 24(b) Home Loan Interest (up to ₹2 Lakh)' },
    { id: 'marriage', title: t('lifeEvents.marriage'), icon: Heart, section: 'Joint Home Loan & Spouse 80D Health Insurance' },
    { id: 'child', title: t('lifeEvents.child'), icon: Baby, section: 'Section 80C Tuition Fees Exemption' },
    { id: 'investments', title: t('lifeEvents.investments'), icon: TrendingUp, section: 'Section 80CCD(1B) NPS Additional ₹50,000' },
    { id: 'business', title: t('lifeEvents.business'), icon: Building, section: 'Section 44ADA / 44AD Presumptive Tax Scheme' },
    { id: 'soldProperty', title: t('lifeEvents.soldProperty'), icon: DollarSign, section: 'Section 54 Capital Gains Reinvestment Tax Exemption' },
    { id: 'movedAbroad', title: t('lifeEvents.movedAbroad'), icon: Globe, section: 'DTAA Foreign Tax Credit (FTC) & Schedule FA' },
  ];

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900 md:p-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between border-b border-slate-200/80 pb-4 dark:border-slate-800">
        <div>
          <h3 className="font-serif text-xl font-bold text-navy-900 dark:text-white">
            {t('lifeEvents.title')}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {t('lifeEvents.subtitle')}
          </p>
        </div>
        <WhySeeingThisModal
          title={t('lifeEvents.title')}
          recommendationText="Life changes unlock specific income tax sections, exemptions, and document requirements."
          factors={[
            'Selected life events automatically highlight applicable tax sections.',
            'Rahul Sharma scenario evaluates Section 24(b) Home Loan Interest and Section 80C/80D investments.',
          ]}
        />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((ev) => {
          const Icon = ev.icon;
          const isSelected = selectedEvents.includes(ev.id);
          return (
            <button
              key={ev.id}
              onClick={() => toggleEvent(ev.id)}
              className={`flex items-center justify-between rounded-xl border p-3.5 text-left text-xs transition ${
                isSelected
                  ? 'border-gold-500 bg-gold-50/70 font-bold text-gold-900 dark:border-gold-400 dark:bg-gold-950/40 dark:text-gold-300'
                  : 'border-slate-200/90 bg-slate-50/40 font-medium text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-navy-950/40 dark:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${isSelected ? 'bg-gold-500 text-navy-950' : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                  <Icon size={16} />
                </div>
                <span>{ev.title}</span>
              </div>
              {isSelected && <CheckCircle2 size={16} className="text-gold-600 dark:text-gold-400" />}
            </button>
          );
        })}
      </div>

      {selectedEvents.length > 0 && (
        <div className="mt-6 rounded-2xl border border-gold-400/40 bg-navy-950 p-5 text-white">
          <p className="text-xs font-bold uppercase tracking-wider text-gold-400">
            Detected Tax Impact Checklist ({selectedEvents.length} life changes selected):
          </p>
          <div className="mt-3 space-y-2">
            {selectedEvents.map((id) => {
              const ev = events.find((e) => e.id === id);
              if (!ev) return null;
              return (
                <div key={id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-navy-900 p-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-gold-400" />
                    <span className="font-semibold text-white">{ev.title}</span>
                  </div>
                  <span className="font-mono text-[11px] text-gold-300">{ev.section}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={() => navigate('/deductions')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 px-4 py-2 text-xs font-bold text-navy-950 hover:bg-gold-400"
            >
              Explore Impacted Tax Deductions <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
