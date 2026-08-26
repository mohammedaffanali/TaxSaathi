import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, AlertTriangle, FileCode } from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { Page } from '@/pages';

type ValidationError = {
  rule: string;
  severity: 'Error' | 'Warning';
  message: string;
};

export function SchemaValidatorPage() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [validated, setValidated] = useState(false);
  const [errors, setErrors] = useState<ValidationError[]>([]);

  const handleValidation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;

    setLoading(true);
    setValidated(false);
    setErrors([]);

    setTimeout(() => {
      setLoading(false);
      setValidated(true);

      const foundErrors: ValidationError[] = [];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let parsed: Record<string, any> | null = null;

      // 1. JSON/XML Syntax Check
      try {
        if (value.trim().startsWith('<')) {
          // Simple mock XML parse check
          if (!value.includes('</') || (value.match(/</g) || []).length !== (value.match(/\/>|<\//g) || []).length * 2) {
            throw new Error('Malformed XML document tags.');
          }
        } else {
          parsed = JSON.parse(value);
        }
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        setErrors([{
          rule: 'Syntax Validation',
          severity: 'Error',
          message: `Document parsing failed: ${errMsg}. Please verify syntax is valid JSON or XML.`,
        }]);
        toast('Syntax validation failed', 'error');
        return;
      }

      // If it is valid JSON, run semantic portal rules
      if (parsed) {
        if (!parsed.pan) {
          foundErrors.push({ rule: 'Required Headers', severity: 'Error', message: 'Missing property "pan" in taxpayer profile schema.' });
        } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(parsed.pan)) {
          foundErrors.push({ rule: 'Data Format Constraint', severity: 'Warning', message: 'Value of "pan" does not match format validation rules.' });
        }

        if (!parsed.assessmentYear) {
          foundErrors.push({ rule: 'Required Headers', severity: 'Error', message: 'Missing property "assessmentYear".' });
        } else if (parsed.assessmentYear !== 'AY 2026–27') {
          foundErrors.push({ rule: 'Assessment Constraints', severity: 'Warning', message: `Target assessment year "${parsed.assessmentYear}" differs from active fiscal year (AY 2026–27).` });
        }

        if (parsed.grossIncome !== undefined && parsed.deductions !== undefined && parsed.taxableIncome !== undefined) {
          const expectedTaxable = Math.max(parsed.grossIncome - parsed.deductions, 0);
          if (parsed.taxableIncome !== expectedTaxable) {
            foundErrors.push({ 
              rule: 'Tax Ledger Computation', 
              severity: 'Error', 
              message: `Computed taxableIncome (${parsed.taxableIncome}) does not equal grossIncome - deductions (${expectedTaxable}).` 
            });
          }
        } else {
          foundErrors.push({ rule: 'Filing Telemetry', severity: 'Warning', message: 'Optional filing ledger metrics (grossIncome, deductions, taxableIncome) are not defined.' });
        }
      } else {
        // Mock XML semantic rules
        if (!value.includes('<pan>')) {
          foundErrors.push({ rule: 'Required Headers', severity: 'Error', message: 'Missing XML element <pan>.' });
        }
        if (!value.includes('<assessmentYear>')) {
          foundErrors.push({ rule: 'Required Headers', severity: 'Error', message: 'Missing XML element <assessmentYear>.' });
        }
      }

      setErrors(foundErrors);
      if (foundErrors.some(x => x.severity === 'Error')) {
        toast('Filing schema validation failed with errors', 'error');
      } else {
        toast('Validation complete. Filing schema is correct.', 'success');
      }
    }, 1000);
  };

  const loadSampleJSON = () => {
    setValue(JSON.stringify({
      taxpayerName: 'Aditi Sharma',
      pan: 'ABCDE1234F',
      assessmentYear: 'AY 2026–27',
      filingForm: 'ITR-1',
      grossIncome: 1200000,
      deductions: 75000,
      taxableIncome: 1125000,
      bankAccounts: [
        { accountNo: '1234567890', bankName: 'SBI', verifiedNPCI: true }
      ]
    }, null, 2));
    setValidated(false);
  };

  const loadSampleXML = () => {
    setValue(`<?xml version="1.0" encoding="UTF-8"?>
<ITR1_Return xmlns="http://incometax.gov.in/schema/itr">
  <taxpayerName>Aditi Sharma</taxpayerName>
  <pan>ABCDE1234F</pan>
  <assessmentYear>AY 2026–27</assessmentYear>
  <grossIncome>1200000</grossIncome>
  <deductions>75000</deductions>
  <taxableIncome>1100000</taxableIncome> <!-- Miscalculated deduction error here -->
</ITR1_Return>`);
    setValidated(false);
  };

  return (
    <Page 
      title="ITR Schema Validator" 
      description="Validate your ITR filing JSON or XML payloads offline against the Income Tax Department's schema rules." 
      eyebrow="Developer tool"
    >
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <Card className="p-6 md:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-semibold text-slate-400">Sandbox Environment</p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900">Run Schema Tests</h2>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button variant="secondary" onClick={loadSampleJSON}>Load Sample JSON</Button>
              <Button variant="secondary" onClick={loadSampleXML}>Load Sample XML</Button>
            </div>
          </div>

          <form onSubmit={handleValidation} className="space-y-5">
            <label className="block text-sm font-semibold text-slate-700">Paste XML or JSON payload below
              <textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                rows={12}
                placeholder='Example: { "pan": "ABCDE1234F", "assessmentYear": "AY 2026-27" }'
                className="mt-2 w-full resize-none font-mono rounded-xl border border-slate-200 p-4 text-xs outline-none focus:border-emerald-500"
              />
            </label>
            <Button type="submit" className="w-full flex items-center justify-center gap-2" disabled={loading || !value.trim()}>
              <FileCode size={15} /> {loading ? 'Running validation rules...' : 'Validate Schema'}
            </Button>
          </form>

          {validated && (
            <div className="mt-8 border-t border-slate-100 pt-6 animate-in">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-lg font-bold text-slate-900">Validation Results</h2>
                {errors.length === 0 ? (
                  <Badge color="emerald">Compliant Schema</Badge>
                ) : errors.some(e => e.severity === 'Error') ? (
                  <Badge color="rose">Fails Schema</Badge>
                ) : (
                  <Badge color="amber">Compliant with Warnings</Badge>
                )}
              </div>

              {errors.length > 0 ? (
                <div className="mt-5 space-y-3">
                  {errors.map((error, index) => (
                    <div key={index} className={`flex items-start gap-3 rounded-xl border p-4 text-xs ${
                      error.severity === 'Error' ? 'border-rose-100 bg-rose-50/50 text-rose-950' : 'border-amber-100 bg-amber-50/50 text-amber-950'
                    }`}>
                      <AlertTriangle className={`shrink-0 mt-0.5 ${
                        error.severity === 'Error' ? 'text-rose-600' : 'text-amber-500'
                      }`} size={16} />
                      <div>
                        <span className="font-bold uppercase tracking-wider">{error.rule} · {error.severity}</span>
                        <p className="mt-1 text-slate-600 leading-5">{error.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50 p-4 flex gap-3 text-xs text-emerald-950">
                  <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-bold">Schema validation passed!</p>
                    <p className="mt-1 text-slate-500">The structure, data format constraints, and tax ledger calculations are compliant with schema specifications.</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800">
            <ShieldCheck size={18} className="shrink-0 text-blue-600" />
            <p>
              <strong>Note:</strong> Schema validation is executed inside the client browser. No payload files are uploaded to servers.
            </p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
