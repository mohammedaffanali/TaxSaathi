import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, ShieldCheck } from 'lucide-react';
import { Button, Card, Input, Select, Badge } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { Page } from '@/pages';

type TanRecord = {
  tan: string;
  name: string;
  category: string;
  state: string;
  city: string;
  address: string;
};

const mockTanDatabase: TanRecord[] = [
  { tan: 'DELA12345B', name: 'ABC Technologies Pvt Ltd', category: 'Corporate / Company', state: 'Delhi', city: 'New Delhi', address: 'Connaught Place, New Delhi' },
  { tan: 'MUMA12345C', name: 'XYZ Bank Ltd', category: 'Corporate / Company', state: 'Maharashtra', city: 'Mumbai', address: 'Bandra Kurla Complex, Mumbai' },
  { tan: 'BLRA98765D', name: 'Tech Solutions India Corp', category: 'Corporate / Company', state: 'Karnataka', city: 'Bengaluru', address: 'Whitefield, Bengaluru' },
  { tan: 'CHNA54321E', name: 'Tamil Nadu Education Board', category: 'Government / State', state: 'Tamil Nadu', city: 'Chennai', address: 'Nungambakkam, Chennai' },
  { tan: 'KOLA11223F', name: 'Kolkata Port Trust', category: 'Government / Central', state: 'West Bengal', city: 'Kolkata', address: 'Strand Road, Kolkata' },
  { tan: 'HYDA44556G', name: 'Aditya Professional Services', category: 'Individual / Sole Proprietorship', state: 'Telangana', city: 'Hyderabad', address: 'Gachibowli, Hyderabad' },
];

export function KnowTanPage() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [searchBy, setSearchBy] = useState<'category' | 'name'>('category');
  const [category, setCategory] = useState('All');
  const [state, setState] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<TanRecord[] | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);

    setTimeout(() => {
      setLoading(false);
      let filtered = mockTanDatabase;

      if (searchBy === 'category') {
        if (category !== 'All') {
          filtered = filtered.filter(r => r.category.includes(category));
        }
      }
      
      if (state !== 'All') {
        filtered = filtered.filter(r => r.state === state);
      }

      if (query.trim()) {
        filtered = filtered.filter(r => 
          r.name.toLowerCase().includes(query.toLowerCase()) || 
          r.tan.toLowerCase().includes(query.toLowerCase())
        );
      }

      setResults(filtered);
      toast(`Search complete. Found ${filtered.length} matches.`, 'success');
    }, 1000);
  };

  const categories = ['All', 'Corporate / Company', 'Government / Central', 'Government / State', 'Individual / Sole Proprietorship'];
  const states = ['All', 'Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Telangana'];

  return (
    <Page 
      title="Know Your TAN Details" 
      description="Lookup the Tax Deduction Account Number (TAN) and organizational registration details of tax deductors." 
      eyebrow="Quick tool"
    >
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <Card className="p-6 md:p-8">
          <div className="flex border-b border-slate-100 mb-6">
            <button
              onClick={() => setSearchBy('category')}
              className={`pb-3 text-sm font-bold border-b-2 px-4 transition ${
                searchBy === 'category' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-400'
              }`}
            >
              Search by Category
            </button>
            <button
              onClick={() => setSearchBy('name')}
              className={`pb-3 text-sm font-bold border-b-2 px-4 transition ${
                searchBy === 'name' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-400'
              }`}
            >
              Search by Name / TAN
            </button>
          </div>

          <form onSubmit={handleSearch} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              {searchBy === 'category' && (
                <Select
                  label="Deductor Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map(c => <option key={c}>{c}</option>)}
                </Select>
              )}
              <Select
                label="State"
                value={state}
                onChange={(e) => setState(e.target.value)}
              >
                {states.map(s => <option key={s}>{s}</option>)}
              </Select>
            </div>

            <Input
              label={searchBy === 'name' ? 'Search by Deductor Name or TAN' : 'Deductor Name Keyword (Optional)'}
              placeholder={searchBy === 'name' ? 'Enter company name or TAN' : 'Example: ABC Technologies'}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <Button type="submit" className="w-full flex items-center justify-center gap-2" disabled={loading}>
              <Search size={15} /> {loading ? 'Searching...' : 'Search TAN Details'}
            </Button>
          </form>

          {results !== null && (
            <div className="mt-8 border-t border-slate-100 pt-6 animate-in">
              <h2 className="font-display text-lg font-bold text-slate-900 mb-4">Search Results ({results.length})</h2>
              {results.length > 0 ? (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        <th className="px-4 py-3">TAN</th>
                        <th className="px-4 py-3">Deductor Name</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Location</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {results.map((record) => (
                        <tr key={record.tan} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3 font-semibold text-emerald-700">{record.tan}</td>
                          <td className="px-4 py-3 font-bold text-slate-800">{record.name}</td>
                          <td className="px-4 py-3 text-slate-500">{record.category}</td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-slate-700">{record.city}, {record.state}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{record.address}</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-slate-500 text-sm">
                  No matching deductors found. Try clearing filters or changing search keywords.
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800">
            <ShieldCheck size={18} className="shrink-0 text-blue-600" />
            <p>
              <strong>Note:</strong> TAN lookup database contains mock entries for demonstration purposes. Real TAN credentials are not updated.
            </p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
