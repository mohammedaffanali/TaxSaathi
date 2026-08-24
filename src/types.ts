export type Language = 'English' | 'हिन्दी' | 'తెలుగు' | 'தமிழ்' | 'ಕನ್ನಡ' | 'বাংলা';
export type Theme = 'light' | 'dark' | 'system';
export type TaxpayerType = 'Salaried' | 'Freelancer / Professional' | 'Self-employed' | 'Professional' | 'Senior Citizen';
export type Residency = 'Resident' | 'RNOR' | 'Non-Resident';
export type DocumentStatus = 'Needed' | 'Uploaded' | 'Reviewed' | 'Optional';
export type ToastType = 'success' | 'info' | 'warning' | 'error';

export interface Profile {
  taxpayerType: TaxpayerType;
  residency: Residency;
  assessmentYear: string;
  completed: boolean;
  name?: string;
  pan?: string;
  occupation?: string;
  city?: string;
  age?: number;
}

export interface ITRAnswers {
  incomeSources: string[];
  houseProperty: string;
  incomeRange: string;
  foreignAssets: boolean;
  companyDirector: boolean;
  unlistedShares: boolean;
  agriculturalIncome: boolean;
  broughtForwardLosses: boolean;
}

export interface ITRRecommendation {
  form: string;
  reason: string[];
  schedules: string[];
}

export interface TaxInputs {
  basicSalary: number;
  hra: number;
  rentPaid: number;
  otherAllowances: number;
  otherIncome: number;
  section80C: number;
  section80D: number;
  homeLoanInterest: number;
  nps: number;
}

export interface TaxResult {
  grossIncome: number;
  deductions: number;
  taxableIncome: number;
  estimatedTax: number;
  cess: number;
  totalTax: number;
}

export interface DocumentItem {
  id: string;
  name: string;
  description: string;
  status: DocumentStatus;
  filename?: string;
}

export interface ToastItem { id: string; message: string; type: ToastType; }

export interface AppState {
  activeUserId: string;
  profile: Profile;
  workflowStep: number;
  itrAnswers: ITRAnswers;
  itrRecommendation: ITRRecommendation | null;
  taxInputs: TaxInputs;
  documents: DocumentItem[];
  language: Language;
  theme: Theme;
  lowDataMode: boolean;
  taxResults: { old: TaxResult; newer: TaxResult } | null;
  reviewComplete: boolean;
  mismatchResolved: boolean;
  onboardingCompleted: boolean;
  onboardingSkipped: boolean;
  firstLogin: boolean;
  seenFeatureIds: string[];
}
