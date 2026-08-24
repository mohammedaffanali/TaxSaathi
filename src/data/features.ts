import type { ComponentType } from 'react';
import {
  AlertTriangle, BarChart3, Bot, CalendarDays, CheckCircle2,
  FileText, Globe2, Layers, HeartPulse, Search, ShieldCheck, Sparkles, TrendingUp, Wifi, Zap
} from 'lucide-react';

export type FeatureCategory = 'TaxSathi Enhancement' | 'TaxSathi Experience' | 'Official Tax Service';

export interface TaxSathiFeature {
  id: string;
  titleKey: string;
  descriptionKey: string;
  longDescriptionKey: string;
  // Fallback strings for reference
  title: string;
  description: string;
  longDescription: string;
  category: FeatureCategory;
  isNew: boolean;
  releaseDate: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: ComponentType<any>;
  slideIndex: number;
}

export const featureRegistry: TaxSathiFeature[] = [
  {
    id: 'tax-readiness-journey',
    titleKey: 'features.taxReadinessJourney.title',
    descriptionKey: 'features.taxReadinessJourney.description',
    longDescriptionKey: 'features.taxReadinessJourney.longDescription',
    title: 'Complete Tax Readiness Journey',
    description: 'A guided step-by-step workflow from profile setup to filing readiness.',
    longDescription:
      'TaxSathi brings important preparation steps together into one guided journey: Profile → ITR Selection → Tax Estimate → Documents → Review. Instead of navigating through separate tax services, TaxSathi helps you move step by step toward being tax-ready.',
    category: 'TaxSathi Enhancement',
    isNew: true,
    releaseDate: '2026-08-24',
    icon: Zap,
    slideIndex: 0,
  },
  {
    id: 'tax-error-decoder',
    titleKey: 'features.taxErrorDecoder.title',
    descriptionKey: 'features.taxErrorDecoder.description',
    longDescriptionKey: 'features.taxErrorDecoder.longDescription',
    title: 'Tax Error Decoder',
    description: 'Understand difficult tax portal messages and review guided next steps.',
    longDescription:
      'When an Income Tax portal message is difficult to understand, TaxSathi can explain the likely meaning and suggest what to check next. TaxSathi adds a plain-language interpretation and a guided resolution experience using cautious, informational language.',
    category: 'TaxSathi Enhancement',
    isNew: true,
    releaseDate: '2026-08-24',
    icon: AlertTriangle,
    slideIndex: 1,
  },
  {
    id: 'deduction-discovery',
    titleKey: 'features.deductionDiscovery.title',
    descriptionKey: 'features.deductionDiscovery.description',
    longDescriptionKey: 'features.deductionDiscovery.longDescription',
    title: 'Proactive Deduction Discovery',
    description: 'Find deductions you may be missing through simple guided questions.',
    longDescription:
      'You shouldn\'t need to know every tax section before you begin. TaxSathi asks simple questions and highlights deductions or exemptions you may need to review — from health insurance to NPS contributions. Always uses "may be eligible" language — never guarantees outcomes.',
    category: 'TaxSathi Enhancement',
    isNew: true,
    releaseDate: '2026-08-24',
    icon: Search,
    slideIndex: 2,
  },
  {
    id: 'tax-trend-analysis',
    titleKey: 'features.taxTrendAnalysis.title',
    descriptionKey: 'features.taxTrendAnalysis.description',
    longDescriptionKey: 'features.taxTrendAnalysis.longDescription',
    title: 'Personal Tax Trend Analysis',
    description: 'See how your tax situation is changing year over year.',
    longDescription:
      'TaxSathi can turn your available tax information into simple year-over-year insights. See what is changing in your tax situation — income growth, deduction changes, estimated tax movement — instead of looking at isolated numbers.',
    category: 'TaxSathi Experience',
    isNew: true,
    releaseDate: '2026-08-24',
    icon: TrendingUp,
    slideIndex: 3,
  },
  {
    id: 'tax-assistant',
    titleKey: 'features.taxAssistant.title',
    descriptionKey: 'features.taxAssistant.description',
    longDescriptionKey: 'features.taxAssistant.longDescription',
    title: 'Tax Assistant',
    description: 'Ask tax questions in plain language and get informational guidance.',
    longDescription:
      'Ask TaxSathi questions in plain language. From "Which ITR should I file?" to "What does Section 80C mean?" — TaxSathi provides informational guidance. Not a certified tax professional or legal adviser. Always verify important decisions against current rules and official sources.',
    category: 'TaxSathi Experience',
    isNew: false,
    releaseDate: '2026-08-01',
    icon: Bot,
    slideIndex: 4,
  },
  {
    id: 'document-readiness',
    titleKey: 'features.documentReadiness.title',
    descriptionKey: 'features.documentReadiness.description',
    longDescriptionKey: 'features.documentReadiness.longDescription',
    title: 'Pre-Filing Document Readiness',
    description: 'Know exactly which documents to collect before you start filing.',
    longDescription:
      'TaxSathi helps you identify documents and preparation tasks before you start filing — Form 16, bank-interest statements, investment proofs, AIS review, home-loan certificate, and more. Prepare first. File with confidence.',
    category: 'TaxSathi Enhancement',
    isNew: false,
    releaseDate: '2026-08-01',
    icon: FileText,
    slideIndex: 5,
  },
  {
    id: 'low-data-experience',
    titleKey: 'features.lowDataExperience.title',
    descriptionKey: 'features.lowDataExperience.description',
    longDescriptionKey: 'features.lowDataExperience.longDescription',
    title: 'Low-Data Experience',
    description: 'Core tools remain useful even on weak or temporarily unavailable connections.',
    longDescription:
      'TaxSathi is designed so supported core tools remain useful when the connection is weak or temporarily unavailable. Online: full experience. Weak connection: Low Data Mode. Offline: supported cached tools only. Does not claim offline filing or offline access to live government records.',
    category: 'TaxSathi Enhancement',
    isNew: false,
    releaseDate: '2026-08-01',
    icon: Wifi,
    slideIndex: 6,
  },
  {
    id: 'unified-workspace',
    titleKey: 'features.unifiedWorkspace.title',
    descriptionKey: 'features.unifiedWorkspace.description',
    longDescriptionKey: 'features.unifiedWorkspace.longDescription',
    title: 'Unified Tax Workspace',
    description: 'All preparation tools, guidance, and insights in one connected place.',
    longDescription:
      'TaxSathi brings preparation tools, guidance, and insights together so you do not have to jump between multiple places. Tax Journey, Deduction Finder, Error Decoder, Tax Insights, Tax Assistant, Document Readiness, Tax Calendar, and AIS/26AS Review — all connected.',
    category: 'TaxSathi Enhancement',
    isNew: false,
    releaseDate: '2026-08-01',
    icon: Layers,
    slideIndex: 7,
  },
  // ─── SIMULATED NEW FEATURE (Prompt Requirement #12) ───────────────
  {
    id: 'tax-health-score',
    titleKey: 'features.taxHealthScore.title',
    descriptionKey: 'features.taxHealthScore.description',
    longDescriptionKey: 'features.taxHealthScore.longDescription',
    title: 'Tax Health Score & Compliance Monitor',
    description: 'Real-time assessment of your tax readiness, document completeness, and reconciliation status.',
    longDescription:
      'The Tax Health Score monitors your pre-filing status across 5 key dimensions: AIS reconciliation, document availability, regime optimization, deduction accuracy, and deadline readiness.',
    category: 'TaxSathi Enhancement',
    isNew: true,
    releaseDate: '2026-08-25',
    icon: HeartPulse,
    slideIndex: 8,
  },
];

export function getNewFeatures(seenIds: string[]): TaxSathiFeature[] {
  return featureRegistry.filter((f) => f.isNew && !seenIds.includes(f.id));
}
