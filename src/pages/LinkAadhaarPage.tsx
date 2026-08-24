import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, AlertCircle, Clock3 } from 'lucide-react';
import { Button, Card, Input, Badge } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { Page } from '@/pages';

export function LinkAadhaarPage() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'link' | 'status'>('link');
  const [pan, setPan] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [step, setStep] = useState<'input' | 'otp' | 'success'>('input');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusResult, setStatusResult] = useState<{ linked: boolean; message: string } | null>(null);

  const validateInputs = () => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    if (!panRegex.test(pan.toUpperCase())) {
      toast('Invalid PAN format', 'error');
      return false;
    }
    if (aadhaar.length !== 12 || !/^\d{12}$/.test(aadhaar)) {
      toast('Aadhaar must be exactly 12 digits', 'error');
      return false;
    }
    return true;
  };

  const handleLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateInputs()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      toast('Aadhaar OTP sent to your registered mobile number', 'info');
    }, 1000);
  };

  const verifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '123456') {
      toast('Invalid OTP. Use 123456 for this demo.', 'error');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('success');
      toast('PAN and Aadhaar linked successfully', 'success');
    }, 1200);
  };

  const handleCheckStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateInputs()) return;
    setLoading(true);
    setStatusResult(null);
    setTimeout(() => {
      setLoading(false);
      const isDemo = pan.toUpperCase() === 'ABCDE1234F';
      setStatusResult({
        linked: isDemo,
        message: isDemo 
          ? 'Your PAN is already linked with Aadhaar.' 
          : 'Your PAN is NOT linked with Aadhaar. Please proceed to the Link Aadhaar tab.',
      });
      toast('Status checked successfully', 'success');
    }, 1000);
  };

  return (
    <Page 
      title="Link Aadhaar" 
      description="Link your PAN card with Aadhaar number as legally mandated, or check pairing status." 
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
            <>
              <div className="flex border-b border-slate-100 mb-6">
                <button
                  onClick={() => { setActiveTab('link'); setStatusResult(null); }}
                  className={`pb-3 text-sm font-bold border-b-2 px-4 transition ${
                    activeTab === 'link' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-400'
                  }`}
                >
                  Link Aadhaar
                </button>
                <button
                  onClick={() => { setActiveTab('status'); setStatusResult(null); }}
                  className={`pb-3 text-sm font-bold border-b-2 px-4 transition ${
                    activeTab === 'status' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-400'
                  }`}
                >
                  Check Link Status
                </button>
              </div>

              {activeTab === 'link' ? (
                <form onSubmit={handleLink} className="space-y-5 animate-in">
                  <Input
                    label="PAN"
                    placeholder="ABCDE1234F"
                    value={pan}
                    onChange={(e) => setPan(e.target.value.toUpperCase())}
                    maxLength={10}
                    required
                  />
                  <Input
                    label="Aadhaar Number"
                    placeholder="12-digit number"
                    value={aadhaar}
                    onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                    maxLength={12}
                    required
                    inputMode="numeric"
                  />
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Processing request…' : 'Continue'}
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleCheckStatus} className="space-y-5 animate-in">
                  <Input
                    label="PAN"
                    placeholder="ABCDE1234F"
                    value={pan}
                    onChange={(e) => setPan(e.target.value.toUpperCase())}
                    maxLength={10}
                    required
                  />
                  <Input
                    label="Aadhaar Number"
                    placeholder="12-digit number"
                    value={aadhaar}
                    onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                    maxLength={12}
                    required
                    inputMode="numeric"
                  />
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Querying status…' : 'Check Status'}
                  </Button>

                  {statusResult && (
                    <div className={`mt-6 rounded-xl border p-4 flex gap-3 animate-in ${
                      statusResult.linked ? 'border-emerald-100 bg-emerald-50 text-emerald-950' : 'border-amber-100 bg-amber-50 text-amber-950'
                    }`}>
                      {statusResult.linked ? (
                        <CheckCircle2 className="mt-0.5 text-emerald-600 shrink-0" size={18} />
                      ) : (
                        <AlertCircle className="mt-0.5 text-amber-600 shrink-0" size={18} />
                      )}
                      <div>
                        <p className="text-sm font-bold">{statusResult.linked ? 'PAN-Aadhaar Linked' : 'Not Linked'}</p>
                        <p className="mt-1 text-xs text-slate-500 leading-5">{statusResult.message}</p>
                      </div>
                    </div>
                  )}
                </form>
              )}
            </>
          )}

          {step === 'otp' && (
            <form onSubmit={verifyOtp} className="space-y-5 animate-in">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 text-center">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Aadhaar Validation Step</p>
                <p className="mt-1 text-sm font-bold text-slate-800">OTP Sent to registered mobile ending in ••••</p>
              </div>
              <Input
                label="6-Digit Aadhaar OTP"
                placeholder="Enter Aadhaar OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                maxLength={6}
                required
                inputMode="numeric"
                hint="For this demo, enter 123456"
              />
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1"><Clock3 size={13} /> Expires in 09:45</span>
                <button type="button" onClick={() => toast('OTP resent', 'info')} className="font-bold text-emerald-700 hover:underline">
                  Resend OTP
                </button>
              </div>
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

          {step === 'success' && (
            <div className="text-center py-6 animate-in">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={30} />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-slate-900">Linking Request Completed</h2>
              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">
                Your request to link PAN card ({pan.toUpperCase()}) with Aadhaar ({'••••••••' + aadhaar.slice(-4)}) has been approved. Status is updated in the database.
              </p>
              <Button className="mt-7 w-full" onClick={() => navigate('/dashboard')}>
                Return to Dashboard
              </Button>
            </div>
          )}

          <div className="mt-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800">
            <ShieldCheck size={18} className="shrink-0 text-blue-600" />
            <p>
              <strong>Note:</strong> All inputs remain inside this sandbox. Real Aadhaar verification credentials are not sent over the network.
            </p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
