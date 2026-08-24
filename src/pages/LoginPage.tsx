import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, KeyRound, Landmark, LockKeyhole, ShieldCheck, Smartphone, Wifi, Clock3 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthCard, AuthShell } from '@/components/AuthShell';
import { Badge, Button, Input } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';

const authenticationMethods = [
  { id: 'otp', title: 'Aadhaar OTP', description: 'Verify using Aadhaar-linked mobile', icon: Smartphone },
  { id: 'netbank', title: 'Net Banking', description: 'Authenticate through your bank', icon: Landmark },
  { id: 'evc', title: 'Bank / Demat EVC', description: 'Use an electronic verification code', icon: Wifi },
  { id: 'dsc', title: 'DSC', description: 'Use your digital signature certificate', icon: KeyRound },
];

export function LoginPage() {
  const { signInDemo } = useAuth();
  const { toast } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState<'user' | 'password' | 'methods' | 'otp'>('user');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [samChecked, setSamChecked] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<string>('otp');
  const [otpCode, setOtpCode] = useState('');
  const [showDemoMessage, setShowDemoMessage] = useState(false);
  const [loading, setLoading] = useState(false);

  const continueToPassword = () => {
    if (identifier.trim()) setStep('password');
  };

  const authenticate = () => {
    if (!password.trim()) return;
    if (!samChecked) {
      toast('Please confirm the Secure Access Message matches your profile.', 'error');
      return;
    }
    setStep('methods');
  };

  const handleMethodSelect = () => {
    if (selectedMethod === 'otp') {
      setStep('otp');
      toast('Login OTP sent to mobile registered with Aadhaar', 'info');
    } else {
      setLoading(true);
      setShowDemoMessage(true);
      window.setTimeout(() => {
        setLoading(false);
        signInDemo();
        navigate('/dashboard');
      }, 800);
    }
  };

  const verifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode !== '123456') {
      toast('Invalid OTP. Use 123456 for this demo.', 'error');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      signInDemo();
      navigate('/dashboard');
      toast('Logged in successfully', 'success');
    }, 800);
  };

  const continueWithDemo = () => {
    setShowDemoMessage(true);
    window.setTimeout(() => {
      signInDemo();
      navigate('/dashboard');
    }, 550);
  };

  return (
    <AuthShell>
      <AuthCard>
        {step === 'user' && (
          <div className="animate-in">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge color="blue">e-Filing access</Badge>
                <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Login to your account</h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">Enter your PAN or User ID to continue securely.</p>
              </div>
              <LockKeyhole className="mt-1 text-emerald-600" size={22} />
            </div>
            <div className="mt-7 space-y-5">
              <Input label="PAN / User ID" value={identifier} onChange={(event) => setIdentifier(event.target.value.toUpperCase())} placeholder="Enter PAN or User ID" autoComplete="username" />
              <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-5 text-blue-800"><ShieldCheck size={15} className="mt-0.5 shrink-0" /><span>This is a secure demo. Do not enter real PAN or User ID information.</span></div>
              <Button className="w-full" onClick={continueToPassword} disabled={!identifier.trim()}>Continue <ArrowRight size={16} /></Button>
            </div>
            <div className="my-6 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200" />or<span className="h-px flex-1 bg-slate-200" /></div>
            <Button variant="secondary" className="w-full" onClick={continueWithDemo}>Continue with Demo Account</Button>
            {showDemoMessage && <p className="mt-3 text-center text-xs font-semibold text-emerald-700">Opening your demo workspace…</p>}
            <p className="mt-6 text-center text-sm text-slate-500">New to TaxSaathi? <Link to="/register" className="font-bold text-emerald-700 hover:text-emerald-800">Register here</Link></p>
          </div>
        )}

        {step === 'password' && (
          <div className="animate-in">
            <button onClick={() => setStep('user')} className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"><ArrowLeft size={14} /> Change PAN / User ID</button>
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge color="emerald">Secure access</Badge>
                <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Enter your password</h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">Verify secure access message before password entry.</p>
              </div>
              <LockKeyhole className="mt-1 text-emerald-600" size={22} />
            </div>
            <div className="mt-7 space-y-5">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">PAN / User ID</p>
                <p className="mt-1 text-sm font-bold text-slate-800">{identifier}</p>
              </div>

              {/* Secure Access Message (SAM) Anti-Phishing warning */}
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 space-y-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Anti-Phishing Access Message (SAM)</p>
                  <p className="mt-1 text-xs font-bold text-slate-800">WELCOME ADITI TO TAXSAATHI 2026</p>
                </div>
                <label className="flex items-start gap-2 text-xs leading-5 text-slate-700 font-semibold cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={samChecked} 
                    onChange={(e) => setSamChecked(e.target.checked)} 
                    className="mt-1 accent-emerald-600 shrink-0" 
                  />
                  <span>Confirm this secure access message matches the one configured in your profile.</span>
                </label>
              </div>

              <Input label="Password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" type="password" autoComplete="current-password" />
              
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-slate-500"><input type="checkbox" className="accent-emerald-600" /> Remember me</label>
                <button className="font-semibold text-emerald-700">Forgot password?</button>
              </div>
              <Button className="w-full" onClick={authenticate} disabled={!password.trim() || !samChecked}>Continue <ArrowRight size={16} /></Button>
            </div>
            <p className="mt-6 text-center text-[11px] leading-5 text-slate-400">Never share your password, OTP or banking PIN with anyone.</p>
          </div>
        )}

        {step === 'methods' && (
          <div className="animate-in">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><CheckCircle2 size={21} /></span>
              <div>
                <Badge color="emerald">Password verified</Badge>
                <h1 className="mt-1 font-display text-xl font-bold text-slate-900">Choose authentication</h1>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-500">Select an optional second authentication method for this demo flow.</p>
            <div className="mt-6 space-y-2.5">
              {authenticationMethods.map(({ id, title, description, icon: Icon }) => (
                <button 
                  key={id} 
                  onClick={() => setSelectedMethod(id)} 
                  className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                    selectedMethod === id ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-emerald-200 hover:bg-slate-50'
                  }`}
                >
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    selectedMethod === id ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <Icon size={17} />
                  </span>
                  <span className="flex-1">
                    <strong className="block text-sm text-slate-800">{title}</strong>
                    <span className="mt-0.5 block text-xs text-slate-500">{description}</span>
                  </span>
                  {selectedMethod === id && <CheckCircle2 size={17} className="text-emerald-600" />}
                </button>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              <ShieldCheck size={15} className="mt-0.5 shrink-0 text-amber-600" />
              <span>These are simulated authentication options. No real authentication request is sent.</span>
            </div>
            <Button className="mt-5 w-full font-bold" onClick={handleMethodSelect} disabled={loading}>
              {loading ? 'Processing...' : 'Continue'} <ArrowRight size={16} />
            </Button>
          </div>
        )}

        {step === 'otp' && (
          <form onSubmit={verifyOtp} className="space-y-5 animate-in">
            <button onClick={() => setStep('methods')} className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900">
              <ArrowLeft size={14} /> Change Method
            </button>
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge color="blue">MFA Verification</Badge>
                <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Enter OTP</h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">Verify the code sent to your Aadhaar mobile.</p>
              </div>
              <Smartphone className="mt-1 text-emerald-600" size={22} />
            </div>
            
            <Input
              label="6-Digit OTP"
              placeholder="Enter OTP"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
              maxLength={6}
              required
              inputMode="numeric"
              hint="For this demo, enter 123456"
            />
            
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1"><Clock3 size={13} /> Expires in 09:59</span>
              <button type="button" onClick={() => toast('OTP resent', 'info')} className="font-bold text-emerald-700 hover:underline">Resend OTP</button>
            </div>
            
            <Button type="submit" className="w-full mt-4" disabled={loading}>
              {loading ? 'Logging in...' : 'Verify & Login'}
            </Button>
          </form>
        )}
      </AuthCard>
      <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-slate-500"><LockKeyhole size={13} className="text-emerald-500" /> Secure access · Demo environment</div>
    </AuthShell>
  );
}

