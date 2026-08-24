import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, AlertTriangle } from 'lucide-react';
import { Button, Card, Input, Select, Badge } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { Page } from '@/pages';

export function VerifyPanPage() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [pan, setPan] = useState('');
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [category, setCategory] = useState('Individual');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ status: string; nameMatch: boolean; aadhaarLinked: boolean; verified: boolean } | null>(null);

  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pan || !name || !dob) {
      toast('Please fill all fields', 'error');
      return;
    }

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    if (!panRegex.test(pan.toUpperCase())) {
      toast('Invalid PAN format. Example: ABCDE1234F', 'error');
      return;
    }

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setLoading(false);
      // Demo validation - check if it matches Aditi Sharma or generic Individual profile
      const isDemoUser = pan.toUpperCase() === 'ABCDE1234F';
      setResult({
        status: 'Active & Operational',
        nameMatch: isDemoUser ? true : name.length > 3,
        aadhaarLinked: isDemoUser,
        verified: true,
      });
      toast('PAN verification complete', 'success');
    }, 1200);
  };

  return (
    <Page 
      title="Verify Your PAN" 
      description="Verify the status of a Permanent Account Number (PAN) and check name matching details." 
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
          <form onSubmit={verify} className="space-y-5">
            <Input
              label="PAN"
              placeholder="ABCDE1234F"
              value={pan}
              onChange={(e) => setPan(e.target.value.toUpperCase())}
              maxLength={10}
              required
              hint="Format: 5 letters, 4 numbers, 1 letter."
            />
            <Input
              label="Full Name (As on PAN)"
              placeholder="Aditi Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Date of Birth"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
            <Select
              label="Taxpayer Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Individual</option>
              <option>Hindu Undivided Family (HUF)</option>
              <option>Company</option>
              <option>Firm</option>
              <option>Association of Persons (AOP)</option>
              <option>Body of Individuals (BOI)</option>
            </Select>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Verifying against database…' : 'Verify PAN'}
            </Button>
          </form>

          {result && (
            <div className="mt-8 border-t border-slate-100 pt-6 animate-in">
              <h2 className="font-display text-lg font-bold text-slate-900 mb-4">Verification Results</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <div>
                    <p className="text-xs font-semibold text-slate-400">PAN Status</p>
                    <p className="mt-1 text-sm font-bold text-emerald-600">{result.status}</p>
                  </div>
                  <Badge color="emerald">Operational</Badge>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <div>
                    <p className="text-xs font-semibold text-slate-400">Name Match</p>
                    <p className="mt-1 text-xs text-slate-500">Comparing input name against primary NSDL records.</p>
                  </div>
                  {result.nameMatch ? (
                    <Badge color="emerald">Matches Database</Badge>
                  ) : (
                    <Badge color="rose">Mismatch detected</Badge>
                  )}
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <div>
                    <p className="text-xs font-semibold text-slate-400">Aadhaar Link Status</p>
                    <p className="mt-1 text-xs text-slate-500">Checking if PAN is currently linked with Aadhaar.</p>
                  </div>
                  {result.aadhaarLinked ? (
                    <Badge color="emerald">Linked</Badge>
                  ) : (
                    <div className="flex flex-col items-end gap-1.5">
                      <Badge color="amber">Not Linked</Badge>
                      <button
                        onClick={() => navigate('/link-aadhaar')}
                        className="text-xs font-bold text-emerald-700 hover:underline"
                      >
                        Link Aadhaar Now
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800">
            <ShieldCheck size={18} className="shrink-0 text-blue-600" />
            <p>
              <strong>Note:</strong> This is a secure validation environment. Real-time verification is simulated using local demo data structures.
            </p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
