import React, { useState } from 'react';
import { 
  CreditCard, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  XCircle, 
  Download, 
  RefreshCcw, 
  Globe2, 
  DollarSign, 
  ShieldCheck, 
  FileText,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminPaymentManagementTab: React.FC = () => {
  const { formatCurrency, currentCurrency, setCurrentCurrency } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'successful' | 'pending' | 'refunded'>('all');

  const transactions = [
    { id: 'TX-9901', user: 'Sterling Vance', method: 'Credit Card (Visa Infinite)', amount: 1856, status: 'successful', date: '2026-08-12 14:20', currency: 'USD' },
    { id: 'TX-9902', user: 'Elena Rostova', method: 'Bank Wire (SWIFT)', amount: 4500, status: 'successful', date: '2026-08-11 10:00', currency: 'USD' },
    { id: 'TX-9903', user: 'Kaito Tanaka', method: 'Crypto USDT (TRC20)', amount: 2800, status: 'pending', date: '2026-08-10 18:45', currency: 'USD' },
    { id: 'TX-9904', user: 'Vance Capital', method: 'PayPal Business', amount: 1200, status: 'refunded', date: '2026-08-08 12:10', currency: 'USD' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-amber-400" /> Global Payment Gateway & Transaction Logs
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Audit gateway settlements (Stripe, PayPal, Crypto USDT, Bank Wires), multi-currency conversions, and invoice generations.
          </p>
        </div>

        {/* Currency Selector */}
        <div className="flex items-center gap-2 bg-[#141426] p-2 rounded-2xl border border-zinc-800">
          <Globe2 className="w-4 h-4 text-amber-400" />
          <select
            value={currentCurrency}
            onChange={(e) => setCurrentCurrency(e.target.value as any)}
            className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="JPY">JPY (¥)</option>
            <option value="AED">AED (د.إ)</option>
            <option value="INR">INR (₹)</option>
          </select>
        </div>
      </div>

      {/* Gateway Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-[#141426] border border-emerald-500/30">
          <p className="text-[10px] text-zinc-400 uppercase font-bold">Stripe Direct</p>
          <p className="text-sm font-black text-emerald-400">ONLINE (0.01% Latency)</p>
        </div>
        <div className="p-4 rounded-2xl bg-[#141426] border border-emerald-500/30">
          <p className="text-[10px] text-zinc-400 uppercase font-bold">Crypto USDT (TRC20)</p>
          <p className="text-sm font-black text-emerald-400">ONLINE (0.00% Fee)</p>
        </div>
        <div className="p-4 rounded-2xl bg-[#141426] border border-emerald-500/30">
          <p className="text-[10px] text-zinc-400 uppercase font-bold">PayPal Escrow</p>
          <p className="text-sm font-black text-emerald-400">ONLINE</p>
        </div>
        <div className="p-4 rounded-2xl bg-[#141426] border border-emerald-500/30">
          <p className="text-[10px] text-zinc-400 uppercase font-bold">SWIFT Bank Wire</p>
          <p className="text-sm font-black text-emerald-400">ACTIVE</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="rounded-3xl bg-[#0E0E18] border border-amber-500/20 overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs text-zinc-300">
          <thead className="bg-[#121222] text-amber-300 font-extrabold uppercase text-[10px] tracking-wider border-b border-zinc-800">
            <tr>
              <th className="py-3.5 px-4">Transaction ID</th>
              <th className="py-3.5 px-4">User</th>
              <th className="py-3.5 px-4">Payment Method</th>
              <th className="py-3.5 px-4">Amount</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-medium">
            {transactions.map(tx => (
              <tr key={tx.id} className="hover:bg-[#141426] transition-colors">
                <td className="py-3.5 px-4 font-mono font-bold text-amber-300">{tx.id}</td>
                <td className="py-3.5 px-4 font-bold text-white">{tx.user}</td>
                <td className="py-3.5 px-4 text-zinc-300">{tx.method}</td>
                <td className="py-3.5 px-4 font-black text-white">{formatCurrency(tx.amount)}</td>
                <td className="py-3.5 px-4">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    tx.status === 'successful' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {tx.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => alert(`Downloading official PDF Invoice for ${tx.id}`)}
                    className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 font-bold text-xs transition-all flex items-center gap-1 ml-auto"
                  >
                    <Download className="w-3.5 h-3.5" /> PDF Invoice
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};
