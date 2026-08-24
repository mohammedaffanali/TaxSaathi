import type { DocumentItem, ITRAnswers, TaxInputs } from './types';

export const demoUser = { name: 'Aditi Sharma', pan: 'ABCDE1234F', assessmentYear: 'AY 2026–27' };

export const defaultAnswers: ITRAnswers = {
  incomeSources: ['Salary'], houseProperty: 'None', incomeRange: '₹10–20 lakh',
  foreignAssets: false, companyDirector: false, unlistedShares: false, agriculturalIncome: false, broughtForwardLosses: false,
};

export const defaultTaxInputs: TaxInputs = {
  basicSalary: 1200000, hra: 180000, rentPaid: 120000, otherAllowances: 60000, otherIncome: 120000,
  section80C: 150000, section80D: 25000, homeLoanInterest: 0, nps: 50000,
};

export const defaultDocuments: DocumentItem[] = [
  { id: 'form16', name: 'Form 16', description: 'Salary and TDS certificate from your employer', status: 'Reviewed', filename: 'Form16_Aditi_2025.pdf' },
  { id: 'ais', name: 'Annual Information Statement', description: 'Income and tax information reported to the department', status: 'Needed' },
  { id: '26as', name: 'Form 26AS', description: 'Consolidated tax credit statement', status: 'Needed' },
  { id: 'bank', name: 'Bank Interest Statement', description: 'Interest earned from savings and deposits', status: 'Uploaded', filename: 'bank-interest.pdf' },
  { id: 'investments', name: 'Investment Proofs', description: '80C and 80D deduction documents', status: 'Reviewed', filename: 'investment-proofs.zip' },
  { id: 'home-loan', name: 'Home Loan Certificate', description: 'Interest and principal repayment certificate', status: 'Optional' },
  { id: 'business', name: 'Business Records', description: 'Books, invoices and expense records', status: 'Optional' },
];

export const glossaryTerms = [
  { term: 'AIS', category: 'Statements', short: 'Annual Information Statement', explanation: 'A detailed view of financial information reported about you by banks, employers and other institutions. Review it before filing to spot mismatches.' },
  { term: 'Form 26AS', category: 'Statements', short: 'Tax credit statement', explanation: 'A consolidated statement showing tax deducted or collected against your PAN, including TDS and advance tax payments.' },
  { term: 'TDS', category: 'Basics', short: 'Tax Deducted at Source', explanation: 'Tax collected by the payer before making certain payments, such as salary, interest or professional fees.' },
  { term: 'ITR', category: 'Filing', short: 'Income Tax Return', explanation: 'The form used to report your income, deductions and taxes paid to the Income Tax Department.' },
  { term: 'PAN', category: 'Basics', short: 'Permanent Account Number', explanation: 'A unique ten-character identifier used to link your tax and financial transactions.' },
  { term: 'TAN', category: 'Basics', short: 'Tax Deduction Account Number', explanation: 'A unique number required by organisations responsible for deducting or collecting tax.' },
  { term: 'Section 80C', category: 'Deductions', short: 'Investment deduction', explanation: 'A deduction for eligible investments and payments, subject to the applicable annual limit.' },
  { term: 'Section 80D', category: 'Deductions', short: 'Health insurance deduction', explanation: 'A deduction for eligible health insurance premiums and certain medical expenses.' },
  { term: 'Capital Gains', category: 'Income', short: 'Profit on asset sale', explanation: 'Income that arises when you sell an asset such as shares, mutual funds or property for a profit.' },
  { term: 'Advance Tax', category: 'Payments', short: 'Tax paid in instalments', explanation: 'Income tax paid during the year in instalments when your estimated tax liability crosses the applicable threshold.' },
  { term: 'Standard Deduction', category: 'Deductions', short: 'Flat salary deduction', explanation: 'A flat deduction available to eligible salaried individuals and pensioners under applicable rules.' },
  { term: 'Taxable Income', category: 'Basics', short: 'Income after deductions', explanation: 'The portion of your total income on which tax is calculated after applicable exemptions and deductions.' },
];

export const deadlines = [
  { date: '15 Jun', title: 'Advance Tax — 1st instalment', type: 'Advance Tax', detail: 'Pay up to 15% of your estimated annual tax.' },
  { date: '15 Sep', title: 'Advance Tax — 2nd instalment', type: 'Advance Tax', detail: 'Cumulative payment should reach 45% of estimated tax.' },
  { date: '15 Dec', title: 'Advance Tax — 3rd instalment', type: 'Advance Tax', detail: 'Cumulative payment should reach 75% of estimated tax.' },
  { date: '31 Dec', title: 'ITR filing — common deadline', type: 'ITR Filing', detail: 'Typical due date for individuals not requiring audit, subject to official notification.' },
  { date: '15 Mar', title: 'Advance Tax — final instalment', type: 'Advance Tax', detail: 'Cumulative payment should reach 100% of estimated tax.' },
];
