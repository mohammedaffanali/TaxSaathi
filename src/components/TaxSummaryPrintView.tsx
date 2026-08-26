/**
 * TaxSummaryPrintView — Print-ready Tax Readiness Summary
 *
 * Renders a detailed, printable overview of the user's Tax Journey:
 *  - Taxpayer profile
 *  - ITR form recommendation
 *  - Regime comparison & tax estimate
 *  - Document readiness status
 *
 * Usage: embed inside ReviewStep and call window.print()
 * All data is sourced from the existing AppContext — no new state.
 */

import { useRef } from 'react';
import { Printer, CheckCircle2, XCircle, AlertCircle, FileText, User, BarChart3, Wallet } from 'lucide-react';
import { Button } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { formatINR, getITRRecommendation } from '@/utils';

/* ─── Helper: Print trigger ─────────────────────────────────────── */
function usePrint() {
  return () => window.print();
}

/* ─── Helper: Document status icon ──────────────────────────────── */
function StatusIcon({ status }: { status: string }) {
  if (status === 'Reviewed') return <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />;
  if (status === 'Uploaded') return <CheckCircle2 size={14} className="text-blue-500 shrink-0" />;
  if (status === 'Optional') return <AlertCircle size={14} className="text-slate-400 shrink-0" />;
  return <XCircle size={14} className="text-amber-500 shrink-0" />;
}

/* ─── Section wrapper ────────────────────────────────────────────── */
function PrintSection({ title, icon: Icon, children }: { title: string; icon: import('lucide-react').LucideIcon; children: React.ReactNode }) {
  return (
    <div className="mb-6 break-inside-avoid">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-3">
        <Icon size={15} className="text-emerald-600" />
        <h3 className="font-display text-sm font-bold text-slate-800 uppercase tracking-wide">{title}</h3>
      </div>
      {children}
    </div>
  );
}

/* ─── Row helper ─────────────────────────────────────────────────── */
function Row({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`flex justify-between items-baseline py-1.5 border-b border-slate-100 last:border-0 ${highlight ? 'font-bold text-emerald-700' : ''}`}>
      <span className={`text-xs ${highlight ? 'text-slate-700 font-semibold' : 'text-slate-500'}`}>{label}</span>
      <span className={`text-xs ml-4 text-right ${highlight ? 'text-emerald-700' : 'text-slate-800 font-medium'}`}>{value}</span>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────────────── */
export function TaxSummaryPrintView() {
  const { profile, itrAnswers, taxResults, documents, taxInputs } = useApp();
  const doPrint = usePrint();
  const printRef = useRef<HTMLDivElement>(null);

  const recommendation = getITRRecommendation(itrAnswers);
  const ready = documents.filter((d) => d.status === 'Uploaded' || d.status === 'Reviewed').length;
  const needed = documents.filter((d) => d.status === 'Needed');
  const uploaded = documents.filter((d) => d.status === 'Uploaded' || d.status === 'Reviewed');
  const optional = documents.filter((d) => d.status === 'Optional');

  const oldTax = taxResults?.old.totalTax ?? null;
  const newTax = taxResults?.newer.totalTax ?? null;
  const savings = oldTax !== null && newTax !== null ? Math.max(oldTax - newTax, 0) : null;
  const recommendedRegime = savings !== null && savings >= 0 ? 'New Regime' : 'Old Regime';

  const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });

  return (
    <>
      {/* ── Print trigger button (visible on screen, hidden in print) ── */}
      <div className="flex justify-end print:hidden">
        <Button
          variant="secondary"
          id="print-tax-summary-btn"
          onClick={doPrint}
          className="flex items-center gap-2 text-xs"
        >
          <Printer size={14} />
          Export / Print Summary
        </Button>
      </div>

      {/* ── Print-ready content ──────────────────────────────────────── */}
      <div
        ref={printRef}
        id="tax-summary-print-container"
        className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft print:shadow-none print:border-0 print:p-8 print:rounded-none"
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-6 pb-4 border-b-2 border-slate-900">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">TaxSathi</p>
            <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900">Tax Readiness Summary</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {profile.assessmentYear} · Generated on {today}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-slate-800">{profile.name || 'Taxpayer'}</p>
            {profile.pan && <p className="text-[11px] text-slate-500 font-mono mt-0.5">PAN: {profile.pan}</p>}
            <p className="text-[11px] text-slate-400 mt-0.5">{profile.city || ''}</p>
          </div>
        </div>

        <div className="grid gap-0 sm:grid-cols-2 sm:gap-x-8">
          {/* LEFT COLUMN */}
          <div>
            {/* 1. Profile */}
            <PrintSection title="Taxpayer Profile" icon={User}>
              <Row label="Full Name" value={profile.name || '—'} />
              <Row label="PAN" value={profile.pan || '—'} />
              <Row label="Occupation" value={profile.occupation || profile.taxpayerType} />
              <Row label="City" value={profile.city || '—'} />
              <Row label="Age" value={profile.age ? String(profile.age) + ' years' : '—'} />
              <Row label="Taxpayer Type" value={profile.taxpayerType} />
              <Row label="Residency Status" value={profile.residency} />
              <Row label="Assessment Year" value={profile.assessmentYear} />
            </PrintSection>

            {/* 2. ITR Recommendation */}
            <PrintSection title="ITR Form Recommendation" icon={FileText}>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 font-display text-sm font-bold text-white">
                  {recommendation.form}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-800">Recommended: {recommendation.form}</p>
                  <p className="text-[11px] text-slate-500">Based on your income sources</p>
                </div>
              </div>
              <Row label="Income Sources" value={itrAnswers.incomeSources.join(', ') || 'Salary'} />
              <Row label="Income Range" value={itrAnswers.incomeRange} />
              <Row label="House Property" value={itrAnswers.houseProperty} />
              {itrAnswers.foreignAssets && <Row label="Foreign Assets" value="Yes" />}
              {itrAnswers.companyDirector && <Row label="Company Director" value="Yes" />}
              {itrAnswers.broughtForwardLosses && <Row label="Brought-Forward Losses" value="Yes" />}
              <div className="mt-2">
                <p className="text-[11px] font-bold text-slate-600 mb-1">Required Schedules:</p>
                {recommendation.schedules.map((s) => (
                  <p key={s} className="text-[11px] text-slate-500 leading-5">· {s}</p>
                ))}
              </div>
            </PrintSection>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            {/* 3. Tax Estimate */}
            <PrintSection title="Tax Estimate & Regime Comparison" icon={Wallet}>
              {taxResults ? (
                <>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-2">Income Summary</p>
                  <Row label="Basic Salary" value={formatINR(taxInputs.basicSalary)} />
                  <Row label="HRA" value={formatINR(taxInputs.hra)} />
                  <Row label="Other Allowances" value={formatINR(taxInputs.otherAllowances)} />
                  <Row label="Other Income" value={formatINR(taxInputs.otherIncome)} />
                  <Row label="Gross Income" value={formatINR(taxResults.newer.grossIncome)} highlight />

                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-2 mt-4">Deductions (Old Regime)</p>
                  <Row label="Section 80C" value={formatINR(taxInputs.section80C)} />
                  <Row label="Section 80D" value={formatINR(taxInputs.section80D)} />
                  <Row label="Home Loan Interest" value={formatINR(taxInputs.homeLoanInterest)} />
                  <Row label="NPS Contribution" value={formatINR(taxInputs.nps)} />

                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-2 mt-4">Regime Comparison</p>
                  <Row label="Old Regime — Taxable Income" value={formatINR(taxResults.old.taxableIncome)} />
                  <Row label="Old Regime — Total Tax" value={formatINR(taxResults.old.totalTax)} />
                  <Row label="New Regime — Taxable Income" value={formatINR(taxResults.newer.taxableIncome)} />
                  <Row label="New Regime — Total Tax" value={formatINR(taxResults.newer.totalTax)} />
                  {savings !== null && (
                    <Row label={`Estimated Savings (${recommendedRegime})`} value={formatINR(savings)} highlight />
                  )}
                  <p className="text-[10px] text-slate-400 mt-2 leading-4">
                    * Guidance only. Verify current slab rates and exemptions before filing.
                  </p>
                </>
              ) : (
                <p className="text-xs text-slate-500 italic">
                  Tax estimate not yet calculated. Complete Step 3 of the Tax Journey to see your regime comparison.
                </p>
              )}
            </PrintSection>

            {/* 4. Document Status */}
            <PrintSection title="Document Readiness" icon={BarChart3}>
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 font-display text-lg font-bold text-emerald-700">
                  {ready}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">{ready} of {documents.length} ready</p>
                  <p className="text-[11px] text-slate-500">{needed.length} still needed</p>
                </div>
              </div>

              {uploaded.length > 0 && (
                <>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1">Uploaded / Reviewed</p>
                  {uploaded.map((doc) => (
                    <div key={doc.id} className="flex items-center gap-2 py-1">
                      <StatusIcon status={doc.status} />
                      <span className="text-[11px] text-slate-700">{doc.name}</span>
                      {doc.filename && <span className="text-[10px] text-slate-400 truncate">({doc.filename})</span>}
                    </div>
                  ))}
                </>
              )}

              {needed.length > 0 && (
                <>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-amber-600 mb-1 mt-3">Still Needed</p>
                  {needed.map((doc) => (
                    <div key={doc.id} className="flex items-center gap-2 py-1">
                      <StatusIcon status={doc.status} />
                      <span className="text-[11px] text-slate-700">{doc.name}</span>
                    </div>
                  ))}
                </>
              )}

              {optional.length > 0 && (
                <>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1 mt-3">Optional</p>
                  {optional.map((doc) => (
                    <div key={doc.id} className="flex items-center gap-2 py-1">
                      <StatusIcon status={doc.status} />
                      <span className="text-[11px] text-slate-400">{doc.name}</span>
                    </div>
                  ))}
                </>
              )}
            </PrintSection>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 pt-4 mt-2">
          <p className="text-[10px] text-slate-400 leading-4">
            This summary was generated by TaxSathi for informational purposes. It does not constitute legal or tax advice.
            The official portal for income tax filing is <strong>incometax.gov.in</strong>. Always verify details with a
            qualified Chartered Accountant before filing.
          </p>
          <p className="text-[10px] text-slate-300 mt-1">Generated: {today} · Assessment Year: {profile.assessmentYear}</p>
        </div>
      </div>

      {/* ── Print-only global styles injected via a style tag ────────── */}
      <style>{`
        @media print {
          body > *:not(#tax-summary-print-container) { display: none !important; }
          #tax-summary-print-container { display: block !important; }
          .print\\:hidden { display: none !important; }
          @page { margin: 1cm; }
        }
      `}</style>
    </>
  );
}
