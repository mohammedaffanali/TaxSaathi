import type { DocumentItem, ITRAnswers, TaxInputs } from '../types';

export interface TaxpayerProfile {
  id: string;
  name: string;
  age: number;
  occupation: string;
  city: string;
  employmentType: 'Salaried' | 'Self-employed' | 'Professional';
  residency: 'Resident' | 'RNOR' | 'Non-Resident';
  pan: string;
  assessmentYear: string;
}

export interface IncomeBreakdown {
  salary: number;
  bankInterest: number;
  dividend: number;
  otherIncome: number;
  rentalIncome: number;
  capitalGains: number;
  totalGrossIncome: number;
}

export interface AISMismatchItem {
  id: string;
  category: string;
  source: string;
  reportedAmount: number;
  recordedAmount: number;
  difference: number;
  status: 'Action Required' | 'Resolved';
  description: string;
  whyItMatters: string;
  whatToCheck: string[];
  recommendedActions: string[];
}

export interface YoYComparison {
  previousYear: string;
  currentYear: string;
  previousIncome: number;
  currentIncome: number;
  previousDeductions: number;
  currentDeductions: number;
  previousTDS: number;
  currentTDS: number;
  previousTax: number;
  currentTax: number;
  incomeChangePct: number;
  taxChangePct: number;
}

export interface DeductionOpportunity {
  id: string;
  section: string;
  title: string;
  circumstance: string;
  userAmount: number;
  maxLimit: number;
  potentialBenefit: string;
  caveat: string;
  reviewAction: string;
}

export interface AppNotification {
  id: string;
  type: 'new-feature' | 'action-required' | 'warning' | 'reminder' | 'insight' | 'success';
  title: string;
  message: string;
  timeAgo: string;
  actionText?: string;
  actionRoute?: string;
  read?: boolean;
}

export interface TaxpayerDataset {
  profile: TaxpayerProfile;
  income: IncomeBreakdown;
  mismatch: AISMismatchItem | null;
  documents: DocumentItem[];
  yoy: YoYComparison;
  deductionOpportunities: DeductionOpportunity[];
  taxInputs: TaxInputs;
  itrAnswers: ITRAnswers;
  notifications: AppNotification[];
}

// ─── 1. PRIMARY CANONICAL DEMO CITIZEN: Rahul Sharma ─────────────────────────────
const rahulSharmaData: TaxpayerDataset = {
  profile: {
    id: 'demo-rahul-001',
    name: 'Rahul Sharma',
    age: 29,
    occupation: 'Software Engineer',
    city: 'Bengaluru',
    employmentType: 'Salaried',
    residency: 'Resident',
    pan: 'ABCDE1234F',
    assessmentYear: 'AY 2026–27',
  },
  income: {
    salary: 840000,
    bankInterest: 18500,
    dividend: 5000,
    otherIncome: 0,
    rentalIncome: 0,
    capitalGains: 0,
    totalGrossIncome: 863500,
  },
  mismatch: {
    id: 'ais-mismatch-interest-01',
    category: 'Interest Income',
    source: 'HDFC Bank Savings A/c (••••4821)',
    reportedAmount: 18500,
    recordedAmount: 15500,
    difference: 3000,
    status: 'Action Required',
    description: 'Interest income reported in AIS (₹18,500) differs from the amount currently recorded in TaxSaathi (₹15,500).',
    whyItMatters: 'Tax authorities receive AIS reports directly from banks. Discrepancies should be reconciled before filing to avoid automated notice flags.',
    whatToCheck: [
      'Download your full annual bank account interest statement from online banking.',
      'Check if interest from fixed deposits or recurring deposits was credited near fiscal year end.',
      'Verify Form 26AS tax credit records for TDS deducted under Section 194A.',
    ],
    recommendedActions: [
      'Update recorded interest figure in TaxSaathi to match AIS statement.',
      'Submit feedback on the official portal if bank reported incorrect figures.',
    ],
  },
  documents: [
    { id: 'form16', name: 'Form 16', description: 'Salary and TDS certificate from employer', status: 'Reviewed', filename: 'Form16_RahulSharma_2025-26.pdf' },
    { id: '26as', name: 'Form 26AS', description: 'Consolidated tax credit statement from department', status: 'Reviewed', filename: 'Form26AS_AY2026-27.pdf' },
    { id: 'ais', name: 'Annual Information Statement (AIS)', description: 'Financial transactions reported by institutions', status: 'Needed' },
    { id: 'investments', name: 'Investment Proofs (80C & 80D)', description: 'ELSS, PPF and health insurance premium receipts', status: 'Reviewed', filename: '80C_80D_Receipts.zip' },
    { id: 'bank', name: 'Bank Interest Certificate', description: 'Interest statement from savings and FDs', status: 'Reviewed', filename: 'HDFC_InterestCert_FY25.pdf' },
    { id: 'home-loan', name: 'Home Loan Interest Certificate', description: 'Principal & interest breakdown from lender', status: 'Reviewed', filename: 'HomeLoan_InterestCert.pdf' },
    { id: 'donation', name: 'Donation Receipts (80G)', description: 'Eligible charitable organization receipts', status: 'Optional' },
  ],
  yoy: {
    previousYear: 'AY 2025–26',
    currentYear: 'AY 2026–27',
    previousIncome: 760000,
    currentIncome: 863500,
    previousDeductions: 160000,
    currentDeductions: 185000,
    previousTDS: 62000,
    currentTDS: 72000,
    previousTax: 58000,
    currentTax: 42500,
    incomeChangePct: 13.6,
    taxChangePct: -26.7,
  },
  deductionOpportunities: [
    {
      id: 'deduct-80d',
      section: 'Section 80D',
      title: 'Health Insurance Premium',
      circumstance: 'Active medical insurance policy for self & spouse (₹24,000 premium paid)',
      userAmount: 24000,
      maxLimit: 25000,
      potentialBenefit: 'May reduce taxable income by up to ₹24,000 under Old Regime.',
      caveat: 'Only applicable if opting for the Old Tax Regime. Standard New Regime does not allow 80D.',
      reviewAction: 'Verify insurance premium receipt',
    },
    {
      id: 'deduct-nps',
      section: 'Section 80CCD(1B)',
      title: 'National Pension System (NPS)',
      circumstance: 'Voluntary Tier-1 NPS contribution (₹50,000 deposited)',
      userAmount: 50000,
      maxLimit: 50000,
      potentialBenefit: 'Additional deduction over and above the ₹1.5L limit of 80C.',
      caveat: 'Exclusive to Tier-1 NPS account under Old Tax Regime.',
      reviewAction: 'Review NPS PRAN statement',
    },
    {
      id: 'deduct-24b',
      section: 'Section 24(b)',
      title: 'Home Loan Interest',
      circumstance: 'Self-occupied property housing loan (₹1,75,000 interest paid)',
      userAmount: 175000,
      maxLimit: 200000,
      potentialBenefit: 'Up to ₹2,00,000 deduction on home loan interest.',
      caveat: 'Requires provisional interest certificate from bank.',
      reviewAction: 'Upload Home Loan Certificate',
    },
  ],
  taxInputs: {
    basicSalary: 1240000,
    hra: 180000,
    rentPaid: 144000,
    otherAllowances: 60000,
    otherIncome: 58500,
    section80C: 150000,
    section80D: 24000,
    homeLoanInterest: 175000,
    nps: 50000,
  },
  itrAnswers: {
    incomeSources: ['Salary', 'Capital Gains'],
    houseProperty: 'One property',
    incomeRange: '₹10–20 lakh',
    foreignAssets: false,
    companyDirector: false,
    unlistedShares: false,
    agriculturalIncome: false,
    broughtForwardLosses: false,
  },
  notifications: [
    {
      id: 'notif-1',
      type: 'warning',
      title: 'Potential AIS mismatch detected',
      message: 'Interest income reported in AIS (₹38,500) differs from TaxSathi record (₹35,500).',
      timeAgo: '10 mins ago',
      actionText: 'Review Mismatch',
      actionRoute: '/ais',
    },
    {
      id: 'notif-2',
      type: 'reminder',
      title: 'Home Loan Certificate pending',
      message: 'Upload your home loan interest certificate to verify Section 24(b) claim.',
      timeAgo: '1 hour ago',
      actionText: 'Manage Documents',
      actionRoute: '/documents',
    },
    {
      id: 'notif-3',
      type: 'insight',
      title: 'Regime Comparison Ready',
      message: 'New Regime estimates ₹21,000 lower tax liability for your current profile.',
      timeAgo: '3 hours ago',
      actionText: 'View Calculator',
      actionRoute: '/calculator',
    },
  ],
};

// ─── 2. SECOND DEMO USER: Priya Sharma ─────────────────────────────
const priyaData: TaxpayerDataset = {
  profile: {
    id: 'demo-priya-002',
    name: 'Priya Sharma',
    age: 36,
    occupation: 'Freelance Designer',
    city: 'Bengaluru',
    employmentType: 'Self-employed',
    residency: 'Resident',
    pan: 'PRYPS9876K',
    assessmentYear: 'AY 2026–27',
  },
  income: {
    salary: 0,
    bankInterest: 22000,
    dividend: 15000,
    otherIncome: 1850000, // Professional fees
    rentalIncome: 0,
    capitalGains: 45000,
    totalGrossIncome: 1932000,
  },
  mismatch: null,
  documents: [
    { id: 'form16', name: 'Form 16A (TDS Certificates)', description: 'TDS deducted by clients under 194J/194C', status: 'Reviewed', filename: 'Client_Form16A_Combined.pdf' },
    { id: '26as', name: 'Form 26AS', description: 'Tax credit statement for professional fees', status: 'Reviewed', filename: 'Form26AS_Priya.pdf' },
    { id: 'ais', name: 'Annual Information Statement (AIS)', description: 'Gross professional receipts reported', status: 'Reviewed', filename: 'AIS_Priya_FY25.pdf' },
    { id: 'investments', name: 'Investment Proofs', description: '80C mutual funds and PPF', status: 'Needed' },
    { id: 'bank', name: 'Bank Account Statements', description: 'Primary business savings account', status: 'Uploaded', filename: 'ICICI_Business_Statement.pdf' },
    { id: 'home-loan', name: 'Home Loan Certificate', description: 'Not applicable', status: 'Optional' },
    { id: 'business', name: 'Books of Accounts / Receipts', description: 'Invoices & presumptive income calculation under 44ADA', status: 'Needed' },
  ],
  yoy: {
    previousYear: 'AY 2025–26',
    currentYear: 'AY 2026–27',
    previousIncome: 1520000,
    currentIncome: 1932000,
    previousDeductions: 150000,
    currentDeductions: 150000,
    previousTDS: 152000,
    currentTDS: 193200,
    previousTax: 125000,
    currentTax: 148000,
    incomeChangePct: 27.1,
    taxChangePct: 18.4,
  },
  deductionOpportunities: [
    {
      id: 'deduct-44ada',
      section: 'Section 44ADA',
      title: 'Presumptive Taxation for Professionals',
      circumstance: 'Professional gross receipts below ₹75 lakh threshold',
      userAmount: 925000,
      maxLimit: 3750000,
      potentialBenefit: 'Declare 50% of gross receipts as net taxable income without detailed audit.',
      caveat: 'Must be maintained for minimum 5 consecutive assessment years.',
      reviewAction: 'Review 44ADA calculation',
    },
  ],
  taxInputs: {
    basicSalary: 0,
    hra: 0,
    rentPaid: 180000,
    otherAllowances: 0,
    otherIncome: 1932000,
    section80C: 150000,
    section80D: 15000,
    homeLoanInterest: 0,
    nps: 0,
  },
  itrAnswers: {
    incomeSources: ['Business / Profession', 'Capital Gains'],
    houseProperty: 'None',
    incomeRange: '₹10–20 lakh',
    foreignAssets: false,
    companyDirector: false,
    unlistedShares: false,
    agriculturalIncome: false,
    broughtForwardLosses: false,
  },
  notifications: [
    {
      id: 'notif-p1',
      type: 'insight',
      title: 'Presumptive Scheme Recommended',
      message: 'ITR-4 under Section 44ADA simplifies filing for freelance design services.',
      timeAgo: '2 hours ago',
      actionText: 'View ITR Finder',
      actionRoute: '/itr-finder',
    },
  ],
};

// ─── 3. THIRD DEMO USER: Rahul Verma ──────────────────────────────
const rahulData: TaxpayerDataset = {
  profile: {
    id: 'demo-rahul-003',
    name: 'Rahul Verma',
    age: 42,
    occupation: 'Consultant',
    city: 'Pune',
    employmentType: 'Professional',
    residency: 'Resident',
    pan: 'RHLPV4321M',
    assessmentYear: 'AY 2026–27',
  },
  income: {
    salary: 0,
    bankInterest: 48000,
    dividend: 25000,
    otherIncome: 2800000,
    rentalIncome: 240000,
    capitalGains: 115000,
    totalGrossIncome: 3228000,
  },
  mismatch: null,
  documents: [
    { id: 'form16', name: 'Form 16A (TDS Certificates)', description: 'TDS deducted on consulting fees', status: 'Reviewed', filename: 'Consulting_Form16A.pdf' },
    { id: '26as', name: 'Form 26AS', description: 'Tax credit statement', status: 'Reviewed', filename: '26AS_Rahul.pdf' },
    { id: 'ais', name: 'Annual Information Statement (AIS)', description: 'High value financial transactions', status: 'Reviewed', filename: 'AIS_Rahul.pdf' },
    { id: 'investments', name: 'Investment Proofs', description: '80C, 80D, 80G proofs', status: 'Reviewed', filename: 'Investments_Rahul.zip' },
    { id: 'bank', name: 'Bank Certificates', description: 'FD and savings interest certificates', status: 'Reviewed', filename: 'Bank_Cert_Rahul.pdf' },
    { id: 'home-loan', name: 'Rental Agreement & Receipts', description: 'Tenant rent agreement for house property', status: 'Reviewed', filename: 'Rent_Agreement.pdf' },
    { id: 'business', name: 'Capital Gains Schedule', description: 'Mutual fund LTCG statement', status: 'Needed' },
  ],
  yoy: {
    previousYear: 'AY 2025–26',
    currentYear: 'AY 2026–27',
    previousIncome: 2850000,
    currentIncome: 3228000,
    previousDeductions: 220000,
    currentDeductions: 220000,
    previousTDS: 285000,
    currentTDS: 322800,
    previousTax: 345000,
    currentTax: 398000,
    incomeChangePct: 13.2,
    taxChangePct: 15.3,
  },
  deductionOpportunities: [],
  taxInputs: {
    basicSalary: 0,
    hra: 0,
    rentPaid: 0,
    otherAllowances: 0,
    otherIncome: 3228000,
    section80C: 150000,
    section80D: 25000,
    homeLoanInterest: 0,
    nps: 50000,
  },
  itrAnswers: {
    incomeSources: ['Business / Profession', 'House Property', 'Capital Gains'],
    houseProperty: 'One property',
    incomeRange: '₹20–50 lakh',
    foreignAssets: false,
    companyDirector: false,
    unlistedShares: false,
    agriculturalIncome: false,
    broughtForwardLosses: true,
  },
  notifications: [
    {
      id: 'notif-r1',
      type: 'action-required',
      title: 'Advance Tax Due Reminder',
      message: 'Ensure 4th instalment of Advance Tax is deposited before March 15th.',
      timeAgo: '1 day ago',
      actionText: 'View Tax Calendar',
      actionRoute: '/tax-calendar',
    },
  ],
};

// ─── Central Mock Registry ─────────────────────────────────────────
export const demoTaxpayers: TaxpayerDataset[] = [rahulSharmaData, priyaData, rahulData];

export function getTaxpayerData(userId: string): TaxpayerDataset {
  return demoTaxpayers.find((t) => t.profile.id === userId) || rahulSharmaData;
}

/** Calculate Tax Readiness score dynamically based on dataset state */
export function calculateTaxReadiness(dataset: TaxpayerDataset): {
  score: number;
  readyCount: number;
  totalCount: number;
  completedTasks: string[];
  pendingTasks: string[];
} {
  const docsReady = dataset.documents.filter((d) => d.status === 'Uploaded' || d.status === 'Reviewed').length;
  const docsTotal = dataset.documents.length;
  const hasMismatch = dataset.mismatch && dataset.mismatch.status === 'Action Required';

  const completedTasks: string[] = ['Profile details saved', 'ITR recommendation generated'];
  const pendingTasks: string[] = [];

  if (docsReady >= 4) completedTasks.push('Core tax documents collected');
  else pendingTasks.push('Collect required tax documents');

  if (!hasMismatch) completedTasks.push('AIS records reconciled');
  else pendingTasks.push('Review reported AIS interest mismatch');

  completedTasks.push('Tax regime comparison calculated');

  // Weighted calculation out of 100
  let score = 40; // baseline for profile & ITR setup
  score += Math.round((docsReady / docsTotal) * 40);
  if (!hasMismatch) score += 20;

  return {
    score: Math.min(score, 100),
    readyCount: docsReady,
    totalCount: docsTotal,
    completedTasks,
    pendingTasks,
  };
}
