import React, { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  BarChart3, 
  PieChart, 
  Globe2, 
  Award, 
  ArrowUpRight, 
  Filter, 
  Calendar,
  Layers,
  RefreshCcw,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COUNTRY_MARKET_STATS } from './adminMockData';

type TimeFilter = 'Today' | '7 Days' | '30 Days' | '3 Months' | '1 Year';

export const AdminAnalyticsTab: React.FC = () => {
  const { platformSettings, formatCurrency, categories, services } = useApp();
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('30 Days');

  // Dynamic Multiplier based on Time Filter
  const multiplier = timeFilter === 'Today' ? 0.033 : timeFilter === '7 Days' ? 0.23 : timeFilter === '30 Days' ? 1.0 : timeFilter === '3 Months' ? 3.1 : 12.0;

  const baseGMV = 2368000 * multiplier;
  const platformCommission = Math.round(baseGMV * (platformSettings.commissionRate / 100));
  const sellerEarnings = Math.round(baseGMV * ((100 - platformSettings.commissionRate) / 100));
  const refundAmount = Math.round(12400 * multiplier);
  const withdrawalAmount = Math.round(485000 * multiplier);

  // Revenue Trend Data Points
  const trendPoints = [
    { label: 'P1', gmv: baseGMV * 0.12, comm: platformCommission * 0.12 },
    { label: 'P2', gmv: baseGMV * 0.15, comm: platformCommission * 0.15 },
    { label: 'P3', gmv: baseGMV * 0.11, comm: platformCommission * 0.11 },
    { label: 'P4', gmv: baseGMV * 0.18, comm: platformCommission * 0.18 },
    { label: 'P5', gmv: baseGMV * 0.22, comm: platformCommission * 0.22 },
    { label: 'P6', gmv: baseGMV * 0.22, comm: platformCommission * 0.22 },
  ];

  const maxPoint = Math.max(...trendPoints.map(p => p.gmv));

  // Top Sellers
  const topSellers = [
    { name: 'Elena Rostova', title: 'Master Seller • UI/UX', country: 'Switzerland 🇨🇭', gmv: 215000 * multiplier, rating: 5.0, orders: 242 },
    { name: 'Kaito Tanaka', title: 'Pro Verified • AI Architect', country: 'Japan 🇯🇵', gmv: 128400 * multiplier, rating: 4.98, orders: 184 },
    { name: 'Sterling Vance', title: 'Enterprise Buyer', country: 'United States 🇺🇸', gmv: 98000 * multiplier, rating: 4.95, orders: 88 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header & Filter Controls */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-amber-400" />
            GS WORK Executive Financial & Revenue Analytics
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Global volume tracking, platform commission take rate ({platformSettings.commissionRate}%), seller disbursements & geographical analytics.
          </p>
        </div>

        {/* Time Filters */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#141426] border border-zinc-800 self-stretch sm:self-auto overflow-x-auto">
          {(['Today', '7 Days', '30 Days', '3 Months', '1 Year'] as TimeFilter[]).map(tf => (
            <button
              key={tf}
              onClick={() => setTimeFilter(tf)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                timeFilter === tf 
                  ? 'bg-amber-500 text-zinc-950 shadow-md' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Financial Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/20 via-[#141426] to-[#0E0E18] border border-amber-500/40 space-y-1 shadow-xl">
          <p className="text-[10px] font-extrabold uppercase text-amber-400 tracking-wider">Gross Merchandise Value (GMV)</p>
          <p className="text-2xl font-black text-white">{formatCurrency(baseGMV)}</p>
          <p className="text-[10px] text-zinc-400 flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3 text-emerald-400" /> +24.8% vs previous {timeFilter}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#141426] border border-amber-500/30 space-y-1">
          <p className="text-[10px] font-extrabold uppercase text-amber-300 tracking-wider">Platform Take Rate ({platformSettings.commissionRate}%)</p>
          <p className="text-2xl font-black text-amber-300">{formatCurrency(platformCommission)}</p>
          <p className="text-[10px] text-zinc-400">Net Platform Revenue</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#141426] border border-emerald-500/30 space-y-1">
          <p className="text-[10px] font-extrabold uppercase text-emerald-400 tracking-wider">Seller Net Earnings</p>
          <p className="text-2xl font-black text-emerald-300">{formatCurrency(sellerEarnings)}</p>
          <p className="text-[10px] text-zinc-400">80% - 75% Disbursed Volume</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#141426] border border-zinc-800 space-y-1">
          <p className="text-[10px] font-extrabold uppercase text-zinc-400 tracking-wider">Withdrawal Disbursed</p>
          <p className="text-2xl font-black text-white">{formatCurrency(withdrawalAmount)}</p>
          <p className="text-[10px] text-zinc-400">Bank Wire & Crypto USDT</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#141426] border border-rose-500/20 space-y-1">
          <p className="text-[10px] font-extrabold uppercase text-rose-400 tracking-wider">Refund Volume</p>
          <p className="text-2xl font-black text-rose-300">{formatCurrency(refundAmount)}</p>
          <p className="text-[10px] text-zinc-400">0.05% Escrow Dispute Rate</p>
        </div>

      </div>

      {/* Main Revenue Trend Visualizer Chart */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-zinc-800 pb-4">
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-amber-400" /> Revenue & Take-Rate Timeline ({timeFilter})
            </h2>
            <p className="text-xs text-zinc-400">Comparative GMV Volume vs GS WORK Platform Commission Revenue</p>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold">
            <span className="flex items-center gap-2 text-white">
              <span className="w-3 h-3 rounded bg-amber-400" /> Platform Revenue ({platformSettings.commissionRate}%)
            </span>
            <span className="flex items-center gap-2 text-zinc-400">
              <span className="w-3 h-3 rounded bg-zinc-700" /> Gross Marketplace GMV
            </span>
          </div>
        </div>

        {/* Custom SVG/CSS Bar Chart Visualizer */}
        <div className="h-64 flex items-end justify-between gap-3 pt-6 px-2">
          {trendPoints.map((pt, i) => {
            const heightPercent = Math.round((pt.gmv / maxPoint) * 100);
            const commHeightPercent = Math.round((pt.comm / maxPoint) * 100);

            return (
              <div key={i} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                
                {/* Hover Tooltip */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-12 bg-[#1A1A30] border border-amber-500/40 text-amber-300 px-3 py-1.5 rounded-xl text-[10px] font-bold z-20 whitespace-nowrap shadow-xl pointer-events-none">
                  GMV: {formatCurrency(pt.gmv)} | Comm: {formatCurrency(pt.comm)}
                </div>

                <div className="w-full max-w-[48px] bg-zinc-800/80 rounded-2xl relative overflow-hidden flex flex-col justify-end transition-all group-hover:bg-zinc-700/80" style={{ height: `${heightPercent}%` }}>
                  <div 
                    className="w-full bg-gradient-to-t from-amber-600 via-amber-400 to-yellow-300 rounded-t-2xl shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all"
                    style={{ height: `${commHeightPercent}%` }}
                  />
                </div>

                <span className="text-[10px] font-bold text-zinc-400 mt-2">
                  Period {i + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Categories & Top Countries Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Top Earning Categories */}
        <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center justify-between">
            <span className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-amber-400" /> Top Earning Categories
            </span>
            <span className="text-xs text-amber-400 font-mono">12 Active Sectors</span>
          </h2>

          <div className="space-y-3">
            {categories.slice(0, 5).map((cat, idx) => {
              const catRevenue = Math.round((baseGMV * (0.35 - idx * 0.06)));
              const share = Math.round((catRevenue / baseGMV) * 100);

              return (
                <div key={cat.id} className="p-3.5 rounded-2xl bg-[#141426] border border-zinc-800/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400" /> {cat.name}
                    </span>
                    <span className="font-mono font-bold text-amber-300">{formatCurrency(catRevenue)} ({share}%)</span>
                  </div>

                  <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 rounded-full" style={{ width: `${share}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Countries Revenue Map Leaderboard */}
        <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-amber-400" /> Top Countries by Revenue
            </span>
            <span className="text-xs text-emerald-400 font-bold">+28% YoY Global Growth</span>
          </h2>

          <div className="space-y-2.5">
            {COUNTRY_MARKET_STATS.slice(0, 5).map((c, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-[#141426] border border-zinc-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{c.flag}</span>
                  <div>
                    <p className="font-bold text-white">{c.country}</p>
                    <p className="text-[10px] text-zinc-400">{c.users.toLocaleString()} Users • {c.sellers.toLocaleString()} Sellers</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-extrabold text-amber-300">{formatCurrency(c.revenue * multiplier)}</p>
                  <span className="text-[10px] font-bold text-emerald-400">{c.growth}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Top 1% Sellers Leaderboard */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" /> Top 1% Marketplace Performers & Volume Leaders
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topSellers.map((seller, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#141426] border border-amber-500/30 space-y-3 relative overflow-hidden">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 font-black text-sm flex items-center justify-center border border-amber-500/40">
                  #{idx + 1}
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">{seller.name}</h3>
                  <p className="text-[11px] text-zinc-400">{seller.title}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                <div>
                  <p className="text-[10px] text-zinc-400 uppercase font-bold">Total Volume</p>
                  <p className="text-sm font-black text-amber-300">{formatCurrency(seller.gmv)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-zinc-400 uppercase font-bold">Rating / Orders</p>
                  <p className="text-xs font-bold text-white">⭐ {seller.rating} ({seller.orders} orders)</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
