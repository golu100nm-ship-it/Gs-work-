import React from 'react';
import { 
  ShieldCheck, 
  Bell, 
  Sparkles, 
  RefreshCw, 
  Lock, 
  ChevronDown, 
  Clock, 
  Activity,
  Award,
  DollarSign
} from 'lucide-react';
import { AdminRole } from './adminTypes';
import { useApp } from '../../context/AppContext';

interface AdminHeaderProps {
  currentAdminRole: AdminRole;
  setCurrentAdminRole: (role: AdminRole) => void;
  unreadNotificationsCount: number;
  onToggleNotificationDrawer: () => void;
  onRunAnomalyScan: () => void;
  isScanning: boolean;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  currentAdminRole,
  setCurrentAdminRole,
  unreadNotificationsCount,
  onToggleNotificationDrawer,
  onRunAnomalyScan,
  isScanning,
}) => {
  const { platformSettings, orders, formatCurrency } = useApp();

  const totalGMV = orders.reduce((acc, o) => acc + o.amount, 0) + 2368000;
  const platformCommRevenue = Math.round(totalGMV * (platformSettings.commissionRate / 100));

  return (
    <header className="bg-[#0A0A12]/95 border-b border-amber-500/20 backdrop-blur-xl sticky top-0 z-30 px-4 sm:px-8 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        {/* Brand & Tagline */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 flex items-center justify-center text-zinc-950 font-black shadow-[0_0_20px_rgba(245,158,11,0.35)] shrink-0 border border-amber-300/50">
            <ShieldCheck className="w-7 h-7" />
          </div>

          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xl font-black text-white tracking-wider flex items-center gap-1.5">
                GS WORK
                <span className="text-amber-400 font-extrabold text-xs px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30">
                  ADMIN SUITE
                </span>
              </span>

              {/* Status Pill */}
              <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                SYSTEM HEALTH 100%
              </span>
            </div>

            <p className="text-xs font-semibold text-amber-400/90 tracking-widest uppercase mt-0.5 flex items-center gap-1">
              <span>Control. Protect. Grow.</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400 normal-case font-normal">Global Executive Suite</span>
            </p>
          </div>
        </div>

        {/* Financial Highlights & Controls */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          
          {/* Role Switcher */}
          <div className="relative group">
            <div className="px-3.5 py-2 rounded-xl bg-[#121220] border border-amber-500/30 text-xs text-white font-bold flex items-center gap-2 cursor-pointer hover:border-amber-400 transition-all shadow-md">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <div className="text-left">
                <p className="text-[9px] text-zinc-400 uppercase leading-none font-medium">Role Privilege</p>
                <p className="text-amber-300 font-extrabold leading-tight">{currentAdminRole}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:rotate-180 transition-transform" />
            </div>

            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-56 bg-[#0E0E18] border border-amber-500/30 rounded-2xl shadow-2xl p-2 hidden group-hover:block z-50 space-y-1 backdrop-blur-2xl">
              {(['Super Admin', 'Finance Admin', 'Support Admin', 'Moderator', 'Marketing Admin', 'Seller Manager'] as AdminRole[]).map(role => (
                <button
                  key={role}
                  onClick={() => setCurrentAdminRole(role)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                    currentAdminRole === role 
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                      : 'text-zinc-300 hover:bg-zinc-800/80 hover:text-white'
                  }`}
                >
                  <span>{role}</span>
                  {currentAdminRole === role && <span className="w-2 h-2 rounded-full bg-amber-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* GMV Summary Pill */}
          <div className="hidden lg:flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#121220] border border-zinc-800 text-xs">
            <div>
              <p className="text-[9px] text-zinc-400 uppercase font-bold">Total Platform GMV</p>
              <p className="text-sm font-black text-white">{formatCurrency(totalGMV)}</p>
            </div>
            <div className="h-6 w-px bg-zinc-800" />
            <div>
              <p className="text-[9px] text-amber-400 uppercase font-bold">Comm. Rev ({platformSettings.commissionRate}%)</p>
              <p className="text-sm font-black text-amber-300">{formatCurrency(platformCommRevenue)}</p>
            </div>
          </div>

          {/* Anomaly Scan Button */}
          <button
            onClick={onRunAnomalyScan}
            disabled={isScanning}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-600/20 border border-amber-500/40 hover:border-amber-400 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-95 disabled:opacity-50 shadow-md"
          >
            <Sparkles className={`w-3.5 h-3.5 text-amber-400 ${isScanning ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{isScanning ? 'Scanning...' : 'AI Anomaly Scan'}</span>
          </button>

          {/* Realtime Notification Bell */}
          <button
            onClick={onToggleNotificationDrawer}
            className="relative p-2.5 rounded-xl bg-[#121220] border border-zinc-800 text-zinc-300 hover:text-amber-300 hover:border-amber-500/30 transition-all"
            title="Real-Time Admin Alerts"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500 text-zinc-950 font-black text-[10px] flex items-center justify-center border-2 border-[#0A0A12] shadow-md animate-pulse">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

        </div>

      </div>
    </header>
  );
};
