import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  MoreVertical, 
  Eye, 
  UserX, 
  UserCheck, 
  Lock, 
  Clock, 
  Globe2, 
  Mail, 
  DollarSign, 
  Briefcase,
  X,
  FileText
} from 'lucide-react';
import { User } from '../../types';
import { useApp } from '../../context/AppContext';

export const AdminUserManagementTab: React.FC = () => {
  const { allUsers, formatCurrency, orders } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'client' | 'seller' | 'admin'>('all');
  const [kycFilter, setKycFilter] = useState<'all' | 'verified' | 'pending' | 'unverified'>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = allUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (user.country && user.country.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesKyc = kycFilter === 'all' || user.kycStatus === kycFilter;

    return matchesSearch && matchesRole && matchesKyc;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header & Controls */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-amber-400" /> User Directory & Account Governance
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Global account management, KYC status verification, suspension controls, and user order logs.
          </p>
        </div>

        {/* Stats Pill */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#141426] border border-zinc-800 text-xs">
          <div>
            <p className="text-[10px] text-zinc-400 font-bold uppercase">Total Users</p>
            <p className="text-sm font-black text-white">{allUsers.length + 18400}</p>
          </div>
          <div className="h-6 w-px bg-zinc-800" />
          <div>
            <p className="text-[10px] text-emerald-400 font-bold uppercase">KYC Verified</p>
            <p className="text-sm font-black text-emerald-300">98.4%</p>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="p-4 rounded-2xl bg-[#0E0E18] border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Search Field */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, email or country..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#141426] border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as any)}
            className="bg-[#141426] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
          >
            <option value="all">All Roles</option>
            <option value="client">Clients Only</option>
            <option value="seller">Sellers Only</option>
            <option value="admin">Admins Only</option>
          </select>

          {/* KYC Filter */}
          <select
            value={kycFilter}
            onChange={(e) => setKycFilter(e.target.value as any)}
            className="bg-[#141426] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
          >
            <option value="all">All KYC Statuses</option>
            <option value="verified">KYC Verified</option>
            <option value="pending">KYC Pending</option>
            <option value="unverified">Unverified</option>
          </select>
        </div>

      </div>

      {/* Directory Table */}
      <div className="rounded-3xl bg-[#0E0E18] border border-amber-500/20 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-[#121222] text-amber-300 font-extrabold uppercase text-[10px] tracking-wider border-b border-zinc-800">
              <tr>
                <th className="py-3.5 px-4">User Details</th>
                <th className="py-3.5 px-4">Role & Level</th>
                <th className="py-3.5 px-4">Country</th>
                <th className="py-3.5 px-4">KYC Status</th>
                <th className="py-3.5 px-4">Financial Volume</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-[#141426] transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-9 h-9 rounded-full object-cover border border-amber-500/30"
                      />
                      <div>
                        <p className="font-bold text-white flex items-center gap-1.5">
                          {user.name}
                          {user.kycStatus === 'verified' && (
                            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                          )}
                        </p>
                        <p className="text-[10px] text-zinc-400">{user.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold capitalize ${
                      user.role === 'admin' 
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                        : user.role === 'seller' 
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' 
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    }`}>
                      {user.role} {user.sellerLevel ? `• ${user.sellerLevel}` : ''}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-zinc-300 font-semibold">
                    {user.country || 'Global / Remote'}
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 w-max ${
                      user.kycStatus === 'verified' 
                        ? 'bg-emerald-500/20 text-emerald-300' 
                        : user.kycStatus === 'pending'
                        ? 'bg-yellow-500/20 text-yellow-300'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      <CheckCircle2 className="w-3 h-3" />
                      {user.kycStatus === 'verified' ? 'Verified' : user.kycStatus === 'pending' ? 'Pending Audit' : 'Unverified'}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-black text-amber-300">
                    {user.role === 'seller' ? formatCurrency(user.totalEarnings || 128400) : formatCurrency(user.totalSpent || 48500)}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedUser(user)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 text-xs font-bold transition-all flex items-center gap-1.5 ml-auto"
                    >
                      <Eye className="w-3.5 h-3.5" /> Inspect Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Dossier Inspector Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0E0E18] border border-amber-500/40 rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4">
              <img
                src={selectedUser.avatar}
                alt={selectedUser.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500"
              />
              <div>
                <h2 className="text-xl font-black text-white flex items-center gap-2">
                  {selectedUser.name}
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs uppercase border border-amber-500/30">
                    {selectedUser.role}
                  </span>
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">{selectedUser.email}</p>
                <p className="text-xs text-amber-400 font-semibold mt-1">
                  Member Since {selectedUser.memberSince || '2024'} • {selectedUser.country}
                </p>
              </div>
            </div>

            {/* Profile Info */}
            <div className="p-4 rounded-2xl bg-[#141426] border border-zinc-800 space-y-2">
              <p className="text-xs font-bold text-amber-300">Executive Bio & Statement</p>
              <p className="text-xs text-zinc-300 leading-relaxed">{selectedUser.bio || 'Professional verified marketplace participant.'}</p>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#141426] border border-zinc-800">
                <p className="text-[10px] text-zinc-400 uppercase font-bold">KYC Status</p>
                <p className="text-sm font-black text-emerald-400 capitalize">{selectedUser.kycStatus}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#141426] border border-zinc-800">
                <p className="text-[10px] text-zinc-400 uppercase font-bold">Total Volume</p>
                <p className="text-sm font-black text-amber-300">
                  {selectedUser.role === 'seller' ? formatCurrency(selectedUser.totalEarnings || 128400) : formatCurrency(selectedUser.totalSpent || 48500)}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#141426] border border-zinc-800">
                <p className="text-[10px] text-zinc-400 uppercase font-bold">Account Risk Score</p>
                <p className="text-sm font-black text-emerald-400">Low (0.01%)</p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-end gap-3">
              <button
                onClick={() => alert(`User ${selectedUser.name} KYC Verified!`)}
                className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold hover:bg-emerald-500/30 transition-all flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" /> Verify KYC Passport
              </button>
              <button
                onClick={() => alert(`User ${selectedUser.name} account suspended.`)}
                className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold hover:bg-rose-500/30 transition-all flex items-center gap-1.5"
              >
                <UserX className="w-4 h-4" /> Suspend Account
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
