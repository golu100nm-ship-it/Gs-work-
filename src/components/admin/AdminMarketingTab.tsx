import React, { useState } from 'react';
import { 
  Megaphone, 
  Sparkles, 
  Tag, 
  Send, 
  Plus, 
  Trash2, 
  Eye, 
  CheckCircle2, 
  Percent, 
  Layers 
} from 'lucide-react';
import { MOCK_CAMPAIGNS } from './adminMockData';

export const AdminMarketingTab: React.FC = () => {
  const [campaigns, setCampaigns] = useState(MOCK_CAMPAIGNS);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(15);

  const handleCreateCoupon = () => {
    if (!newCouponCode.trim()) return;
    const newCmp = {
      id: `CMP-${Math.floor(100 + Math.random() * 900)}`,
      title: `Promo Code ${newCouponCode.toUpperCase()} (${discountPercent}% Off)`,
      type: 'coupon' as const,
      code: newCouponCode.toUpperCase(),
      discountPercent,
      status: 'active' as const,
      impressions: 0,
      conversions: 0,
      startDate: new Date().toISOString().substring(0, 10),
      endDate: '2026-12-31',
    };
    setCampaigns([newCmp, ...campaigns]);
    setNewCouponCode('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-amber-400" /> Marketing, Banners & Global Promo Control
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage homepage promotional hero banners, issue promo coupons, broadcast push notifications, and highlight featured services.
          </p>
        </div>
      </div>

      {/* Promo Code Generator Panel */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/30 space-y-4 shadow-xl">
        <h2 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
          <Tag className="w-4 h-4 text-amber-400" /> Create Platform Discount Promo Code
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Promo Code (e.g. GSGOLD2026)"
            value={newCouponCode}
            onChange={(e) => setNewCouponCode(e.target.value)}
            className="bg-[#141426] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50"
          />

          <select
            value={discountPercent}
            onChange={(e) => setDiscountPercent(Number(e.target.value))}
            className="bg-[#141426] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
          >
            <option value={10}>10% Discount</option>
            <option value={15}>15% Discount</option>
            <option value={20}>20% Discount</option>
            <option value={25}>25% Discount</option>
          </select>

          <button
            onClick={handleCreateCoupon}
            className="px-4 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black text-xs hover:bg-amber-400 transition-all flex items-center justify-center gap-2 shadow-md"
          >
            <Plus className="w-4 h-4" /> Issue Promo Code
          </button>
        </div>
      </div>

      {/* Campaigns List */}
      <div className="space-y-3">
        <h2 className="text-sm font-extrabold text-white uppercase tracking-wider">Active Marketing Campaigns</h2>

        <div className="space-y-3">
          {campaigns.map(cmp => (
            <div key={cmp.id} className="p-5 rounded-2xl bg-[#0E0E18] border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-extrabold text-[10px] uppercase border border-amber-500/30">
                  {cmp.type}
                </span>
                <h3 className="text-sm font-bold text-white mt-1">{cmp.title}</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Code: <strong className="text-amber-300 font-mono">{cmp.code || 'BANNER'}</strong> • Impressions: {cmp.impressions.toLocaleString()}</p>
              </div>

              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs">
                ACTIVE
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
