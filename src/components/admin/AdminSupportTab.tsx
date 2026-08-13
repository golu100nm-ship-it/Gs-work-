import React, { useState } from 'react';
import { 
  LifeBuoy, 
  Search, 
  MessageSquare, 
  UserCheck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  Send,
  X
} from 'lucide-react';
import { MOCK_SUPPORT_TICKETS } from './adminMockData';

export const AdminSupportTab: React.FC = () => {
  const [tickets, setTickets] = useState(MOCK_SUPPORT_TICKETS);
  const [selectedTicket, setSelectedTicket] = useState<any | null>(null);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <LifeBuoy className="w-6 h-6 text-amber-400" /> Customer Support Queue & Ticket Management
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Resolve buyer and seller support inquiries, assign priority tickets to support staff, and track resolution SLAs.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-extrabold text-xs">
          {tickets.filter(t => t.status === 'open').length} Open Support Tickets
        </span>
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        {tickets.map(tck => (
          <div key={tck.id} className="p-5 rounded-2xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  tck.priority === 'urgent' ? 'bg-rose-500/20 text-rose-300' : 'bg-yellow-500/20 text-yellow-300'
                }`}>
                  {tck.priority} Priority
                </span>
                <span className="text-xs font-mono font-bold text-amber-400">{tck.id}</span>
                <span className="text-xs text-zinc-400">• {tck.category}</span>
              </div>
              <h3 className="text-sm font-bold text-white">{tck.subject}</h3>
              <p className="text-xs text-zinc-300">{tck.userName} ({tck.userEmail}) • {tck.userRole}</p>
            </div>

            <button
              onClick={() => setSelectedTicket(tck)}
              className="px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold hover:bg-amber-500/20 transition-all shrink-0"
            >
              Open Ticket Thread
            </button>
          </div>
        ))}
      </div>

      {/* Ticket Reply Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0E0E18] border border-amber-500/40 rounded-3xl max-w-xl w-full p-6 space-y-4 relative">
            <button
              onClick={() => setSelectedTicket(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-lg font-black text-white">{selectedTicket.subject}</h2>
            <p className="text-xs text-zinc-400">{selectedTicket.userName} ({selectedTicket.userEmail})</p>

            <div className="p-3 rounded-2xl bg-[#141426] border border-zinc-800 text-xs text-zinc-300">
              Inquiry: Please check escrow release status for Order ORD-98214.
            </div>

            <textarea
              placeholder="Type executive support response..."
              className="w-full h-24 bg-[#141426] border border-zinc-800 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-amber-500/50"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setSelectedTicket(null);
                  alert(`Response sent to ${selectedTicket.userEmail}`);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-black text-xs hover:bg-amber-400 transition-all flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> Send Support Response
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
