import React from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Users, 
  UserCheck, 
  ShoppingBag, 
  Package, 
  CreditCard, 
  Percent, 
  DollarSign, 
  Scale, 
  ShieldAlert, 
  Bot, 
  LifeBuoy, 
  Megaphone, 
  Globe2, 
  Settings, 
  UserCog,
  ChevronRight
} from 'lucide-react';

export type AdminTabId = 
  | 'overview' 
  | 'analytics' 
  | 'users' 
  | 'sellers' 
  | 'services' 
  | 'orders' 
  | 'payments' 
  | 'commission' 
  | 'withdrawals' 
  | 'disputes' 
  | 'security' 
  | 'ai-assistant' 
  | 'support' 
  | 'marketing' 
  | 'global' 
  | 'settings' 
  | 'roles';

interface AdminSidebarProps {
  activeTab: AdminTabId;
  setActiveTab: (tab: AdminTabId) => void;
  pendingWithdrawalsCount: number;
  pendingKycCount: number;
  openDisputesCount: number;
  openTicketsCount: number;
}

interface NavItem {
  id: AdminTabId;
  label: string;
  icon: React.ElementType;
  badge?: number;
  badgeColor?: string;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  setActiveTab,
  pendingWithdrawalsCount,
  pendingKycCount,
  openDisputesCount,
  openTicketsCount,
}) => {
  const navSections: { sectionTitle: string; items: NavItem[] }[] = [
    {
      sectionTitle: 'Core Operations',
      items: [
        { id: 'overview', label: 'Admin Overview', icon: LayoutDashboard },
        { id: 'analytics', label: 'Revenue Analytics', icon: TrendingUp },
        { id: 'ai-assistant', label: 'AI Admin Assistant', icon: Bot, badge: 1, badgeColor: 'bg-amber-500 text-zinc-950 font-black' },
      ],
    },
    {
      sectionTitle: 'Marketplace Directory',
      items: [
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'sellers', label: 'Seller Management', icon: UserCheck, badge: pendingKycCount, badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30' },
        { id: 'services', label: 'Service Catalog', icon: ShoppingBag },
        { id: 'orders', label: 'Order Management', icon: Package },
      ],
    },
    {
      sectionTitle: 'Financial Control',
      items: [
        { id: 'payments', label: 'Payment Gateway', icon: CreditCard },
        { id: 'commission', label: 'Commission (25%-30%)', icon: Percent },
        { id: 'withdrawals', label: 'Withdrawal Payouts', icon: DollarSign, badge: pendingWithdrawalsCount, badgeColor: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' },
      ],
    },
    {
      sectionTitle: 'Risk, Support & Security',
      items: [
        { id: 'disputes', label: 'Dispute & Refund', icon: Scale, badge: openDisputesCount, badgeColor: 'bg-rose-500/20 text-rose-300 border border-rose-500/30' },
        { id: 'security', label: 'Security Center', icon: ShieldAlert },
        { id: 'support', label: 'Customer Support', icon: LifeBuoy, badge: openTicketsCount, badgeColor: 'bg-blue-500/20 text-blue-300 border border-blue-500/30' },
      ],
    },
    {
      sectionTitle: 'Growth & System',
      items: [
        { id: 'marketing', label: 'Marketing Control', icon: Megaphone },
        { id: 'global', label: 'Global Marketplace', icon: Globe2 },
        { id: 'settings', label: 'Platform Settings', icon: Settings },
        { id: 'roles', label: 'Admin Roles (RBAC)', icon: UserCog },
      ],
    },
  ];

  return (
    <aside className="w-full lg:w-72 bg-[#0A0A12]/90 border-r border-amber-500/15 p-4 shrink-0 space-y-6 overflow-y-auto">
      
      {navSections.map((sec, idx) => (
        <div key={idx} className="space-y-1.5">
          <h3 className="px-3 text-[10px] font-black uppercase text-amber-400/80 tracking-widest">
            {sec.sectionTitle}
          </h3>

          <div className="space-y-1">
            {sec.items.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-transparent text-amber-300 border-l-2 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]'
                      : 'text-zinc-400 hover:text-white hover:bg-[#121220]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-zinc-500'}`} />
                    <span>{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] ${item.badgeColor || 'bg-amber-500 text-zinc-950 font-black'}`}>
                        {item.badge}
                      </span>
                    )}
                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-amber-400" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Admin Quick Tagline Footer */}
      <div className="pt-4 border-t border-zinc-800/80 px-3">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-[#121222] to-[#0A0A12] border border-amber-500/20 text-center space-y-1">
          <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">GS WORK SYSTEM</p>
          <p className="text-[11px] font-extrabold text-white">"Control. Protect. Grow."</p>
          <p className="text-[9px] text-zinc-500">v4.8 Executive Edition</p>
        </div>
      </div>

    </aside>
  );
};
