import React, { useState } from 'react';
import { 
  Scale, 
  Search, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  MessageSquare, 
  DollarSign, 
  Eye, 
  UserX, 
  AlertTriangle,
  X
} from 'lucide-react';
import { Dispute } from '../../types';
import { useApp } from '../../context/AppContext';

export const AdminDisputeTab: React.FC = () => {
  const { disputes, resolveDispute, formatCurrency } = useApp();
  
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null);

  const mockDisputesList: Dispute[] = disputes.length > 0 ? disputes : [
    {
      id: 'DISP-401',
      orderId: 'ORD-98214',
      serviceTitle: 'I will design a professional dark mode UI/UX design system in Figma',
      clientName: 'Sterling Vance',
      sellerName: 'Elena Rostova',
      reason: 'Requested custom responsive view adjustments for mobile breakpoint.',
      status: 'open',
      amount: 1856,
      createdAt: '2026-08-11',
    },
    {
      id: 'DISP-402',
      orderId: 'ORD-98215',
      serviceTitle: 'I will develop a custom AI Agent framework & RAG pipeline for your business',
      clientName: 'Sterling Vance',
      sellerName: 'Kaito Tanaka',
      reason: 'Docker container port mapping consultation.',
      status: 'open',
      amount: 1536,
      createdAt: '2026-08-10',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Scale className="w-6 h-6 text-amber-400" /> Dispute Arbitration & Escrow Refund Center
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Review buyer/seller escrow disputes, inspect chat evidence, arbitrate refunds, or issue official policy warnings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 font-extrabold text-xs">
            {mockDisputesList.filter(d => d.status === 'open').length} Open Disputes Queue
          </span>
        </div>
      </div>

      {/* Disputes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockDisputesList.map(disp => (
          <div key={disp.id} className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-4 shadow-xl">
            
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-amber-400">{disp.id} • Order {disp.orderId}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                disp.status === 'open' ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'
              }`}>
                {disp.status}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white line-clamp-1">{disp.serviceTitle}</h3>
              <p className="text-xs text-zinc-300 mt-1 italic bg-[#141426] p-3 rounded-xl border border-zinc-800">
                "{disp.reason}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-zinc-800">
              <div>
                <p className="text-[10px] text-zinc-400 font-bold uppercase">Client</p>
                <p className="font-extrabold text-white">{disp.clientName}</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-400 font-bold uppercase">Seller</p>
                <p className="font-extrabold text-white">{disp.sellerName}</p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-zinc-800">
              <span className="text-sm font-black text-amber-300">{formatCurrency(disp.amount)}</span>
              <button
                onClick={() => setSelectedDispute(disp)}
                className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" /> Arbitrate Evidence
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Dispute Arbitration Modal */}
      {selectedDispute && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0E0E18] border border-amber-500/40 rounded-3xl max-w-xl w-full p-6 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setSelectedDispute(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-400" /> Executive Arbitration Panel
            </h2>

            <div className="p-4 rounded-2xl bg-[#141426] border border-zinc-800 space-y-2 text-xs">
              <p className="text-amber-300 font-bold">Dispute Cause & Evidence Statement</p>
              <p className="text-zinc-200">{selectedDispute.reason}</p>
            </div>

            <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-end gap-3">
              <button
                onClick={() => {
                  resolveDispute(selectedDispute.id, 'client');
                  setSelectedDispute(null);
                  alert(`Resolved in favor of Client ${selectedDispute.clientName}. Refund issued.`);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-black text-xs hover:bg-emerald-400 transition-all"
              >
                Approve Full Client Refund
              </button>

              <button
                onClick={() => {
                  resolveDispute(selectedDispute.id, 'seller');
                  setSelectedDispute(null);
                  alert(`Resolved in favor of Seller ${selectedDispute.sellerName}. Escrow released.`);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold hover:bg-amber-500/30 transition-all"
              >
                Release Escrow to Seller
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
