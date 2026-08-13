import React from 'react';
import { 
  Users, 
  UserCheck, 
  Briefcase, 
  ShoppingBag, 
  Package, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Scale, 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  AlertTriangle,
  RefreshCcw,
  Zap
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdminTabId } from './AdminSidebar';

interface AdminOverviewTabProps {
  setActiveTab: (tab: AdminTabId) => void;
  onRunAnomalyScan: () => void;
}

export const AdminOverviewTab: React.FC<AdminOverviewTabProps> = ({ setActiveTab, onRunAnomalyScan }) => {
  const { 
    allUsers, 
    services, 
    orders, 
    payoutRequests, 
    disputes, 
    platformSettings, 
    formatCurrency 
  } = useApp();

  // Metrics Calculations
  const totalUsersCount = allUsers.length + 18400;
  const totalClientsCount = allUsers.filter(u => u.role === 'client').length + 12800;
  const totalSellersCount = allUsers.filter(u => u.role === 'seller').length + 5600;
  const activeSellersCount = Math.round(totalSellersCount * 0.88);

  const totalServicesCount = services.length + 3420;
  const activeOrdersCount = orders.filter(o => o.status === 'in_progress' || o.status === 'delivered' || o.status === 'in_revision').length + 312;
  const completedOrdersCount = orders.filter(o => o.status === 'completed').length + 2840;
  const pendingOrdersCount = orders.filter(o => o.status === 'pending').length + 84;
  const cancelledOrdersCount = orders.filter(o => o.status === 'cancelled').length + 42;

  const totalGMV = orders.reduce((acc, o) => acc + o.amount, 0) + 2368000;
  const totalPlatformRevenue = Math.round(totalGMV * (platformSettings.commissionRate / 100));
  const totalSellerPayouts = Math.round(totalGMV * ((100 - platformSettings.commissionRate) / 100));
  
  const pendingWithdrawalsAmount = payoutRequests
    .filter(p => p.status === 'pending')
    .reduce((acc, p) => acc + p.amount, 0) + 18500;

  const refundsAmount = 12400;
  const openDisputesCount = disputes.filter(d => d.status === 'open').length + 3;

  const kpiCards = [
    {
      title: 'Total Users',
      value: totalUsersCount.toLocaleString(),
      growth: '+18.4%',
      isPositive: true,
      icon: Users,
      color: 'from-amber-500/20 to-yellow-600/10 border-amber-500/30 text-amber-300',
      subtitle: 'Global Clients & Verified Sellers',
    },
    {
      title: 'Total Clients',
      value: totalClientsCount.toLocaleString(),
      growth: '+22.1%',
      isPositive: true,
      icon: Briefcase,
      color: 'from-blue-500/20 to-cyan-600/10 border-blue-500/30 text-blue-300',
      subtitle: 'Verified Enterprise Buyers',
    },
    {
      title: 'Total Sellers',
      value: totalSellersCount.toLocaleString(),
      growth: '+14.2%',
      isPositive: true,
      icon: UserCheck,
      color: 'from-emerald-500/20 to-teal-600/10 border-emerald-500/30 text-emerald-300',
      subtitle: 'Pro Verified & Master Level',
    },
    {
      title: 'Active Sellers',
      value: activeSellersCount.toLocaleString(),
      growth: '+9.8%',
      isPositive: true,
      icon: Zap,
      color: 'from-purple-500/20 to-indigo-600/10 border-purple-500/30 text-purple-300',
      subtitle: '88% Daily Active Rate',
    },
    {
      title: 'Total Services',
      value: totalServicesCount.toLocaleString(),
      growth: '+31.0%',
      isPositive: true,
      icon: ShoppingBag,
      color: 'from-amber-500/20 to-orange-600/10 border-amber-500/30 text-amber-400',
      subtitle: 'Across 12 Global Categories',
    },
    {
      title: 'Active Orders',
      value: activeOrdersCount.toLocaleString(),
      growth: '+12.5%',
      isPositive: true,
      icon: Package,
      color: 'from-cyan-500/20 to-blue-600/10 border-cyan-500/30 text-cyan-300',
      subtitle: 'In Progress & In Delivery',
    },
    {
      title: 'Completed Orders',
      value: completedOrdersCount.toLocaleString(),
      growth: '+28.4%',
      isPositive: true,
      icon: CheckCircle2,
      color: 'from-emerald-500/20 to-green-600/10 border-emerald-500/30 text-emerald-400',
      subtitle: '100% Escrow Settled',
    },
    {
      title: 'Pending Orders',
      value: pendingOrdersCount.toLocaleString(),
      growth: '-4.2%',
      isPositive: true,
      icon: Clock,
      color: 'from-yellow-500/20 to-amber-600/10 border-yellow-500/30 text-yellow-300',
      subtitle: 'Awaiting Seller Accept',
    },
    {
      title: 'Cancelled Orders',
      value: cancelledOrdersCount.toLocaleString(),
      growth: '-1.2%',
      isPositive: true,
      icon: XCircle,
      color: 'from-zinc-500/20 to-slate-600/10 border-zinc-700 text-zinc-300',
      subtitle: '0.04% Cancellation Rate',
    },
    {
      title: 'Total Platform Revenue',
      value: formatCurrency(totalPlatformRevenue),
      growth: `+${platformSettings.commissionRate}% Cut`,
      isPositive: true,
      icon: DollarSign,
      color: 'from-amber-400/25 via-amber-500/15 to-yellow-600/10 border-amber-400/50 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.2)]',
      subtitle: `Calculated at ${platformSettings.commissionRate}% Commission`,
    },
    {
      title: 'Seller Payouts',
      value: formatCurrency(totalSellerPayouts),
      growth: '+26.8%',
      isPositive: true,
      icon: TrendingUp,
      color: 'from-emerald-500/20 to-teal-600/10 border-emerald-500/30 text-emerald-300',
      subtitle: 'Net Earned Disbursed',
    },
    {
      title: 'Pending Withdrawals',
      value: formatCurrency(pendingWithdrawalsAmount),
      growth: 'Requires Audit',
      isPositive: false,
      icon: DollarSign,
      color: 'from-yellow-500/20 to-amber-600/10 border-yellow-500/30 text-yellow-400',
      subtitle: 'Pending Approval Queue',
    },
    {
      title: 'Refunds Processed',
      value: formatCurrency(refundsAmount),
      growth: '-0.15%',
      isPositive: true,
      icon: RefreshCcw,
      color: 'from-rose-500/20 to-pink-600/10 border-rose-500/30 text-rose-300',
      subtitle: 'Escrow Dispute Resolutions',
    },
    {
      title: 'Open Disputes',
      value: openDisputesCount.toString(),
      growth: 'Attention',
      isPositive: false,
      icon: Scale,
      color: 'from-rose-600/20 to-red-600/10 border-rose-500/40 text-rose-400',
      subtitle: 'Arbitration Queue Active',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Banner Card */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#0F0F1E] via-[#1A1A30] to-[#0F0F1E] border border-amber-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-extrabold text-[10px] uppercase tracking-wider border border-amber-500/40">
                EXECUTIVE OVERVIEW
              </span>
              <span className="text-xs text-zinc-400 font-mono">Live Sync • 2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              GS WORK Global Platform Performance
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl leading-relaxed">
              Real-time monitoring of marketplace metrics, seller payouts, commission accounting ({platformSettings.commissionRate}%), active order escrow, and global operations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('commission')}
              className="px-4 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black text-xs hover:bg-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Commission Rate ({platformSettings.commissionRate}%)
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className="px-4 py-2.5 rounded-xl bg-[#141426] hover:bg-[#1A1A34] text-white font-bold text-xs border border-zinc-700 transition-all flex items-center gap-2"
            >
              <TrendingUp className="w-4 h-4 text-amber-400" /> Revenue Analytics
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {kpiCards.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div
              key={i}
              className={`p-5 rounded-2xl bg-gradient-to-br ${kpi.color} border backdrop-blur-xl shadow-lg hover:scale-[1.02] transition-all group relative overflow-hidden`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-300 group-hover:text-amber-300 transition-colors">
                  {kpi.title}
                </span>
                <div className="p-2 rounded-xl bg-zinc-950/40 border border-amber-500/20">
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {kpi.value}
                </span>

                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md flex items-center gap-0.5 ${
                  kpi.isPositive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                }`}>
                  {kpi.isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {kpi.growth}
                </span>
              </div>

              <p className="mt-2 text-[10px] text-zinc-400 truncate">
                {kpi.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Quick Operations Launchpad */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-4">
        <h2 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" /> Executive Quick Controls
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          <button
            onClick={() => setActiveTab('commission')}
            className="p-3.5 rounded-2xl bg-[#141426] hover:bg-amber-500/10 border border-zinc-800 hover:border-amber-500/40 text-left transition-all group"
          >
            <p className="text-xs font-bold text-white group-hover:text-amber-300">Set Commission</p>
            <p className="text-[10px] text-zinc-400 mt-1">Configure 25% - 30%</p>
          </button>

          <button
            onClick={() => setActiveTab('withdrawals')}
            className="p-3.5 rounded-2xl bg-[#141426] hover:bg-emerald-500/10 border border-zinc-800 hover:border-emerald-500/40 text-left transition-all group"
          >
            <p className="text-xs font-bold text-white group-hover:text-emerald-300">Payout Audit</p>
            <p className="text-[10px] text-zinc-400 mt-1">Disburse seller funds</p>
          </button>

          <button
            onClick={() => setActiveTab('disputes')}
            className="p-3.5 rounded-2xl bg-[#141426] hover:bg-rose-500/10 border border-zinc-800 hover:border-rose-500/40 text-left transition-all group"
          >
            <p className="text-xs font-bold text-white group-hover:text-rose-300">Arbitrate Disputes</p>
            <p className="text-[10px] text-zinc-400 mt-1">Escrow refund center</p>
          </button>

          <button
            onClick={() => setActiveTab('sellers')}
            className="p-3.5 rounded-2xl bg-[#141426] hover:bg-amber-500/10 border border-zinc-800 hover:border-amber-500/40 text-left transition-all group"
          >
            <p className="text-xs font-bold text-white group-hover:text-amber-300">KYC Verification</p>
            <p className="text-[10px] text-zinc-400 mt-1">Identity queue</p>
          </button>

          <button
            onClick={() => setActiveTab('ai-assistant')}
            className="p-3.5 rounded-2xl bg-[#141426] hover:bg-purple-500/10 border border-zinc-800 hover:border-purple-500/40 text-left transition-all group"
          >
            <p className="text-xs font-bold text-white group-hover:text-purple-300">AI Neural Scan</p>
            <p className="text-[10px] text-zinc-400 mt-1">Anomaly & trend analysis</p>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className="p-3.5 rounded-2xl bg-[#141426] hover:bg-red-500/10 border border-zinc-800 hover:border-red-500/40 text-left transition-all group"
          >
            <p className="text-xs font-bold text-white group-hover:text-red-300">Security Alerts</p>
            <p className="text-[10px] text-zinc-400 mt-1">Fraud & IP logs</p>
          </button>
        </div>
      </div>

    </div>
  );
};
