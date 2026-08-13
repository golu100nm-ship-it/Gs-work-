import React from 'react';
import { 
  Globe2, 
  Users, 
  UserCheck, 
  TrendingUp, 
  ArrowUpRight, 
  MapPin, 
  Compass, 
  DollarSign, 
  Layers 
} from 'lucide-react';
import { COUNTRY_MARKET_STATS } from './adminMockData';
import { useApp } from '../../context/AppContext';

export const AdminGlobalMarketplaceTab: React.FC = () => {
  const { formatCurrency } = useApp();

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Globe2 className="w-6 h-6 text-amber-400" /> Global Marketplace Distribution & Regional Hubs
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Analyze global buyer & seller geographical distribution, regional GMV velocity, and currency demand heatmaps.
          </p>
        </div>

        <span className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-extrabold text-xs">
          140+ Countries Served
        </span>
      </div>

      {/* Regional Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {COUNTRY_MARKET_STATS.map((m, idx) => (
          <div key={idx} className="p-5 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-4 shadow-xl hover:border-amber-500/50 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{m.flag}</span>
                <h3 className="text-base font-black text-white">{m.country}</h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-[10px]">
                {m.growth}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 py-2 border-y border-zinc-800 text-center text-xs">
              <div>
                <p className="text-[9px] text-zinc-400 uppercase font-bold">Clients</p>
                <p className="font-extrabold text-white">{m.users.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[9px] text-zinc-400 uppercase font-bold">Sellers</p>
                <p className="font-extrabold text-amber-300">{m.sellers.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[9px] text-zinc-400 uppercase font-bold">GMV Volume</p>
                <p className="font-extrabold text-emerald-400">{formatCurrency(m.revenue)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
