import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { calculateTax } from '@/utils';
import { getTaxpayerData, calculateTaxReadiness, demoTaxpayers, type TaxpayerDataset, type AISMismatchItem, type YoYComparison } from '@/data/mockData';
import type { AppState, ITRAnswers, Language, Profile, TaxInputs, Theme, ToastItem, ToastType, DocumentItem } from '@/types';

const defaultUser = getTaxpayerData('demo-arjun-001');

const initialState: AppState = {
  activeUserId: 'demo-arjun-001',
  profile: {
    taxpayerType: defaultUser.profile.employmentType,
    residency: defaultUser.profile.residency,
    assessmentYear: defaultUser.profile.assessmentYear,
    completed: true,
    name: defaultUser.profile.name,
    pan: defaultUser.profile.pan,
    occupation: defaultUser.profile.occupation,
    city: defaultUser.profile.city,
    age: defaultUser.profile.age,
  },
  workflowStep: 1,
  itrAnswers: defaultUser.itrAnswers,
  itrRecommendation: null,
  taxInputs: defaultUser.taxInputs,
  documents: defaultUser.documents,
  language: 'English',
  theme: 'light',
  lowDataMode: false,
  taxResults: null,
  reviewComplete: false,
  mismatchResolved: false,
  onboardingCompleted: false,
  onboardingSkipped: false,
  firstLogin: false,
  seenFeatureIds: [],
};

interface AppContextValue extends AppState {
  onlineStatus: boolean;
  notifications: ToastItem[];
  currentDataset: TaxpayerDataset;
  taxReadiness: ReturnType<typeof calculateTaxReadiness>;
  activeMismatch: AISMismatchItem | null;
  yoy: YoYComparison;
  setActiveUser: (userId: string) => void;
  resolveMismatch: () => void;
  resetDemoData: () => void;
  setProfile: (profile: Partial<Profile>) => void;
  setWorkflowStep: (step: number) => void;
  setITRAnswers: (answers: Partial<ITRAnswers>) => void;
  setTaxInputs: (inputs: Partial<TaxInputs>) => void;
  addDocument: (id: string, filename: string) => void;
  removeDocument: (id: string) => void;
  setLanguage: (language: Language) => void;
  setTheme: (theme: Theme) => void;
  setLowDataMode: (value: boolean) => void;
  calculate: () => void;
  setReviewComplete: (value: boolean) => void;
  completeOnboarding: () => void;
  skipOnboarding: () => void;
  markFirstLogin: () => void;
  markFeatureSeen: (id: string) => void;
  toast: (message: string, type?: ToastType) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function resolveTheme(theme: Theme): 'dark' | 'light' {
  if (theme === 'dark') return 'dark';
  if (theme === 'light') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme) {
  const resolved = resolveTheme(theme);
  document.documentElement.classList.toggle('dark', resolved === 'dark');
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem('taxsathi-state') || localStorage.getItem('taxsaathi-state');
      const parsed = saved ? JSON.parse(saved) : {};
      return { ...initialState, ...parsed };
    } catch { return initialState; }
  });
  const [notifications, setNotifications] = useState<ToastItem[]>([]);
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    localStorage.setItem('taxsathi-state', JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => {
      setOnline(false);
      setNotifications((n) => [...n, { id: String(Date.now()), message: "You're offline — core tools still work.", type: 'warning' }]);
    };
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);

  useEffect(() => { document.documentElement.classList.toggle('low-data', state.lowDataMode); }, [state.lowDataMode]);

  useEffect(() => {
    applyTheme(state.theme);
    if (state.theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const handler = () => applyTheme('system');
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
  }, [state.theme]);

  // Derived current taxpayer dataset
  const currentDataset = useMemo(() => {
    const data = getTaxpayerData(state.activeUserId);
    return {
      ...data,
      documents: state.documents,
      taxInputs: state.taxInputs,
      itrAnswers: state.itrAnswers,
    };
  }, [state.activeUserId, state.documents, state.taxInputs, state.itrAnswers]);

  // Active AIS mismatch
  const activeMismatch = useMemo<AISMismatchItem | null>(() => {
    if (state.mismatchResolved) return null;
    return currentDataset.mismatch;
  }, [state.mismatchResolved, currentDataset.mismatch]);

  // Calculated Tax Readiness score
  const taxReadiness = useMemo(() => {
    return calculateTaxReadiness({
      ...currentDataset,
      mismatch: activeMismatch,
    });
  }, [currentDataset, activeMismatch]);

  const value = useMemo<AppContextValue>(() => ({
    ...state,
    onlineStatus: online,
    notifications,
    currentDataset,
    taxReadiness,
    activeMismatch,
    yoy: currentDataset.yoy,

    setActiveUser: (userId: string) => {
      const newUser = getTaxpayerData(userId);
      setState((s) => ({
        ...s,
        activeUserId: userId,
        profile: {
          taxpayerType: newUser.profile.employmentType,
          residency: newUser.profile.residency,
          assessmentYear: newUser.profile.assessmentYear,
          completed: true,
          name: newUser.profile.name,
          pan: newUser.profile.pan,
          occupation: newUser.profile.occupation,
          city: newUser.profile.city,
          age: newUser.profile.age,
        },
        taxInputs: newUser.taxInputs,
        itrAnswers: newUser.itrAnswers,
        documents: newUser.documents,
        taxResults: null,
        mismatchResolved: false,
        reviewComplete: false,
      }));
    },

    resolveMismatch: () => {
      setState((s) => ({ ...s, mismatchResolved: true }));
    },

    resetDemoData: () => {
      setState(initialState);
      localStorage.removeItem('taxsathi-state');
      localStorage.removeItem('taxsaathi-state');
    },

    setProfile: (profile) => setState((s) => ({ ...s, profile: { ...s.profile, ...profile } })),
    setWorkflowStep: (workflowStep) => setState((s) => ({ ...s, workflowStep })),
    setITRAnswers: (answers) => setState((s) => ({ ...s, itrAnswers: { ...s.itrAnswers, ...answers } })),
    setTaxInputs: (inputs) => setState((s) => ({ ...s, taxInputs: { ...s.taxInputs, ...inputs }, taxResults: null })),
    addDocument: (id, filename) => setState((s) => ({ ...s, documents: s.documents.map((d) => d.id === id ? { ...d, filename, status: 'Uploaded' } : d) })),
    removeDocument: (id) => setState((s) => ({ ...s, documents: s.documents.map((d) => d.id === id ? { ...d, filename: undefined, status: 'Needed' } : d) })),
    setLanguage: (language) => setState((s) => ({ ...s, language })),
    setTheme: (theme) => setState((s) => ({ ...s, theme })),
    setLowDataMode: (lowDataMode) => setState((s) => ({ ...s, lowDataMode })),
    calculate: () => setState((s) => ({ ...s, taxResults: { old: calculateTax(s.taxInputs, 'old'), newer: calculateTax(s.taxInputs, 'new') } })),
    setReviewComplete: (reviewComplete) => setState((s) => ({ ...s, reviewComplete })),
    completeOnboarding: () => setState((s) => ({ ...s, onboardingCompleted: true, onboardingSkipped: false, firstLogin: false })),
    skipOnboarding: () => setState((s) => ({ ...s, onboardingSkipped: true, firstLogin: false })),
    markFirstLogin: () => setState((s) => ({ ...s, firstLogin: true })),
    markFeatureSeen: (id) => setState((s) => ({ ...s, seenFeatureIds: s.seenFeatureIds.includes(id) ? s.seenFeatureIds : [...s.seenFeatureIds, id] })),
    toast: (message, type = 'success') => {
      const id = String(Date.now());
      setNotifications((n) => [...n, { id, message, type }]);
      window.setTimeout(() => setNotifications((n) => n.filter((item) => item.id !== id)), 3200);
    },
  }), [state, notifications, online, currentDataset, taxReadiness, activeMismatch]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
