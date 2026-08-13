import React, { useState } from 'react';
import { 
  DollarSign, 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  Star, 
  Plus, 
  TrendingUp, 
  ArrowUpRight, 
  MessageSquare, 
  Upload, 
  FileText, 
  Check, 
  Sparkles,
  Building2,
  Bitcoin,
  CreditCard,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Service } from '../types';

export const SellerDashboard: React.FC = () => {
  const { 
    currentUser, 
    services, 
    orders, 
    deliverOrder, 
    formatCurrency, 
    setCurrentView, 
    requestPayout, 
    payoutRequests 
  } = useApp();

  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState<number>(2500);
  const [withdrawMethod, setWithdrawMethod] = useState<'Bank Wire' | 'Crypto USDT' | 'PayPal' | 'Stripe Direct'>('Crypto USDT');

  const [deliverModalOrderId, setDeliverModalOrderId] = useState<string | null>(null);
  const [deliveryNotes, setDeliveryNotes] = useState<string>('Here are your final deliverables according to the agreed project scope.');

  const sellerServices = services.filter(s => s.sellerId === currentUser.id || s.sellerName === currentUser.name);
  const sellerOrders = orders.filter(o => o.sellerId === currentUser.id || o.sellerName === currentUser.name);

  const activeOrders = sellerOrders.filter(o => o.status === 'in_progress' || o.status === 'in_revision');
  const deliveredOrders = sellerOrders.filter(o => o.status === 'delivered');
  const completedOrders = sellerOrders.filter(o => o.status === 'completed');

  const totalEarningsUSD = currentUser.totalEarnings || 128400;

  const handleDeliverSubmit = () => {
    if (!deliverModalOrderId) return;
    deliverOrder(deliverModalOrderId, deliveryNotes, [
      { name: 'gs_production_build_v1.zip', size: '18.4 MB', url: '#' },
      { name: 'DOCUMENTATION.pdf', size: '1.2 MB', url: '#' },
    ]);
    setDeliverModalOrderId(null);
  };

  const handleWithdrawSubmit = () => {
    requestPayout(withdrawAmount, withdrawMethod);
    setIsWithdrawModalOpen(false);
  };

  return (
    <div className="py-10 bg-[#08080C] min-h-screen space-y-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header & Quick Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white">Seller Studio</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold text-[10px] uppercase">
                {currentUser.sellerLevel || 'Pro Verified'}
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">Manage services, deliver active orders & track financial growth</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsWithdrawModalOpen(true)}
              className="px-5 py-3 rounded-2xl bg-[#141424] hover:bg-[#18182D] text-amber-300 font-bold text-xs border border-amber-500/30 transition-all flex items-center gap-2"
            >
              <DollarSign className="w-4 h-4 text-amber-400" />
              <span>Withdraw Earnings</span>
            </button>

            <button
              onClick={() => setCurrentView('create-service')}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-zinc-950 font-black text-xs shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Service</span>
            </button>
          </div>
        </div>

        {/* Financials & Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="p-5 rounded-2xl bg-[#0E0E18] border border-amber-500/20 space-y-1">
            <span className="text-[10px] font-bold uppercase text-zinc-400 tracking-wider">Total Net Revenue</span>
            <p className="text-2xl font-black text-amber-400">{formatCurrency(totalEarningsUSD)}</p>
            <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +18.4% this month
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0E0E18] border border-amber-500/20 space-y-1">
            <span className="text-[10px] font-bold uppercase text-zinc-400 tracking-wider">Active Orders</span>
            <p className="text-2xl font-black text-white">{activeOrders.length}</p>
            <p className="text-[10px] text-amber-400 font-semibold">{deliveredOrders.length} pending client approval</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0E0E18] border border-amber-500/20 space-y-1">
            <span className="text-[10px] font-bold uppercase text-zinc-400 tracking-wider">Seller Rating</span>
            <p className="text-2xl font-black text-amber-300 flex items-center gap-1">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" /> {currentUser.sellerRating || 4.98}
            </p>
            <p className="text-[10px] text-zinc-400">{currentUser.sellerReviewsCount || 184} positive reviews</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0E0E18] border border-amber-500/20 space-y-1">
            <span className="text-[10px] font-bold uppercase text-zinc-400 tracking-wider">Response Rate</span>
            <p className="text-2xl font-black text-emerald-400">{currentUser.responseRate || 99}%</p>
            <p className="text-[10px] text-zinc-400">Avg. response {currentUser.responseTime || '30 mins'}</p>
          </div>

        </div>

        {/* Active Orders Section */}
        <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-amber-400" /> Active Orders Requiring Work
            </h2>
            <span className="text-xs font-bold text-amber-400">{activeOrders.length} Active</span>
          </div>

          {activeOrders.length === 0 ? (
            <p className="text-xs text-zinc-400 text-center py-6">No pending orders waiting for delivery.</p>
          ) : (
            <div className="space-y-4">
              {activeOrders.map(order => (
                <div key={order.id} className="p-4 rounded-2xl bg-[#141424] border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-amber-400">{order.id}</span>
                      <span className="text-xs font-bold text-white line-clamp-1">{order.serviceTitle}</span>
                    </div>
                    <p className="text-xs text-zinc-400">Buyer: {order.clientName} • Due: {order.deliveryDueDate}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-base font-black text-amber-300">{formatCurrency(order.amount)}</span>
                    <button
                      onClick={() => setDeliverModalOrderId(order.id)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold text-xs shadow-md"
                    >
                      Deliver Work
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* My Services List */}
        <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> My Active Marketplace Services ({sellerServices.length})
            </h2>

            <button
              onClick={() => setCurrentView('create-service')}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Add New
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sellerServices.map(srv => (
              <div key={srv.id} className="p-4 rounded-2xl bg-[#141424] border border-zinc-800 space-y-3">
                <img src={srv.thumbnail} alt="" className="w-full h-32 rounded-xl object-cover" />
                <h3 className="text-xs font-bold text-white line-clamp-2">{srv.title}</h3>
                <div className="flex justify-between items-center text-xs pt-2 border-t border-zinc-800">
                  <span className="text-zinc-400">{srv.salesCount} Sales</span>
                  <span className="font-bold text-amber-400">{formatCurrency(srv.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Deliver Work Modal */}
      {deliverModalOrderId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="w-full max-w-lg bg-[#0E0E18] border border-amber-500/30 rounded-3xl p-6 space-y-5">
            <h2 className="text-lg font-bold text-white">Deliver Work For Order {deliverModalOrderId}</h2>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400">Delivery Notes & Instructions</label>
              <textarea
                value={deliveryNotes}
                onChange={(e) => setDeliveryNotes(e.target.value)}
                className="w-full h-28 bg-[#141424] text-white text-xs rounded-xl p-3 border border-zinc-800 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#141424] border border-dashed border-amber-500/30 text-center">
              <Upload className="w-6 h-6 text-amber-400 mx-auto mb-1" />
              <p className="text-xs font-semibold text-zinc-200">Attached Deliverable Files</p>
              <p className="text-[10px] text-zinc-400">gs_production_build_v1.zip (18.4 MB)</p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeliverModalOrderId(null)}
                className="flex-1 py-3 rounded-xl bg-zinc-900 text-zinc-400 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleDeliverSubmit}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black text-xs shadow-lg"
              >
                Submit Deliverables
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Withdraw Modal */}
      {isWithdrawModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="w-full max-w-md bg-[#0E0E18] border border-amber-500/30 rounded-3xl p-6 space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-zinc-800">
              <h2 className="text-lg font-bold text-white">Withdraw Earnings</h2>
              <button onClick={() => setIsWithdrawModalOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400">Amount (USD)</label>
              <input
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                className="w-full bg-[#141424] text-white font-bold text-lg rounded-xl p-3 border border-zinc-800"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400">Payout Method</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Crypto USDT', 'Bank Wire', 'PayPal', 'Stripe Direct'] as const).map(m => (
                  <button
                    key={m}
                    onClick={() => setWithdrawMethod(m)}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                      withdrawMethod === m ? 'bg-amber-500/20 text-amber-300 border-amber-400' : 'bg-[#141424] text-zinc-400 border-zinc-800'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleWithdrawSubmit}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black text-xs shadow-lg"
            >
              Submit Withdrawal Request
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
