import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, FileText, Download } from 'lucide-react';
import { Button, Card, Input, Badge } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { Page } from '@/pages';

export function InstantEPanPage() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState<'input' | 'otp' | 'verify' | 'pan'>('input');
  const [aadhaar, setAadhaar] = useState('');
  const [agree, setAgree] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [panNumber, setPanNumber] = useState('');

  const handleAadhaarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (aadhaar.length !== 12 || !/^\d{12}$/.test(aadhaar)) {
      toast('Please enter a valid 12-digit Aadhaar number', 'error');
      return;
    }
    if (!agree) {
      toast('You must agree to the declarations', 'error');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      toast('e-KYC OTP sent to your registered mobile', 'info');
    }, 1000);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '123456') {
      toast('Invalid OTP. Use 123456 for this demo.', 'error');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('verify');
      toast('e-KYC details successfully loaded', 'success');
    }, 1200);
  };

  const generatePan = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Generate a mock PAN format: 5 letters, 4 digits, 1 letter
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const digits = '0123456789';
      let mockPAN = '';
      for (let i = 0; i < 5; i++) mockPAN += chars[Math.floor(Math.random() * chars.length)];
      for (let i = 0; i < 4; i++) mockPAN += digits[Math.floor(Math.random() * digits.length)];
      mockPAN += chars[Math.floor(Math.random() * chars.length)];
      setPanNumber(mockPAN);
      setStep('pan');
      toast('e-PAN successfully allocated', 'success');
    }, 1500);
  };

  return (
    <Page 
      title="Instant e-PAN" 
      description="Get your digital Permanent Account Number (PAN) at zero cost using Aadhaar e-KYC." 
      eyebrow="Quick tool"
    >
      <div className="mx-auto max-w-2xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <Card className="p-6 md:p-8">
          {step === 'input' && (
            <form onSubmit={handleAadhaarSubmit} className="space-y-5 animate-in">
              <Input
                label="Aadhaar Number"
                placeholder="Enter your 12-digit Aadhaar"
                value={aadhaar}
                onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                maxLength={12}
                required
                inputMode="numeric"
              />
              <label className="flex items-start gap-2.5 text-xs leading-5 text-slate-500">
                <input 
                  type="checkbox" 
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="mt-1 accent-emerald-600 shrink-0" 
                />
                <span>
                  I hereby declare that I do not possess any other PAN. I consent to using Aadhaar e-KYC verification details to allocate my e-PAN.
                </span>
              </label>
              <Button type="submit" className="w-full" disabled={loading || !agree}>
                {loading ? 'Validating Aadhaar…' : 'Get e-PAN'}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="space-y-5 animate-in">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 text-center">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Aadhaar e-KYC Validation</p>
                <p className="mt-1 text-sm font-bold text-slate-800">OTP Sent to registered mobile ending in ••••</p>
              </div>
              <Input
                label="Aadhaar OTP"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                maxLength={6}
                required
                inputMode="numeric"
                hint="For this demo, enter 123456"
              />
              <div className="flex gap-3 border-t border-slate-100 pt-5">
                <Button type="button" variant="secondary" className="flex-1" onClick={() => setStep('input')}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? 'Verifying OTP…' : 'Submit Code'}
                </Button>
              </div>
            </form>
          )}

          {step === 'verify' && (
            <div className="space-y-6 animate-in">
              <h2 className="font-display text-lg font-bold text-slate-900">Retrieved Aadhaar Profile</h2>
              <p className="text-xs text-slate-500">Please confirm if these details match your records before allocating the PAN.</p>
              
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                <div className="h-24 w-24 shrink-0 rounded-xl bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-400 border border-slate-300">
                  Photo Placeholder
                </div>
                <div className="flex-1 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Name</span><strong className="text-slate-800">Aditi Sharma</strong></div>
                  <div className="flex justify-between"><span className="text-slate-500">Date of Birth</span><strong className="text-slate-800">15-08-1994</strong></div>
                  <div className="flex justify-between"><span className="text-slate-500">Gender</span><strong className="text-slate-800">Female</strong></div>
                  <div className="flex justify-between"><span className="text-slate-500">Address</span><strong className="text-slate-800 text-right max-w-[200px] leading-5">Vasant Kunj, New Delhi, India</strong></div>
                </div>
              </div>

              <div className="flex gap-3 border-t border-slate-100 pt-5">
                <Button variant="secondary" className="flex-1" onClick={() => setStep('input')}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={generatePan} disabled={loading}>
                  {loading ? 'Allocating PAN…' : 'Confirm & Generate e-PAN'}
                </Button>
              </div>
            </div>
          )}

          {step === 'pan' && (
            <div className="space-y-6 text-center animate-in">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={30} />
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900">e-PAN Allocated Successfully!</h2>
              
              {/* Visual Mockup of PAN Card */}
              <div className="mx-auto max-w-sm rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-800 p-5 text-white shadow-lg border border-emerald-500 text-left relative overflow-hidden">
                <div className="absolute right-0 top-0 translate-x-5 -translate-y-5 bg-white/10 h-32 w-32 rounded-full" />
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-100">Income Tax Department</p>
                    <p className="text-[8px] text-emerald-200">Govt. of India</p>
                  </div>
                  <Badge color="emerald">e-PAN</Badge>
                </div>
                
                <div className="mt-8">
                  <p className="text-[9px] uppercase tracking-wider text-emerald-200 font-semibold">PAN NUMBER</p>
                  <p className="font-display text-xl font-bold tracking-wider">{panNumber}</p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 text-[10px]">
                  <div>
                    <p className="text-[8px] uppercase text-emerald-200">Name</p>
                    <p className="font-semibold">ADITI SHARMA</p>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase text-emerald-200">Date of Birth</p>
                    <p className="font-semibold">15-08-1994</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <Button className="w-full flex items-center justify-center gap-2" onClick={() => toast('Mock e-PAN downloaded successfully', 'success')}>
                  <Download size={15} /> Download e-PAN Card PDF
                </Button>
                <Button variant="secondary" className="w-full" onClick={() => navigate('/dashboard')}>
                  Return to Dashboard
                </Button>
              </div>
            </div>
          )}

          <div className="mt-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800">
            <ShieldCheck size={18} className="shrink-0 text-blue-600" />
            <p>
              <strong>Note:</strong> Instant e-PAN is a simulated utility. Generated PAN numbers are for demo purposes and are not registered with NSDL database.
            </p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
