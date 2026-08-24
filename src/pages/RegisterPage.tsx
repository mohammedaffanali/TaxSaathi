import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Edit3, FileCheck2, Info, Mail, Phone } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthCard, AuthShell, AuthStepper } from '@/components/AuthShell';
import { Badge, Button, Input, Select } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';

type RegistrationData = {
  taxpayerType: 'Taxpayer' | 'Other';
  pan: string;
  name: string;
  dateOfBirth: string;
  gender: string;
  residency: string;
  mobile: string;
  email: string;
  address: string;
  mobileOtp: string;
  emailOtp: string;
  password: string;
  confirmPassword: string;
};

const initialData: RegistrationData = {
  taxpayerType: 'Taxpayer', pan: '', name: '', dateOfBirth: '', gender: '', residency: 'Resident', mobile: '', email: '', address: '', mobileOtp: '', emailOtp: '', password: '', confirmPassword: '',
};

const steps = ['Account type', 'Basic details', 'Contact', 'OTP verification', 'Confirm details', 'Set password', 'Success'];

function FieldNotice({ children }: { children: ReactNode }) {
  return <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-5 text-blue-800"><Info size={15} className="mt-0.5 shrink-0" />{children}</div>;
}

export function RegisterPage() {
  const { signInDemo } = useAuth();
  const { markFirstLogin } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<RegistrationData>(initialData);
  const [panValidated, setPanValidated] = useState(false);
  const [otpAttempts, setOtpAttempts] = useState(0);
  const [otpError, setOtpError] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [registered, setRegistered] = useState(false);

  const update = <K extends keyof RegistrationData>(key: K, value: RegistrationData[K]) => setData((current) => ({ ...current, [key]: value }));
  const fullName = data.name.trim() || 'there';
  const formattedTime = useMemo(() => `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`, [secondsLeft]);

  useEffect(() => {
    if (step !== 3 || secondsLeft <= 0) return;
    const timer = window.setInterval(() => setSecondsLeft((seconds) => Math.max(seconds - 1, 0)), 1000);
    return () => window.clearInterval(timer);
  }, [step, secondsLeft]);

  const validatePan = () => {
    const isValidShape = /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(data.pan);
    if (!isValidShape) return;
    setPanValidated(true);
  };

  const verifyOtp = () => {
    if (otpAttempts >= 3) return;
    if (data.mobileOtp === '123456' && data.emailOtp === '123456') {
      setOtpError('');
      setStep(4);
      return;
    }
    setOtpAttempts((attempts) => attempts + 1);
    setOtpError('For this demo, enter 123456 in both OTP fields.');
  };

  const finishRegistration = () => {
    if (!data.password || data.password !== data.confirmPassword) return;
    localStorage.setItem('taxsaathi-registration', JSON.stringify({ completed: true, name: data.name || 'Demo Taxpayer', pan: data.pan || 'DEMO1234F' }));
    signInDemo();
    markFirstLogin();
    setRegistered(true);
    setStep(6);
  };

  const canContinue = () => {
    if (step === 0) return data.taxpayerType === 'Taxpayer' && panValidated;
    if (step === 1) return Boolean(data.name && data.dateOfBirth && data.gender && data.residency);
    if (step === 2) return Boolean(data.mobile && data.email && data.address);
    if (step === 3) return otpAttempts < 3 && data.mobileOtp.length === 6 && data.emailOtp.length === 6;
    if (step === 4) return true;
    if (step === 5) return Boolean(data.password && data.password === data.confirmPassword);
    return true;
  };

  const next = () => {
    if (step === 3) { verifyOtp(); return; }
    if (step === 5) { finishRegistration(); return; }
    if (step === 0 && !panValidated) { validatePan(); return; }
    setStep((current) => Math.min(current + 1, 6));
  };

  return <AuthShell maxWidth="max-w-2xl">
    <AuthCard>
      {step < 6 && <AuthStepper steps={steps} current={step} />}

      {step === 0 && <div className="animate-in"><Badge color="blue">Registration</Badge><h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Create your e-Filing account</h1><p className="mt-2 text-sm leading-6 text-slate-500">Start with your taxpayer type and PAN. This is a simulated registration flow.</p><div className="mt-7 space-y-5"><Select label="Register as" value={data.taxpayerType} onChange={(event) => update('taxpayerType', event.target.value as RegistrationData['taxpayerType'])}><option>Taxpayer</option><option>Other</option></Select><Input label="PAN" value={data.pan} onChange={(event) => { update('pan', event.target.value.toUpperCase()); setPanValidated(false); }} placeholder="ABCDE1234F" hint="Enter a demo PAN in the format ABCDE1234F. Do not use your real PAN." maxLength={10} /><FieldNotice>We will validate the format locally. No PAN is collected or transmitted.</FieldNotice>{panValidated && <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-700"><CheckCircle2 size={16} /> PAN format validated for this demo.</div>}<div className="flex justify-end border-t border-slate-100 pt-5"><Button onClick={next} disabled={!data.pan.trim()}>{panValidated ? 'Continue' : 'Validate PAN'} <ArrowRight size={16} /></Button></div></div></div>}

      {step === 1 && <div className="animate-in"><Badge color="blue">Basic details</Badge><h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Tell us about yourself</h1><p className="mt-2 text-sm leading-6 text-slate-500">Enter the details exactly as they appear on your PAN record. Demo values only.</p><div className="mt-7 space-y-5"><Input label="Name" value={data.name} onChange={(event) => update('name', event.target.value)} placeholder="Full name" autoComplete="name" /><Input label="Date of Birth / Incorporation" value={data.dateOfBirth} onChange={(event) => update('dateOfBirth', event.target.value)} type="date" /><div className="grid gap-5 sm:grid-cols-2"><Select label="Gender" value={data.gender} onChange={(event) => update('gender', event.target.value)}><option value="">Select gender</option><option>Female</option><option>Male</option><option>Prefer not to say</option></Select><Select label="Residential status" value={data.residency} onChange={(event) => update('residency', event.target.value)}><option>Resident</option><option>RNOR</option><option>Non-Resident</option></Select></div><div className="flex justify-between border-t border-slate-100 pt-5"><Button variant="ghost" onClick={() => setStep(0)}><ArrowLeft size={15} /> Back</Button><Button onClick={next} disabled={!canContinue()}>Continue <ArrowRight size={16} /></Button></div></div></div>}

      {step === 2 && <div className="animate-in"><Badge color="blue">Contact details</Badge><h1 className="mt-4 font-display text-2xl font-bold text-slate-900">How can we reach you?</h1><p className="mt-2 text-sm leading-6 text-slate-500">We’ll use these details only for this simulated OTP verification.</p><div className="mt-7 space-y-5"><Input label="Primary mobile number" value={data.mobile} onChange={(event) => update('mobile', event.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" inputMode="numeric" autoComplete="tel" /><Input label="Email ID" value={data.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" type="email" autoComplete="email" /><label className="block space-y-1.5"><span className="block text-sm font-semibold text-slate-700">Address</span><textarea value={data.address} onChange={(event) => update('address', event.target.value)} rows={3} placeholder="Current residential address" className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10" /></label><FieldNotice>Use placeholder details such as 9876543210 and demo@example.com. Do not enter real contact details.</FieldNotice><div className="flex justify-between border-t border-slate-100 pt-5"><Button variant="ghost" onClick={() => setStep(1)}><ArrowLeft size={15} /> Back</Button><Button onClick={next} disabled={!canContinue()}>Continue <ArrowRight size={16} /></Button></div></div></div>}

      {step === 3 && <div className="animate-in"><Badge color="amber">OTP verification</Badge><h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Verify your contact details</h1><p className="mt-2 text-sm leading-6 text-slate-500">Enter the six-digit codes sent to your mobile and email in this demo.</p><div className="mt-7 space-y-5"><div className="flex items-center justify-between rounded-xl bg-slate-50 p-3"><div className="flex items-center gap-2"><Phone size={16} className="text-emerald-600" /><span className="text-xs font-semibold text-slate-600">Mobile OTP</span></div><span className="text-xs text-slate-400">••••••{data.mobile.slice(-2) || '00'}</span></div><Input label="6-digit Mobile OTP" value={data.mobileOtp} onChange={(event) => update('mobileOtp', event.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="Enter mobile OTP" inputMode="numeric" maxLength={6} autoComplete="one-time-code" /><div className="flex items-center justify-between rounded-xl bg-slate-50 p-3"><div className="flex items-center gap-2"><Mail size={16} className="text-emerald-600" /><span className="text-xs font-semibold text-slate-600">Email OTP</span></div><span className="text-xs text-slate-400">{data.email || 'demo@example.com'}</span></div><Input label="6-digit Email OTP" value={data.emailOtp} onChange={(event) => update('emailOtp', event.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="Enter email OTP" inputMode="numeric" maxLength={6} />{otpError && <p className="text-xs font-semibold text-rose-600">{otpError}</p>}<div className="flex items-center justify-between text-xs"><span className="flex items-center gap-1.5 font-semibold text-slate-500"><Clock3 size={14} /> Expires in {formattedTime}</span><button onClick={() => { setSecondsLeft(900); setOtpError('A new demo OTP has been sent.'); }} disabled={secondsLeft > 840} className="font-bold text-emerald-700 disabled:text-slate-400">Resend OTP</button></div><p className="text-[11px] text-slate-400">Attempts remaining: {Math.max(3 - otpAttempts, 0)} of 3 · Demo OTP: 123456</p><div className="flex justify-between border-t border-slate-100 pt-5"><Button variant="ghost" onClick={() => setStep(2)}><ArrowLeft size={15} /> Back</Button><Button onClick={next} disabled={!canContinue()}>Verify OTP <ArrowRight size={16} /></Button></div></div></div>}

      {step === 4 && <div className="animate-in"><Badge color="emerald">Confirm details</Badge><h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Review your information</h1><p className="mt-2 text-sm leading-6 text-slate-500">Please check the details below before creating your password.</p><div className="mt-7 divide-y divide-slate-100 rounded-xl border border-slate-200">{[['Taxpayer type', data.taxpayerType], ['PAN', data.pan], ['Name', data.name], ['Date of birth', data.dateOfBirth], ['Gender', data.gender], ['Residential status', data.residency], ['Mobile number', data.mobile], ['Email ID', data.email], ['Address', data.address]].map(([label, value]) => <div key={label} className="flex items-start justify-between gap-4 px-4 py-3 text-sm"><span className="text-slate-500">{label}</span><span className="max-w-[60%] text-right font-semibold text-slate-800">{value}</span></div>)}</div><button onClick={() => setStep(1)} className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700"><Edit3 size={14} /> Edit details</button><div className="mt-6 flex justify-between border-t border-slate-100 pt-5"><Button variant="ghost" onClick={() => setStep(3)}><ArrowLeft size={15} /> Back</Button><Button onClick={next}>Confirm details <ArrowRight size={16} /></Button></div></div>}

      {step === 5 && <div className="animate-in"><Badge color="blue">Set password</Badge><h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Create a secure password</h1><p className="mt-2 text-sm leading-6 text-slate-500">One last step, {fullName}. Choose a password for your demo account.</p><div className="mt-7 space-y-5"><Input label="Password" value={data.password} onChange={(event) => update('password', event.target.value)} type="password" placeholder="Enter password" autoComplete="new-password" /><Input label="Confirm password" value={data.confirmPassword} onChange={(event) => update('confirmPassword', event.target.value)} type="password" placeholder="Re-enter password" autoComplete="new-password" />{data.confirmPassword && data.password !== data.confirmPassword && <p className="text-xs font-semibold text-rose-600">Passwords do not match.</p>}<div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4"><p className="text-xs font-bold text-emerald-900">Personalized message</p><p className="mt-1 text-xs leading-5 text-emerald-800">Welcome, {fullName}. Your TaxSaathi workspace will be ready after registration.</p></div><FieldNotice>Your password is used only to demonstrate this flow and is not transmitted anywhere.</FieldNotice><div className="flex justify-between border-t border-slate-100 pt-5"><Button variant="ghost" onClick={() => setStep(4)}><ArrowLeft size={15} /> Back</Button><Button onClick={next} disabled={!canContinue()}>Register <FileCheck2 size={16} /></Button></div></div></div>}

      {step === 6 && registered && <div className="animate-in py-5 text-center"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><CheckCircle2 size={34} /></div><Badge color="emerald" className="mt-6">Registration successful</Badge><h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Welcome to TaxSaathi, {fullName}.</h1><p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">Your demo account has been created successfully. Your tax workspace is ready to explore.</p><div className="mt-6 rounded-xl bg-slate-50 p-4 text-left"><p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Confirmation message</p><p className="mt-2 text-sm font-semibold text-slate-800">TXS-{Date.now().toString().slice(-8)}</p><p className="mt-1 text-xs text-slate-500">Keep this reference for your demo session.</p></div><Button className="mt-7 w-full" onClick={() => navigate('/onboarding')}>Explore TaxSaathi <ArrowRight size={16} /></Button><Link to="/login" className="mt-4 inline-flex text-xs font-bold text-emerald-700">Go to login instead</Link></div>}
    </AuthCard>
    <p className="mt-5 text-center text-xs text-slate-500">Already have an account? <Link to="/login" className="font-bold text-emerald-700">Login here</Link></p>
  </AuthShell>;
}
