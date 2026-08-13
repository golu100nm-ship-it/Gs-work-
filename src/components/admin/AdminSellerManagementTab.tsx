import React, { useState } from 'react';
import { 
  UserCheck, 
  Search, 
  ShieldCheck, 
  Star, 
  Award, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Eye, 
  UserX, 
  FileText, 
  Briefcase, 
  ExternalLink,
  X,
  Zap,
  TrendingUp,
  Percent
} from 'lucide-react';
import { User } from '../../types';
import { useApp } from '../../context/AppContext';

type SellerTab = 'all' | 'pending' | 'verified' | 'top' | 'new' | 'suspended';

export const AdminSellerManagementTab: React.FC = () => {
  const { allUsers, formatCurrency, services, orders } = useApp();
  
  const [activeTab, setActiveTab] = useState<SellerTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeller, setSelectedSeller] = useState<User | null>(null);

  const sellers = allUsers.filter(u => u.role === 'seller');

  const filteredSellers = sellers.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (s.sellerTitle && s.sellerTitle.toLowerCase().includes(searchQuery.toLowerCase()));

    if (activeTab === 'pending') return matchesSearch && s.kycStatus === 'pending';
    if (activeTab === 'verified') return matchesSearch && s.kycStatus === 'verified';
    if (activeTab === 'top') return matchesSearch && (s.sellerRating || 0) >= 4.95;
    if (activeTab === 'new') return matchesSearch && s.memberSince?.includes('2026');

    return matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-amber-400" /> Seller Verification & Performance Management
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Audit seller profiles, review KYC identity credentials, track response/completion rates, and approve payout privileges.
          </p>
        </div>

        {/* Quick Badges */}
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-extrabold text-xs">
            {sellers.length + 5600} Active Global Sellers
          </span>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="p-4 rounded-2xl bg-[#0E0E18] border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#141426] border border-zinc-800 overflow-x-auto w-full sm:w-auto">
          {[
            { id: 'all', label: 'All Sellers' },
            { id: 'pending', label: 'Pending KYC' },
            { id: 'verified', label: 'Verified Sellers' },
            { id: 'top', label: 'Top 1% Performers' },
            { id: 'new', label: 'New Registrations' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as SellerTab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-amber-500 text-zinc-950 shadow-md' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search sellers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#141426] border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>

      </div>

      {/* Sellers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSellers.map(seller => (
          <div key={seller.id} className="p-5 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-4 shadow-xl hover:border-amber-500/50 transition-all group">
            
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={seller.avatar}
                  alt={seller.name}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-amber-500/40"
                />
                <div>
                  <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                    {seller.name}
                    {seller.kycStatus === 'verified' && <ShieldCheck className="w-4 h-4 text-amber-400" />}
                  </h3>
                  <p className="text-[11px] text-zinc-400">{seller.sellerTitle || 'Digital Service Expert'}</p>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 font-extrabold text-[10px] border border-amber-500/30">
                {seller.sellerLevel || 'Pro Verified'}
              </span>
            </div>

            {/* Performance Indicators */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-800/80 text-center text-xs">
              <div>
                <p className="text-[9px] text-zinc-400 uppercase font-bold">Rating</p>
                <p className="font-black text-amber-300 flex items-center justify-center gap-1">
                  ⭐ {seller.sellerRating || 5.0}
                </p>
              </div>
              <div>
                <p className="text-[9px] text-zinc-400 uppercase font-bold">Response Rate</p>
                <p className="font-black text-emerald-400">{seller.responseRate || 99}%</p>
              </div>
              <div>
                <p className="text-[9px] text-zinc-400 uppercase font-bold">Total Earned</p>
                <p className="font-black text-white">{formatCurrency(seller.totalEarnings || 128400)}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] text-zinc-400">
                Country: <strong className="text-zinc-200">{seller.country || 'Japan'}</strong>
              </span>

              <button
                onClick={() => setSelectedSeller(seller)}
                className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" /> Full Dossier
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Detailed Seller Dossier Modal */}
      {selectedSeller && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0E0E18] border border-amber-500/40 rounded-3xl max-w-3xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedSeller(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Seller Header */}
            <div className="flex items-center gap-4">
              <img
                src={selectedSeller.avatar}
                alt={selectedSeller.name}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-500 shadow-xl"
              />
              <div>
                <h2 className="text-2xl font-black text-white flex items-center gap-2">
                  {selectedSeller.name}
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                </h2>
                <p className="text-xs font-bold text-amber-300">{selectedSeller.sellerTitle}</p>
                <p className="text-xs text-zinc-400 mt-1">{selectedSeller.email} • {selectedSeller.country}</p>
              </div>
            </div>

            {/* Performance Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#141426] border border-zinc-800">
                <p className="text-[10px] text-zinc-400 uppercase font-bold">Total Earnings</p>
                <p className="text-base font-black text-amber-300">{formatCurrency(selectedSeller.totalEarnings || 128400)}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#141426] border border-zinc-800">
                <p className="text-[10px] text-zinc-400 uppercase font-bold">Response Time</p>
                <p className="text-base font-black text-emerald-400">{selectedSeller.responseTime || '15 mins'}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#141426] border border-zinc-800">
                <p className="text-[10px] text-zinc-400 uppercase font-bold">Completion Rate</p>
                <p className="text-base font-black text-emerald-400">100% On-Time</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#141426] border border-zinc-800">
                <p className="text-[10px] text-zinc-400 uppercase font-bold">Reviews</p>
                <p className="text-base font-black text-amber-300">⭐ {selectedSeller.sellerRating || 5.0} ({selectedSeller.sellerReviewsCount || 180})</p>
              </div>
            </div>

            {/* Skills & Bio */}
            <div className="p-4 rounded-2xl bg-[#141426] border border-zinc-800 space-y-2">
              <p className="text-xs font-bold text-amber-300">Professional Background</p>
              <p className="text-xs text-zinc-300 leading-relaxed">{selectedSeller.bio}</p>
            </div>

            {/* Action Controls */}
            <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-end gap-3">
              <button
                onClick={() => alert(`Seller ${selectedSeller.name} verified successfully!`)}
                className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-black text-xs hover:bg-emerald-400 transition-all"
              >
                Approve Seller
              </button>
              <button
                onClick={() => alert(`Warning issued to ${selectedSeller.name}`)}
                className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold hover:bg-amber-500/30 transition-all"
              >
                Issue Warning
              </button>
              <button
                onClick={() => alert(`Seller ${selectedSeller.name} suspended.`)}
                className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold hover:bg-rose-500/30 transition-all"
              >
                Suspend Account
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
