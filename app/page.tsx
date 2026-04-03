'use client';
import { useState } from 'react';

export default function Home() {
  const [jurisdiction, setJurisdiction] = useState('');
  const [assetInventory, setAssetInventory] = useState('');
  const [debtInventory, setDebtInventory] = useState('');
  const [custodySituation, setCustodySituation] = useState('');
  const [incomeEvidence, setIncomeEvidence] = useState('');
  const [negotiationStance, setNegotiationStance] = useState('collaborative');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jurisdiction, assetInventory, debtInventory, custodySituation, incomeEvidence, negotiationStance }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-rose-400">💔</span> AI Divorce Settlement Generator
          </h1>
          <p className="text-gray-400">Generate divorce settlement proposals with property division and custody arrangements</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">State Jurisdiction</label>
            <input type="text" value={jurisdiction} onChange={(e) => setJurisdiction(e.target.value)}
              placeholder="e.g., California, New York, Texas"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Asset Inventory</label>
            <textarea value={assetInventory} onChange={(e) => setAssetInventory(e.target.value)}
              placeholder="List marital assets: real estate, vehicles, bank accounts, retirement accounts, business interests, investments, jewelry, etc."
              rows={4}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Debt Inventory</label>
            <textarea value={debtInventory} onChange={(e) => setDebtInventory(e.target.value)}
              placeholder="List marital debts: mortgages, car loans, credit card debt, student loans, tax liens, etc."
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Custody Situation</label>
            <textarea value={custodySituation} onChange={(e) => setCustodySituation(e.target.value)}
              placeholder="Number of children, ages, current custody arrangement, each parent's involvement, special needs, geographic considerations..."
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Income Evidence</label>
            <textarea value={incomeEvidence} onChange={(e) => setIncomeEvidence(e.target.value)}
              placeholder="Each party's income: salaries, bonuses, self-employment income, investments, government benefits. Include W-2s, tax returns, pay stubs..."
              rows={2}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Negotiation Stance</label>
            <select value={negotiationStance} onChange={(e) => setNegotiationStance(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-rose-500">
              <option value="collaborative">Collaborative / Cooperative</option>
              <option value="mediated">Mediated Settlement</option>
              <option value="contested">Contested / Adversarial</option>
              <option value="negotiated">Negotiated Agreement</option>
            </select>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-rose-600 hover:bg-rose-500 disabled:bg-rose-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            {loading ? 'Generating Settlement Proposal...' : 'Generate Divorce Settlement Proposal'}
          </button>
        </form>

        {error && <div className="mt-6 bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300">{error}</div>}

        {output && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-rose-400">Settlement Proposal</h2>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-sm text-gray-400 hover:text-white bg-gray-800 px-3 py-1 rounded">Copy</button>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 overflow-x-auto">
              <pre className="whitespace-pre-wrap text-sm font-mono text-gray-200">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
