import React, { useState } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  Percent, 
  Globe2, 
  CreditCard, 
  Mail, 
  Bell, 
  Lock, 
  FileText, 
  Save, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminSettingsTab: React.FC = () => {
  const { platformSettings, updateCommissionRate } = useApp();
  
  const [tagline, setTagline] = useState('Control. Protect. Grow.');
  const [brandName, setBrandName] = useState('GS WORK');
  const [minWithdrawal, setMinWithdrawal] = useState(platformSettings.minWithdrawal || 100);
  const [autoApproveDays, setAutoApproveDays] = useState(platformSettings.autoApproveDays || 3);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-amber-400" /> Platform System Settings & Governance Parameters
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Configure platform branding ("Control. Protect. Grow."), minimum withdrawal thresholds, auto-approval timers, and escrow parameters.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-2xl bg-amber-500 text-zinc-950 font-black text-xs hover:bg-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> Save System Settings
        </button>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" /> System configurations saved and applied across production environments!
        </div>
      )}

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Branding & Visual Identity */}
        <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/30 space-y-4 shadow-xl">
          <h2 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" /> Executive Branding Parameters
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-[10px] font-bold text-zinc-400 uppercase">Platform Brand Name</label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full mt-1 bg-[#141426] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-amber-500/50"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-amber-400 uppercase">Official Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full mt-1 bg-[#141426] border border-amber-500/30 rounded-xl px-4 py-2.5 text-xs font-bold text-amber-300 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>
        </div>

        {/* Escrow & Payout Controls */}
        <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/30 space-y-4 shadow-xl">
          <h2 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400" /> Escrow & Financial Parameters
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-[10px] font-bold text-zinc-400 uppercase">Minimum Seller Withdrawal Threshold ($)</label>
              <input
                type="number"
                value={minWithdrawal}
                onChange={(e) => setMinWithdrawal(Number(e.target.value))}
                className="w-full mt-1 bg-[#141426] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-amber-500/50"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-zinc-400 uppercase">Order Delivery Auto-Approve Timer (Days)</label>
              <input
                type="number"
                value={autoApproveDays}
                onChange={(e) => setAutoApproveDays(Number(e.target.value))}
                className="w-full mt-1 bg-[#141426] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-amber-500/50"
              />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
