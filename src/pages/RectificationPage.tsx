import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, AlertTriangle, FileText, Send } from 'lucide-react';
import { Button, Card, Select, Badge } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { Page } from '@/pages';

type ProcessedITR = {
  id: string;
  form: string;
  ay: string;
  filedDate: string;
  processedDate: string;
  status: string;
  discrepancy: string;
};

const processedList: ProcessedITR[] = [
  {
    id: 'ITR-2026-01',
    form: 'ITR-1',
    ay: 'AY 2026–27',
    filedDate: '12-07-2026',
    processedDate: '30-07-2026',
    status: 'Processed with Discrepancy',
    discrepancy: 'Section 80C deduction claims of ₹1,500,000 were rejected due to matching verification failure.',
  },
  {
    id: 'ITR-2025-01',
    form: 'ITR-1',
    ay: 'AY 2025–26',
    filedDate: '08-07-2025',
    processedDate: '12-08-2025',
    status: 'Processed Successfully',
    discrepancy: 'No discrepancies detected. Refund of ₹8,500 credited.',
  }
];

export function RectificationPage() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [ay, setAy] = useState('AY 2026–27');
  const [selectedItr, setSelectedItr] = useState<ProcessedITR | null>(null);
  const [rectificationType, setRectificationType] = useState('Reprocess the Return');
  const [reason, setReason] = useState('');
  const [step, setStep] = useState<'select' | 'form' | 'success'>('select');
  const [loading, setLoading] = useState(false);
  const [refNo, setRefNo] = useState('');

  const filtered = processedList.filter(x => x.ay === ay);

  const startRectification = (itr: ProcessedITR) => {
    setSelectedItr(itr);
    setStep('form');
  };

  const submitRectification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      toast('Please enter the reason for rectification', 'error');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRefNo(`REC-${Math.floor(100000000 + Math.random() * 900000000)}`);
      setStep('success');
      toast('Rectification request filed successfully', 'success');
    }, 1500);
  };

  return (
    <Page 
      title="Rectification (Section 154)" 
      description="Submit a rectification request under Section 154 to correct processing errors or tax credit mismatches." 
      eyebrow="Compliance tool"
    >
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <Card className="p-6 md:p-8">
          {step === 'select' && (
            <div className="space-y-6 animate-in">
              <Select
                label="Select Assessment Year"
                value={ay}
                onChange={(e) => setAy(e.target.value)}
              >
                <option>AY 2026–27</option>
                <option>AY 2025–26</option>
              </Select>

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Processed returns ({filtered.length})</h3>
                {filtered.length > 0 ? (
                  filtered.map((itr) => (
                    <div key={itr.id} className="rounded-xl border border-slate-200 p-5 flex flex-col md:flex-row justify-between gap-4 hover:border-emerald-300 transition duration-300">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <Badge color="slate">{itr.form}</Badge>
                          <span className="text-xs text-slate-400">AY: {itr.ay}</span>
                        </div>
                        <h4 className="font-bold text-slate-800">ITR Filing ID: {itr.id}</h4>
                        <p className="text-xs text-slate-500">Filed on: {itr.filedDate} · Processed on: {itr.processedDate}</p>
                        
                        <div className="mt-3 flex items-center gap-2 text-xs font-semibold">
                          <span className={`h-2 w-2 rounded-full ${
                            itr.status.includes('Discrepancy') ? 'bg-amber-500' : 'bg-emerald-500'
                          }`} />
                          <span className={itr.status.includes('Discrepancy') ? 'text-amber-700' : 'text-emerald-700'}>{itr.status}</span>
                        </div>
                        {itr.discrepancy && (
                          <p className="mt-2 text-xs text-slate-500 leading-5 bg-slate-50 p-3 rounded-lg border border-slate-100 font-mono text-[11px]">{itr.discrepancy}</p>
                        )}
                      </div>

                      <div className="flex items-end justify-end shrink-0">
                        {itr.status.includes('Discrepancy') ? (
                          <Button onClick={() => startRectification(itr)}>
                            File Rectification
                          </Button>
                        ) : (
                          <Button variant="secondary" disabled>
                            No Action Required
                          </Button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-slate-500 text-sm">
                    No processed returns found for the selected assessment year.
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 'form' && selectedItr && (
            <form onSubmit={submitRectification} className="space-y-5 animate-in">
              <h2 className="font-display text-lg font-bold text-slate-900">Rectification Details</h2>
              <p className="text-xs text-slate-500">Provide details for correcting the error identified in ITR {selectedItr.id}.</p>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 divide-y divide-slate-200/50 text-xs">
                <div className="flex justify-between pb-2"><span className="text-slate-500">ITR Reference</span><span className="font-bold text-slate-800">{selectedItr.id}</span></div>
                <div className="flex justify-between py-2"><span className="text-slate-500">Discrepancy</span><span className="font-semibold text-amber-700 text-right max-w-[200px] leading-5">{selectedItr.discrepancy}</span></div>
              </div>

              <Select
                label="Rectification Request Type"
                value={rectificationType}
                onChange={(e) => setRectificationType(e.target.value)}
              >
                <option>Reprocess the Return</option>
                <option>Correct Tax Credit Mismatch (Schedule TDS)</option>
                <option>Correct Income Schedule Details</option>
                <option>Correct Deduction Schedule details</option>
              </Select>

              <label className="block space-y-1.5">
                <span className="block text-sm font-semibold text-slate-700">Reason / Reconciliation Justification</span>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={5}
                  placeholder="Describe why the correction is needed and supply correct numbers..."
                  className="w-full resize-none rounded-xl border border-slate-200 p-3.5 text-xs outline-none focus:border-emerald-500"
                  required
                />
              </label>

              <div className="flex gap-3 border-t border-slate-100 pt-5">
                <Button type="button" variant="secondary" className="flex-1" onClick={() => setStep('select')}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 flex items-center justify-center gap-1.5" disabled={loading}>
                  <Send size={14} /> {loading ? 'Submitting request...' : 'Submit Rectification'}
                </Button>
              </div>
            </form>
          )}

          {step === 'success' && selectedItr && (
            <div className="space-y-6 text-center animate-in">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={30} />
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900">Rectification Filed Successfully!</h2>
              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">
                Your rectification request under Section 154 has been submitted. The Income Tax Department will review the corrections and reprocess your return within 30 working days.
              </p>

              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-left text-sm max-w-sm mx-auto">
                <div className="flex justify-between py-2"><span className="text-slate-500">Filing ID</span><strong className="text-slate-800">{selectedItr.id}</strong></div>
                <div className="flex justify-between py-2"><span className="text-slate-500">Reference No</span><strong className="text-emerald-700 font-mono text-xs">{refNo}</strong></div>
                <div className="flex justify-between py-2"><span className="text-slate-500">Request Type</span><strong className="text-slate-600">{rectificationType}</strong></div>
              </div>

              <div className="flex flex-col gap-2.5">
                <Button className="w-full flex items-center justify-center gap-2" onClick={() => toast('Rectification acknowledgment downloaded', 'success')}>
                  <FileText size={15} /> Download Acknowledgment Receipt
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
              <strong>Note:</strong> Rectification request status is simulated. In a live system, this connects directly to tax portal database API services.
            </p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
