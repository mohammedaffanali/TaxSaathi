import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, Wallet, Download, ExternalLink } from 'lucide-react';
import { Button, Card, Input, Select, Badge } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { Page } from '@/pages';

export function EPayTaxPage() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState<'details' | 'confirm' | 'success'>('details');
  const [pan, setPan] = useState('ABCDE1234F');
  const [ay, setAy] = useState('AY 2026–27');
  const [taxType, setTaxType] = useState('Self-Assessment Tax (300)');
  const [amount, setAmount] = useState('');
  const [bank, setBank] = useState('State Bank of India');
  const [paymentMode, setPaymentMode] = useState('Net Banking');
  const [loading, setLoading] = useState(false);
  const [challanNo, setChallanNo] = useState('');

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    if (!panRegex.test(pan.toUpperCase())) {
      toast('Invalid PAN format', 'error');
      return;
    }
    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast('Please enter a valid payment amount', 'error');
      return;
    }
    setStep('confirm');
  };

  const handlePayment = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Generate a mock CRN challan number
      const crn = Math.floor(100000000000000 + Math.random() * 900000000000000).toString();
      setChallanNo(crn);
      setStep('success');
      toast('Payment successful!', 'success');
    }, 1500);
  };

  const banks = ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Punjab National Bank', 'Bank of Baroda', 'Axis Bank'];

  return (
    <Page 
      title="e-Pay Tax" 
      description="Pay self-assessment tax, advance tax, or outstanding demand directly through bank gateway routing." 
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
          {step === 'details' && (
            <form onSubmit={handleDetailsSubmit} className="space-y-5 animate-in">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="PAN"
                  placeholder="ABCDE1234F"
                  value={pan}
                  onChange={(e) => setPan(e.target.value.toUpperCase())}
                  maxLength={10}
                  required
                />
                <Select
                  label="Assessment Year"
                  value={ay}
                  onChange={(e) => setAy(e.target.value)}
                >
                  <option>AY 2026–27</option>
                  <option>AY 2025–26</option>
                </Select>
              </div>

              <Select
                label="Type of Tax Payment"
                value={taxType}
                onChange={(e) => setTaxType(e.target.value)}
              >
                <option>Self-Assessment Tax (300)</option>
                <option>Advance Tax (100)</option>
                <option>Tax on Regular Assessment (400)</option>
              </Select>

              <Input
                label="Payment Amount (₹)"
                placeholder="Enter amount in INR"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
                required
                inputMode="numeric"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Select
                  label="Select Bank"
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                >
                  {banks.map(b => <option key={b}>{b}</option>)}
                </Select>
                <Select
                  label="Payment Mode"
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                >
                  <option>Net Banking</option>
                  <option>UPI / QR Code</option>
                  <option>Debit Card</option>
                  <option>RTGS / NEFT</option>
                </Select>
              </div>

              <Button type="submit" className="w-full">
                Proceed to payment
              </Button>
            </form>
          )}

          {step === 'confirm' && (
            <div className="space-y-6 animate-in">
              <h2 className="font-display text-lg font-bold text-slate-900">Review Challan Mappings</h2>
              <p className="text-xs text-slate-500">Confirm payment details before being redirected to the bank gateway.</p>

              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/30">
                {[
                  ['PAN', pan],
                  ['Assessment Year', ay],
                  ['Tax Code', taxType],
                  ['Bank', bank],
                  ['Mode', paymentMode],
                  ['Tax Amount', `₹${Number(amount).toLocaleString('en-IN')}`]
                ].map(([lbl, val]) => (
                  <div key={lbl} className="flex justify-between px-4 py-3 text-sm">
                    <span className="text-slate-500">{lbl}</span>
                    <span className="font-bold text-slate-800">{val}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 border-t border-slate-100 pt-5">
                <Button variant="secondary" className="flex-1" onClick={() => setStep('details')}>
                  Back
                </Button>
                <Button className="flex-1 flex items-center justify-center gap-1.5" onClick={handlePayment} disabled={loading}>
                  <ExternalLink size={14} /> {loading ? 'Redirecting...' : 'Pay Tax'}
                </Button>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="space-y-6 text-center animate-in">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={30} />
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900">Tax Paid Successfully!</h2>
              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">
                Challan payment has been successfully recorded. Tax credits will be mapped to your Form 26AS ledger within 48 hours.
              </p>

              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-left text-sm max-w-sm mx-auto">
                <div className="flex justify-between py-2"><span className="text-slate-500">Receipt Amount</span><strong className="text-emerald-700">₹{Number(amount).toLocaleString('en-IN')}</strong></div>
                <div className="flex justify-between py-2"><span className="text-slate-500">CRN (Challan No)</span><strong className="text-slate-800 font-mono text-xs">{challanNo}</strong></div>
                <div className="flex justify-between py-2"><span className="text-slate-500">Transaction Status</span><Badge color="emerald">Success</Badge></div>
              </div>

              <div className="flex flex-col gap-2.5">
                <Button className="w-full flex items-center justify-center gap-2" onClick={() => toast('Challan payment receipt downloaded successfully', 'success')}>
                  <Download size={15} /> Download Challan Receipt (PDF)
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
              <strong>Note:</strong> Payment gateway is mock routing. No real money or bank transfers occur in this demonstration environment.
            </p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
