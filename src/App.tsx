import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Toasts } from '@/components/ui';
import { AppProvider } from '@/context/AppContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import {
  Home, Dashboard, Workflow, ITRFinder, CalculatorPage, DocumentsPage, AIS,
  Assistant, Glossary, ErrorDecoder, RefundTracker, TaxCalendar, Deductions,
  AdvanceTax, TDSMismatch, Comparison, Settings, NotFound,
  VerifyPanPage, LinkAadhaarPage, InstantEPanPage, KnowTanPage, EPayTaxPage,
  SchemaValidatorPage, RectificationPage, EProceedingsPage, ServicesPage,
} from '@/pages';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { WhatTaxSaathiAddsPage } from '@/pages/WhatTaxSaathiAddsPage';
import { ServicesDirectoryPage } from '@/pages/ServicesDirectoryPage';
import { TaxHealthScorePage } from '@/pages/TaxHealthScorePage';
import { OnboardingWelcome } from '@/components/OnboardingCarousel';

/** Require authentication — redirect to /login if not signed in */
function Protected({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

/** Show onboarding to first-time users; redirect returning users to dashboard */
function OnboardingGate() {
  const { isAuthenticated } = useAuth();
  const { firstLogin, onboardingCompleted, onboardingSkipped } = useApp();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  // If onboarding already done / skipped, go straight to dashboard
  if (onboardingCompleted || onboardingSkipped || !firstLogin) {
    return <Navigate to="/dashboard" replace />;
  }
  return <OnboardingWelcome />;
}

function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Onboarding — shown once after registration */}
        <Route path="/onboarding" element={<OnboardingGate />} />

        {/* Discovery page — accessible from nav/dashboard */}
        <Route path="/what-taxsaathi-adds" element={<Protected><WhatTaxSaathiAddsPage /></Protected>} />
        <Route path="/tax-health-score" element={<Protected><TaxHealthScorePage /></Protected>} />

        {/* Core protected pages */}
        <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
        <Route path="/services" element={<Protected><ServicesPage /></Protected>} />
        <Route path="/services-directory" element={<Protected><ServicesDirectoryPage /></Protected>} />
        <Route path="/workflow" element={<Protected><Workflow step={1} /></Protected>} />
        <Route path="/workflow/profile" element={<Protected><Workflow step={1} /></Protected>} />
        <Route path="/workflow/itr" element={<Protected><Workflow step={2} /></Protected>} />
        <Route path="/workflow/tax" element={<Protected><Workflow step={3} /></Protected>} />
        <Route path="/workflow/documents" element={<Protected><Workflow step={4} /></Protected>} />
        <Route path="/workflow/review" element={<Protected><Workflow step={5} /></Protected>} />
        <Route path="/itr-finder" element={<Protected><ITRFinder /></Protected>} />
        <Route path="/calculator" element={<Protected><CalculatorPage /></Protected>} />
        <Route path="/documents" element={<Protected><DocumentsPage /></Protected>} />
        <Route path="/ais" element={<Protected><AIS /></Protected>} />
        <Route path="/assistant" element={<Protected><Assistant /></Protected>} />
        <Route path="/glossary" element={<Protected><Glossary /></Protected>} />
        <Route path="/error-decoder" element={<Protected><ErrorDecoder /></Protected>} />
        <Route path="/refund-tracker" element={<Protected><RefundTracker /></Protected>} />
        <Route path="/tax-calendar" element={<Protected><TaxCalendar /></Protected>} />
        <Route path="/deductions" element={<Protected><Deductions /></Protected>} />
        <Route path="/advance-tax" element={<Protected><AdvanceTax /></Protected>} />
        <Route path="/tds-mismatch" element={<Protected><TDSMismatch /></Protected>} />
        <Route path="/comparison" element={<Protected><Comparison /></Protected>} />
        <Route path="/settings" element={<Protected><Settings /></Protected>} />
        <Route path="/verify-pan" element={<Protected><VerifyPanPage /></Protected>} />
        <Route path="/link-aadhaar" element={<Protected><LinkAadhaarPage /></Protected>} />
        <Route path="/instant-epan" element={<Protected><InstantEPanPage /></Protected>} />
        <Route path="/know-tan" element={<Protected><KnowTanPage /></Protected>} />
        <Route path="/epay-tax" element={<Protected><EPayTaxPage /></Protected>} />
        <Route path="/schema-validator" element={<Protected><SchemaValidatorPage /></Protected>} />
        <Route path="/rectification" element={<Protected><RectificationPage /></Protected>} />
        <Route path="/e-proceedings" element={<Protected><EProceedingsPage /></Protected>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toasts />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </AppProvider>
    </BrowserRouter>
  );
}
