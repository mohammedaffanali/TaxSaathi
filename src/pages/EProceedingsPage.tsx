import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, Mail, AlertTriangle, Eye, Send, Upload, FileText } from 'lucide-react';
import { Button, Card, Badge, Input } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { Page } from '@/pages';

type Notice = {
  id: string;
  section: string;
  title: string;
  dateSent: string;
  dueDate: string;
  status: 'Action Required' | 'Response Submitted' | 'Closed';
  description: string;
  details: string;
  reasons: string[];
};

const initialNotices: Notice[] = [
  {
    id: 'NT-139-9',
    section: 'Section 139(9)',
    title: 'Defective Return Notice',
    dateSent: '10-08-2026',
    dueDate: '25-08-2026',
    status: 'Action Required',
    description: 'Notice issued due to discrepancy in Gross Total Income and TDS claims.',
    details: 'The tax credit claimed in Schedule TDS does not match the TDS records in Form 26AS. Specifically, deduction from ABC Technologies Pvt Ltd is listed as ₹78,000, while records indicate ₹79,850.',
    reasons: ['TDS claims mismatch with Form 26AS records.', 'Incomplete balance sheet metrics in ITR-3 submission.'],
  },
  {
    id: 'NT-143-1',
    section: 'Section 143(1)(a)',
    title: 'Prima Facie Adjustments Notice',
    dateSent: '02-07-2026',
    dueDate: '17-07-2026',
    status: 'Closed',
    description: 'Intimation of tax liability variance calculation.',
    details: 'Prima facie adjustments notice sent regarding computed deductions under Section 80C. Re-assessment shows standard deduction applied was correct.',
    reasons: ['Taxable income calculation adjustment.'],
  }
];

export function EProceedingsPage() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [notices, setNotices] = useState<Notice[]>(() => {
    const saved = localStorage.getItem('taxsaathi-notices');
    return saved ? JSON.parse(saved) : initialNotices;
  });
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [justification, setJustification] = useState('');
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      toast('Document uploaded to draft response', 'success');
    }
  };

  const submitResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!justification.trim()) {
      toast('Please write a justification explanation', 'error');
      return;
    }
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const updated = notices.map(n => 
        n.id === selectedNotice?.id 
          ? { ...n, status: 'Response Submitted' as const } 
          : n
      );
      setNotices(updated);
      localStorage.setItem('taxsaathi-notices', JSON.stringify(updated));
      setSelectedNotice(null);
      setJustification('');
      setFileName('');
      toast('Response submitted successfully', 'success');
    }, 1500);
  };

  return (
    <Page 
      title="e-Proceedings notice center" 
      description="View notices, query notices issued, and submit legal explanations and documents securely." 
      eyebrow="Compliance Studio"
    >
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <Card className="p-6 md:p-8">
          <div className="space-y-4">
            {notices.map((notice) => (
              <div key={notice.id} className="rounded-xl border border-slate-200 p-5 hover:border-emerald-300 transition duration-300">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Mail size={16} className={notice.status === 'Action Required' ? 'text-rose-600' : 'text-slate-400'} />
                    <span className="text-xs font-bold text-slate-400">{notice.section}</span>
                  </div>
                  <Badge color={
                    notice.status === 'Action Required' ? 'rose' : notice.status === 'Response Submitted' ? 'blue' : 'slate'
                  }>
                    {notice.status}
                  </Badge>
                </div>

                <h2 className="mt-3 font-display text-base font-bold text-slate-800">{notice.title}</h2>
                <p className="mt-1.5 text-xs leading-5 text-slate-500">{notice.description}</p>

                <div className="mt-5 grid grid-cols-2 gap-3 text-[11px] text-slate-400 border-t border-slate-100 pt-4">
                  <span>Date Sent: <strong className="text-slate-700">{notice.dateSent}</strong></span>
                  <span className="text-right">Due Date: <strong className="text-slate-700">{notice.dueDate}</strong></span>
                </div>

                <div className="mt-4 flex justify-end">
                  <Button variant="secondary" className="flex items-center gap-1.5 text-xs py-1.5 px-3" onClick={() => setSelectedNotice(notice)}>
                    <Eye size={13} /> View Notice & Respond
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {selectedNotice && (
            <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/30 p-4 sm:items-center">
              <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lift overflow-y-auto max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                  <div>
                    <Badge color="rose">{selectedNotice.section}</Badge>
                    <h3 className="mt-2 font-display text-xl font-bold text-slate-900">{selectedNotice.title}</h3>
                  </div>
                  <button onClick={() => { setSelectedNotice(null); setJustification(''); setFileName(''); }} className="text-slate-400 hover:text-slate-600">✕</button>
                </div>

                <div className="mt-5 space-y-4 text-xs leading-6 text-slate-600">
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Notice Details:</h4>
                    <p className="mt-1 bg-slate-50 p-3 rounded-lg border border-slate-100 font-mono text-[11px]">{selectedNotice.details}</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Points to Explain:</h4>
                    <ul className="mt-2 space-y-1">
                      {selectedNotice.reasons.map((r, i) => (
                        <li key={i} className="flex gap-2"><AlertTriangle size={14} className="mt-0.5 text-amber-500 shrink-0" /> {r}</li>
                      ))}
                    </ul>
                  </div>

                  {selectedNotice.status === 'Action Required' ? (
                    <form onSubmit={submitResponse} className="border-t border-slate-100 pt-5 space-y-4">
                      <label className="block space-y-1.5">
                        <span className="block text-sm font-semibold text-slate-700">Write your Response Justification</span>
                        <textarea
                          value={justification}
                          onChange={(e) => setJustification(e.target.value)}
                          rows={4}
                          placeholder="Write detailed reconciliation explanation..."
                          className="w-full resize-none rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-emerald-500"
                          required
                        />
                      </label>

                      <div>
                        <span className="block text-xs font-semibold text-slate-700 mb-2">Upload Supporting Evidence (PDF)</span>
                        {fileName ? (
                          <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800 border border-emerald-100">
                            <span className="flex items-center gap-1.5 font-semibold"><FileText size={13} /> {fileName}</span>
                            <button type="button" onClick={() => setFileName('')} className="text-emerald-950 font-bold hover:underline">Remove</button>
                          </div>
                        ) : (
                          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 p-4 hover:bg-slate-50">
                            <Upload size={16} className="text-slate-400" />
                            <span className="text-xs font-bold text-slate-600">Select reconciliation report</span>
                            <input type="file" className="hidden" accept=".pdf" onChange={handleFileUpload} />
                          </label>
                        )}
                      </div>

                      <div className="flex justify-end gap-3 pt-2">
                        <Button type="button" variant="ghost" onClick={() => { setSelectedNotice(null); setJustification(''); setFileName(''); }}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={loading} className="flex items-center gap-1.5">
                          <Send size={14} /> {loading ? 'Submitting justification...' : 'Submit Response'}
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="border-t border-slate-100 pt-5">
                      <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-100 text-emerald-950 flex gap-2">
                        <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />
                        <div>
                          <p className="font-bold">Response Submitted</p>
                          <p className="mt-1 text-slate-500">Your reconciliation response has been submitted and is currently under official review by the assessing officer.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800">
            <ShieldCheck size={18} className="shrink-0 text-blue-600" />
            <p>
              <strong>Note:</strong> Notice studio is a mock environment. Notice responses are saved locally and are not transmitted to the Income Tax Department.
            </p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
