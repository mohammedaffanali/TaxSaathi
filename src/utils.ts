import type { ITRAnswers, ITRRecommendation, TaxInputs, TaxResult } from './types';

export function formatINR(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

export function calculateTax(inputs: TaxInputs, regime: 'old' | 'new'): TaxResult {
  const grossIncome = inputs.basicSalary + inputs.hra + inputs.otherAllowances + inputs.otherIncome;
  const deductions = regime === 'old'
    ? Math.min(inputs.section80C, 150000) + Math.min(inputs.section80D, 25000) + Math.min(inputs.homeLoanInterest, 200000) + Math.min(inputs.nps, 50000) + 50000
    : 75000;
  const taxableIncome = Math.max(grossIncome - deductions, 0);
  let estimatedTax = 0;
  if (regime === 'new') {
    const bands = [[400000, 0], [400000, 0.05], [400000, 0.10], [400000, 0.15], [400000, 0.20], [Infinity, 0.30]];
    let remaining = taxableIncome;
    for (const [band, rate] of bands) { const used = Math.min(remaining, band); estimatedTax += used * rate; remaining -= used; if (remaining <= 0) break; }
    
    // Section 87A Rebate: 100% tax rebate for taxable income up to 7 Lakhs in the New Regime
    if (taxableIncome <= 700000) {
      estimatedTax = 0;
    }
  } else {
    const bands = [[250000, 0], [250000, 0.05], [500000, 0.20], [Infinity, 0.30]];
    let remaining = taxableIncome;
    for (const [band, rate] of bands) { const used = Math.min(remaining, band); estimatedTax += used * rate; remaining -= used; if (remaining <= 0) break; }
    
    // Section 87A Rebate: 100% tax rebate for taxable income up to 5 Lakhs in the Old Regime
    if (taxableIncome <= 500000) {
      estimatedTax = 0;
    }
  }
  const cess = estimatedTax * 0.04;
  return { grossIncome, deductions, taxableIncome, estimatedTax, cess, totalTax: estimatedTax + cess };
}

export function getITRRecommendation(answers: ITRAnswers): ITRRecommendation {
  const hasBusiness = answers.incomeSources.includes('Business / Profession');
  const complex = answers.incomeSources.includes('Capital Gains') || answers.foreignAssets || answers.companyDirector || answers.unlistedShares || answers.broughtForwardLosses;
  if (hasBusiness) return { form: 'ITR-3', reason: ['Business or professional income detected', 'Applicable schedules may be required'], schedules: ['Profit & Loss', 'Balance Sheet', 'Business / Profession'] };
  if (complex) return { form: 'ITR-2', reason: ['Additional income or investment details detected', 'Capital gains or special reporting schedules may apply'], schedules: ['Capital Gains', 'Other Sources', 'Assets & Liabilities'] };
  return { form: 'ITR-1', reason: ['Salary is the primary income source', 'Simple income profile fits the basic return format'], schedules: ['Salary', 'Other Sources', 'Deductions'] };
}

export function cn(...classes: Array<string | false | null | undefined>): string { return classes.filter(Boolean).join(' '); }
