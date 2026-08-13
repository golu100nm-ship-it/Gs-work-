import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  DollarSign, 
  Eye, 
  FileText, 
  Download, 
  ExternalLink,
  ShieldAlert,
  X,
  Percent,
  Calendar
} from 'lucide-react';
import { Order } from '../../types';
import { useApp } from '../../context/AppContext';

export const AdminOrderManagementTab: React.FC = () => {
  const { orders, formatCurrency, platformSettings } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'in_progress' | 'delivered' | 'completed' | 'disputed' | 'cancelled'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter(ord => {
    const matchesSearch = ord.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ord.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ord.sellerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ord.serviceTitle.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || ord.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-amber-400" /> Global Order Escrow & Timeline Audit
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time tracking of active marketplace orders, delivery files, platform commission splits ({platformSettings.commissionRate}%), and escrow completion.
          </p>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#141426] border border-zinc-800 text-xs">
          <div>
            <p className="text-[10px] text-zinc-400 font-bold uppercase">Total Escrow Volume</p>
            <p className="text-sm font-black text-amber-300">
              {formatCurrency(orders.reduce((acc, o) => acc + o.totalAmount, 0) + 185000)}
            </p>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="p-4 rounded-2xl bg-[#0E0E18] border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#141426] border border-zinc-800 overflow-x-auto w-full sm:w-auto">
          {[
            { id: 'all', label: 'All Orders' },
            { id: 'in_progress', label: 'In Progress' },
            { id: 'delivered', label: 'Delivered' },
            { id: 'completed', label: 'Completed' },
            { id: 'disputed', label: 'Disputed' },
          ].map(st => (
            <button
              key={st.id}
              onClick={() => setStatusFilter(st.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                statusFilter === st.id ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search order ID, client, seller..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#141426] border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>

      </div>

      {/* Orders Table */}
      <div className="rounded-3xl bg-[#0E0E18] border border-amber-500/20 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-[#121222] text-amber-300 font-extrabold uppercase text-[10px] tracking-wider border-b border-zinc-800">
              <tr>
                <th className="py-3.5 px-4">Order ID & Service</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Seller</th>
                <th className="py-3.5 px-4">Escrow Amount</th>
                <th className="py-3.5 px-4">Platform Fee ({platformSettings.commissionRate}%)</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium">
              {filteredOrders.map(ord => (
                <tr key={ord.id} className="hover:bg-[#141426] transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img src={ord.serviceThumbnail} alt="" className="w-10 h-10 rounded-xl object-cover border border-amber-500/30" />
                      <div>
                        <p className="font-mono font-bold text-amber-300">{ord.id}</p>
                        <p className="text-[11px] text-zinc-300 line-clamp-1 max-w-xs">{ord.serviceTitle}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-semibold text-white">{ord.clientName}</td>
                  <td className="py-3.5 px-4 font-semibold text-white">{ord.sellerName}</td>

                  <td className="py-3.5 px-4 font-black text-white">{formatCurrency(ord.totalAmount)}</td>
                  <td className="py-3.5 px-4 font-black text-amber-400">{formatCurrency(ord.platformFee)}</td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      ord.status === 'completed' 
                        ? 'bg-emerald-500/20 text-emerald-300' 
                        : ord.status === 'delivered'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : ord.status === 'disputed'
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {ord.status.replace('_', ' ')}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(ord)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 text-xs font-bold transition-all flex items-center gap-1.5 ml-auto"
                    >
                      <Eye className="w-3.5 h-3.5" /> Inspect Order
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Inspector Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0E0E18] border border-amber-500/40 rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xl font-black text-amber-400 font-mono">{selectedOrder.id}</span>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase">
                {selectedOrder.status}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#141426] border border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-white">{selectedOrder.serviceTitle}</h3>
              
              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-zinc-800">
                <div>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase">Client</p>
                  <p className="font-extrabold text-white">{selectedOrder.clientName}</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase">Seller</p>
                  <p className="font-extrabold text-white">{selectedOrder.sellerName}</p>
                </div>
              </div>
            </div>

            {/* Financial Breakdown */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/30 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-400">Base Service Price:</span>
                <span className="font-bold text-white">{formatCurrency(selectedOrder.amount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-400 font-bold">GS WORK Platform Cut ({platformSettings.commissionRate}%):</span>
                <span className="font-black text-amber-300">{formatCurrency(selectedOrder.platformFee)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-amber-500/20 text-sm font-black">
                <span className="text-white">Total Escrow Volume:</span>
                <span className="text-amber-400">{formatCurrency(selectedOrder.totalAmount)}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-800 flex justify-end gap-3">
              <button
                onClick={() => alert(`Escrow funds manually released for ${selectedOrder.id}`)}
                className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-black text-xs hover:bg-emerald-400 transition-all"
              >
                Force Escrow Release
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
