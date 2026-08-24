import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { useTranslation } from '@/translations';
import { featureRegistry, type FeatureCategory } from '@/data/features';

const categoryColor: Record<FeatureCategory, { badge: string; border: string; bg: string }> = {
  'TaxSathi Enhancement': {
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    border: 'border-emerald-200/80 hover:border-emerald-400',
    bg: 'bg-emerald-50/80',
  },
  'TaxSathi Experience': {
    badge: 'bg-blue-50 text-blue-800 border-blue-200',
    border: 'border-blue-200/80 hover:border-blue-400',
    bg: 'bg-blue-50/80',
  },
  'Official Tax Service': {
    badge: 'bg-gold-50 text-gold-900 border-gold-300',
    border: 'border-gold-300/80 hover:border-gold-500',
    bg: 'bg-gold-50/80',
  },
};

export function WhatTaxSaathiAddsPage() {
  const { seenFeatureIds, markFeatureSeen } = useApp();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const newFeatures = featureRegistry.filter((f) => f.isNew && !seenFeatureIds.includes(f.id));

  return (
    <div className="min-h-screen bg-[#FAF8F5] bg-jali-pattern text-navy-900">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              aria-label={t('common.back')}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
            >
              <ArrowLeft size={17} />
            </button>
            <span className="font-serif text-base font-bold text-navy-900">{t('dashboard.discoverAddsTitle')}</span>
          </div>
          <Link
            to="/dashboard"
            className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition border border-emerald-800/40"
          >
            {t('navigation.overview')} <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10">
        {/* Page headline */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="icon-box-classic flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-400/60 bg-white text-gold-700 shadow-sm">
              <Sparkles size={22} />
            </div>
            <h1 className="font-serif text-3xl font-bold text-navy-900">{t('dashboard.discoverAddsTitle')}</h1>
          </div>
          <p className="mt-4 max-w-3xl text-xs leading-6 text-slate-600">
            {t('dashboard.discoverAddsDesc')}
          </p>
          <div className="mt-4 rounded-xl border border-gold-300/60 bg-gold-50/60 p-4 text-xs leading-6 text-navy-900">
            <strong className="font-serif text-gold-900">Core positioning:</strong> {t('common.positioningNote')}
          </div>
        </div>

        {/* What's New section */}
        {newFeatures.length > 0 && (
          <section className="mb-10">
            <div className="mb-4 flex items-center gap-2">
              <h2 className="font-serif text-xl font-bold text-navy-900">{t('dashboard.whatsNewTitle')}</h2>
              <span className="rounded-full bg-rose-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">{newFeatures.length} new</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {newFeatures.map((feature) => {
                const Icon = feature.icon;
                const colors = categoryColor[feature.category];
                return (
                  <button
                    key={feature.id}
                    onClick={() => markFeatureSeen(feature.id)}
                    className={`group relative text-left w-full rounded-2xl border bg-white p-5 shadow-xs transition hover:shadow-md ${colors.border}`}
                  >
                    <span className="absolute right-4 top-4 rounded-full bg-rose-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">NEW</span>
                    <div className="icon-box-classic flex h-10 w-10 items-center justify-center rounded-xl border border-gold-400/40 bg-white text-gold-700">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-3 font-serif text-sm font-bold text-navy-900">{t(feature.titleKey)}</h3>
                    <p className="mt-1.5 text-xs leading-5 text-slate-500">{t(feature.descriptionKey)}</p>
                    <span className={`mt-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${colors.badge}`}>
                      {feature.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* All features */}
        <section>
          <h2 className="mb-4 font-serif text-xl font-bold text-navy-900">All TaxSathi Features</h2>

          {/* Transparent Category Legend */}
          <div className="mb-6 flex flex-wrap gap-3 text-xs">
            {(Object.entries(categoryColor) as [FeatureCategory, typeof categoryColor[FeatureCategory]][]).map(([cat, { badge }]) => (
              <span key={cat} className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-semibold ${badge}`}>
                <Check size={11} /> {cat}
              </span>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featureRegistry.map((feature) => {
              const Icon = feature.icon;
              const colors = categoryColor[feature.category];
              const isNew = feature.isNew && !seenFeatureIds.includes(feature.id);
              return (
                <div
                  key={feature.id}
                  className={`group relative rounded-2xl border bg-white p-5 shadow-xs transition hover:shadow-md ${colors.border}`}
                >
                  {isNew && (
                    <span className="absolute right-4 top-4 rounded-full bg-rose-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">NEW</span>
                  )}
                  <div className="icon-box-classic flex h-10 w-10 items-center justify-center rounded-xl border border-gold-400/40 bg-white text-gold-700">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-3 font-serif text-sm font-bold text-navy-900 pr-8">{t(feature.titleKey)}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-500">{t(feature.descriptionKey)}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${colors.badge}`}>
                      {feature.category}
                    </span>
                  </div>
                  <p className="mt-4 pt-4 border-t border-slate-100 text-xs leading-5 text-slate-500">{t(feature.longDescriptionKey)}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Disclaimer footer */}
        <footer className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 text-xs leading-6 text-slate-500 shadow-xs">
          <p><strong className="text-navy-900 font-serif">Note:</strong> TaxSathi is an independent tax-assistance platform. It does not replace the official Income Tax e-Filing portal. Tax calculations and guidance should be verified against applicable rules and official sources before filing.</p>
          <p className="mt-2">Many underlying capabilities — such as ITR selection, AIS/26AS access, tax calculations, and refund tracking — may exist on the official portal. TaxSathi's differentiation is its personalized workflow, proactive guidance, plain-language explanations, connected preparation steps, and unified experience.</p>
          <Link to="/dashboard" className="mt-4 inline-flex items-center gap-1.5 font-bold text-emerald-800">
            Back to Dashboard <ArrowRight size={13} />
          </Link>
        </footer>
      </main>
    </div>
  );
}
