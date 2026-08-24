# TaxSathi — Independent Tax Preparation & Guidance Platform

> **Core Product Positioning:**  
> *"The official Income Tax e-Filing portal provides official tax services. TaxSathi helps you understand, prepare, and navigate your tax journey with proactive guidance and personalized insights."*

---

## 📌 Overview

**TaxSathi** is an independent tax-assistance and tax-preparation platform designed for Indian taxpayers. It bridges the gap between complex tax laws and taxpayers by layering proactive guidance, document preparation, mismatch reconciliation, year-over-year insights, and error decoding over official government tax services.

---

## ✨ Key Features & Capabilities Matrix

### 1. 🗺️ Complete Tax Readiness Journey
- Guided step-by-step workflow: **Profile Setup → ITR Selection → Regime Comparison → Pre-filing Document Check → Review**.
- Real-time filing readiness score gauge.

### 2. 🔍 Proactive AIS & Form 26AS Mismatch Reconciliation
- Automatic discrepancy detection between reported statements (AIS / Form 26AS) and taxpayer records.
- Guided step-by-step reconciliation action plan for bank interest, dividends, and TDS entries.

### 3. 🌐 Full Multilingual System (6 Languages)
- Instant, application-wide dynamic switching across **English, Hindi (हिन्दी), Telugu (తెలుగు), Tamil (தமிழ்), Kannada (ಕನ್ನಡ), and Bengali (বাংলা)**.
- Parameterized string interpolation, graceful English fallback, and persistent language setting.

### 4. 🏛️ Classical Premium Design Language
- **Institutional Quiet Luxury:** Built on a warm ivory/parchment color scheme (`#FAF8F5`), Deep Navy (`#0B132B`), and Antique Gold (`#C5A059`) accents.
- **Cultural Heritage Touch:** Subtle Indian architectural Jali lattice pattern overlay (`.bg-jali-pattern`), Lora serif headlines, and engraved icon containers (`.icon-box-classic`).

### 5. 🧮 Tax Regime Calculator & Year-over-Year Trend Analysis
- Interactive side-by-side Old Tax Regime vs. New Tax Regime comparison.
- Multi-year financial trend visualization tracking income movement, deduction changes, and estimated tax liability.

### 6. 📂 Pre-Filing Document Readiness
- Personalized document checklist tailored to taxpayer employment type (Form 16, Form 26AS, AIS, Section 80C/80D proofs, Home Loan Interest certificate, 80G donation receipts).

### 7. ⚠️ Tax Error Decoder
- Plain-language interpretations of complex e-Filing portal error messages and notices with guided next steps.

### 8. 🩺 Tax Health Score & Compliance Monitor
- Real-time assessment of pre-filing compliance across 5 dimensions: AIS reconciliation status, document readiness, regime optimization, deduction accuracy, and deadline readiness.

### 9. 🏛️ Official Services Hub
- Direct access to essential tax utilities: **Verify PAN, Link Aadhaar, Instant e-PAN, Know TAN, e-Pay Tax, ITR Schema Validator, Rectification (Sec 154), and e-Proceedings Notice Center**.

---

## 🛠️ Technology Stack

- **Frontend Framework:** React 18, TypeScript, Vite
- **Routing & State:** React Router v6, React Context API (`AppContext`)
- **Styling:** Tailwind CSS, Custom Design System (`Lora` & `Cinzel` serif typography, CSS custom properties, Jali SVG lattice pattern)
- **Icons:** Lucide React
- **Backend API:** Node.js, Express (`server.js`)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/taxsathi.git
   cd taxsathi
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   - Frontend app: `http://localhost:5173/`
   - Backend API: `http://localhost:3000/`

4. **Verify TypeScript types & Production build:**
   ```bash
   npm run typecheck
   npm run build
   ```

---

## 📁 Repository Structure

```
project/
├── public/                 # Static assets & app icons
├── src/
│   ├── components/         # Reusable UI components, header, footer, sidebar, onboarding
│   ├── context/            # AppContext (global state, taxpayers, active language, dark mode)
│   ├── data/               # Mock taxpayer datasets, features registry, AIS records
│   ├── pages/              # Dedicated pages (WhatTaxSaathiAdds, VerifyPan, EProceedings, etc.)
│   ├── App.tsx             # Main routing & application shell
│   ├── index.css           # Global Classical Premium design system & typography tokens
│   ├── pages.tsx           # Primary view handlers (Home, Dashboard, AIS, Calculator, etc.)
│   └── translations.ts     # Centralized multilingual dictionary (English, Hindi, Telugu, Tamil, Kannada, Bengali)
├── server.js               # Node/Express API server
├── tailwind.config.js      # Tailwind theme configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies and scripts
```

---

## 📜 License & Disclaimers

TaxSathi is an independent educational tax-assistance platform. It does not claim to replace or act as the official Income Tax e-Filing portal of the Government of India.
