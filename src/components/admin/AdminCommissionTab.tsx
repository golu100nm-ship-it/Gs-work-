import React, { useState } from 'react';
import { 
  Percent, 
  DollarSign, 
  Sliders, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Save, 
  Layers, 
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminCommissionTab: React.FC = () => {
  const { platformSettings, updateCommissionRate, formatCurrency, categories } = useApp();
  
  const [currentRate, setCurrentRate] = useState<number>(platformSettings.commissionRate);
  const [simulationGMV, setSimulationGMV] = useState<number>(1000000); // $1,000,000 GMV
  const [saveSuccess, setSaveSuccess] = useState(false);

  const simulatedRevenue = Math.round(simulationGMV * (currentRate / 100));
  const simulatedSellerPayout = Math.round(simulationGMV * ((100 - currentRate) / 100));

  const handleSaveRate = () => {
    updateCommissionRate(currentRate);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Percent className="w-6 h-6 text-amber-400" /> Platform Commission Rate Engine
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Configure the default GS WORK platform commission rate between <strong className="text-amber-300 font-black">25.0% and 30.0%</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black">
            Active Rate: {platformSettings.commissionRate}.0%
          </span>
        </div>
      </div>

      {/* Main Rate Control Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Slider & Presets */}
        <div className="lg:col-span-2 p-8 rounded-3xl bg-[#0E0E18] border border-amber-500/30 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-white">Adjust Commission Rate</h2>
              <p className="text-xs text-zinc-400">Strict policy constraint: Allowed range is 25.0% to 30.0%</p>
            </div>
            <span className="text-3xl font-black text-amber-300 font-mono">{currentRate}.0%</span>
          </div>

          {/* Slider */}
          <div className="space-y-3 pt-2">
            <input
              type="range"
              min={25}
              max={30}
              step={1}
              value={currentRate}
              onChange={(e) => setCurrentRate(Number(e.target.value))}
              className="w-full accent-amber-500 bg-zinc-800 h-3 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-xs font-mono font-bold text-zinc-400">
              <span>25% (Min)</span>
              <span>26%</span>
              <span>27%</span>
              <span>28% (Default)</span>
              <span>29%</span>
              <span>30% (Max)</span>
            </div>
          </div>

          {/* Preset Buttons */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Rate Quick Presets</p>
            <div className="grid grid-cols-6 gap-2">
              {[25, 26, 27, 28, 29, 30].map(r => (
                <button
                  key={r}
                  onClick={() => setCurrentRate(r)}
                  className={`py-2 rounded-xl text-xs font-black transition-all border ${
                    currentRate === r 
                      ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)]' 
                      : 'bg-[#141426] text-zinc-300 border-zinc-800 hover:border-amber-500/40'
                  }`}
                >
                  {r}%
                </button>
              ))}
            </div>
          </div>

          {/* Save Action */}
          <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
            <p className="text-xs text-zinc-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> Changes apply to all new buyer orders automatically.
            </p>

            <button
              onClick={handleSaveRate}
              className="px-6 py-3 rounded-2xl bg-amber-500 text-zinc-950 font-black text-xs hover:bg-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Commission Rate ({currentRate}%)
            </button>
          </div>

          {saveSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Platform Commission Rate updated to {currentRate}% in production!
            </div>
          )}

        </div>

        {/* Live Simulator Card */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-[#121222] via-[#0E0E18] to-[#121222] border border-amber-500/30 space-y-6 shadow-2xl">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-extrabold text-white">Live Revenue Impact Simulator</h2>
          </div>

          {/* GMV Model Options */}
          <div className="space-y-2">
            <p className="text-[10px] text-zinc-400 uppercase font-bold">Simulated GMV Volume Model</p>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: '$10k', val: 10000 },
                { label: '$100k', val: 100000 },
                { label: '$1M', val: 1000000 },
              ].map(m => (
                <button
                  key={m.label}
                  onClick={() => setSimulationGMV(m.val)}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    simulationGMV === m.val ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-zinc-800/60 text-zinc-400'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="p-4 rounded-2xl bg-[#141426] border border-amber-500/30">
              <p className="text-[10px] text-amber-400 uppercase font-bold">Platform Take Revenue ({currentRate}%)</p>
              <p className="text-2xl font-black text-amber-300">{formatCurrency(simulatedRevenue)}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#141426] border border-emerald-500/30">
              <p className="text-[10px] text-emerald-400 uppercase font-bold">Seller Net Disbursed ({100 - currentRate}%)</p>
              <p className="text-2xl font-black text-emerald-300">{formatCurrency(simulatedSellerPayout)}</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
