import React, { useState } from 'react';
import { 
  DollarSign, 
  Search, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  ShieldAlert, 
  ArrowUpRight, 
  Building2, 
  Send,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminWithdrawalTab: React.FC = () => {
  const { payoutRequests, approvePayout, formatCurrency } = useApp();
  
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'all'>('pending');

  const filteredPayouts = payoutRequests.filter(p => {
    if (activeTab === 'pending') return p.status === 'pending';
    if (activeTab === 'approved') return p.status === 'approved';
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-amber-400" /> Seller Withdrawal Payout Audit & Disbursement
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Review pending seller withdrawal requests, conduct financial audits, and approve bank wire / crypto USDT payouts.
          </p>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#141426] border border-zinc-800 text-xs">
          <div>
            <p className="text-[10px] text-zinc-400 font-bold uppercase">Pending Payout Queue</p>
            <p className="text-sm font-black text-amber-300">
              {payoutRequests.filter(p => p.status === 'pending').length} Requests
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveTab('pending')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'pending' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'bg-[#141426] text-zinc-400'
          }`}
        >
          Pending Audit Queue ({payoutRequests.filter(p => p.status === 'pending').length})
        </button>
        <button
          onClick={() => setActiveTab('approved')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'approved' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'bg-[#141426] text-zinc-400'
          }`}
        >
          Approved & Completed
        </button>
      </div>

      {/* Payouts Table */}
      <div className="rounded-3xl bg-[#0E0E18] border border-amber-500/20 overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs text-zinc-300">
          <thead className="bg-[#121222] text-amber-300 font-extrabold uppercase text-[10px] tracking-wider border-b border-zinc-800">
            <tr>
              <th className="py-3.5 px-4">Payout ID</th>
              <th className="py-3.5 px-4">Seller Name</th>
              <th className="py-3.5 px-4">Method</th>
              <th className="py-3.5 px-4">Amount</th>
              <th className="py-3.5 px-4">Requested At</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Audit & Approve</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-medium">
            {filteredPayouts.map(payout => (
              <tr key={payout.id} className="hover:bg-[#141426] transition-colors">
                <td className="py-3.5 px-4 font-mono font-bold text-amber-300">{payout.id}</td>
                <td className="py-3.5 px-4 font-bold text-white">{payout.sellerName}</td>
                <td className="py-3.5 px-4 font-semibold text-zinc-300">{payout.method}</td>
                <td className="py-3.5 px-4 font-black text-amber-300 text-sm">{formatCurrency(payout.amount)}</td>
                <td className="py-3.5 px-4 text-zinc-400">{payout.requestedAt}</td>
                <td className="py-3.5 px-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    payout.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {payout.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  {payout.status === 'pending' ? (
                    <button
                      onClick={() => approvePayout(payout.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-500 text-zinc-950 font-black text-xs hover:bg-emerald-400 transition-all shadow-md ml-auto"
                    >
                      Approve & Disburse
                    </button>
                  ) : (
                    <span className="text-[10px] font-bold text-emerald-400 flex items-center justify-end gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Disbursed
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};
