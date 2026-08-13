import React, { useState } from 'react';
import { 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  RotateCcw, 
  Download, 
  Heart, 
  Sparkles, 
  FileText, 
  Search, 
  Star, 
  ShieldCheck, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';

export const ClientDashboard: React.FC = () => {
  const { 
    currentUser, 
    orders, 
    approveOrder, 
    requestRevision, 
    openDispute, 
    services, 
    favorites, 
    formatCurrency, 
    setCurrentView, 
    setSelectedService 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'active' | 'completed' | 'favorites' | 'history'>('active');
  const [selectedDeliveryOrder, setSelectedDeliveryOrder] = useState<Order | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('Exceptional quality and timely delivery! Highly recommended.');

  const clientOrders = orders.filter(o => o.clientId === currentUser.id);
  const activeOrders = clientOrders.filter(o => o.status === 'in_progress' || o.status === 'delivered' || o.status === 'in_revision' || o.status === 'disputed');
  const completedOrders = clientOrders.filter(o => o.status === 'completed' || o.status === 'cancelled');

  const favoriteServices = services.filter(s => favorites.includes(s.id));

  const handleApprove = (orderId: string) => {
    approveOrder(orderId, reviewRating, reviewComment);
    setSelectedDeliveryOrder(null);
  };

  return (
    <div className="py-10 bg-[#08080C] min-h-screen space-y-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Welcome Section */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-[#0E0E18] via-[#141424] to-[#0E0E18] border border-amber-500/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-5">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-amber-500/50 shadow-xl"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-white">Welcome, {currentUser.name}</h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-[10px] uppercase">
                    Verified Buyer
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">Manage your active projects, deliverable approvals & payment history</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="px-4 py-3 rounded-2xl bg-[#18182B] border border-zinc-800 text-right">
                <p className="text-[10px] font-bold text-zinc-400 uppercase">Total Investment</p>
                <p className="text-lg font-black text-amber-400">{formatCurrency(currentUser.totalSpent || 48500)}</p>
              </div>

              <button
                onClick={() => setCurrentView('categories')}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black text-xs shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Find Services</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex items-center gap-3 border-b border-zinc-800 pb-3 overflow-x-auto">
          <button
            onClick={() => setActiveTab('active')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'active' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Active Orders ({activeOrders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('completed')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'completed' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Completed Orders ({completedOrders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'favorites' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Saved Favorites ({favoriteServices.length})</span>
          </button>
        </div>

        {/* Active Orders List View */}
        {activeTab === 'active' && (
          <div className="space-y-4">
            {activeOrders.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-[#0E0E18] border border-amber-500/20">
                <p className="text-zinc-400 text-sm">No active orders in progress right now.</p>
                <button
                  onClick={() => setCurrentView('categories')}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs"
                >
                  Explore Digital Marketplace
                </button>
              </div>
            ) : (
              activeOrders.map(order => (
                <div key={order.id} className="p-6 rounded-2xl bg-[#0E0E18] border border-amber-500/20 hover:border-amber-400/50 transition-all space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-amber-400 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20">
                        {order.id}
                      </span>
                      <span className={`text-xs font-bold uppercase px-2.5 py-0.5 rounded-full ${
                        order.status === 'delivered' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      }`}>
                        {order.status.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-zinc-400">Total Escrow Value</p>
                      <p className="text-base font-black text-amber-300">{formatCurrency(order.totalAmount)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <img
                      src={order.serviceThumbnail}
                      alt=""
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-white line-clamp-1">{order.serviceTitle}</h3>
                      <p className="text-xs text-zinc-400 mt-0.5">Seller: {order.sellerName} • {order.packageName} Package</p>
                    </div>
                  </div>

                  {/* Delivery Actions if Delivered */}
                  {order.status === 'delivered' && (
                    <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> Seller Has Delivered Work
                        </span>
                        <span className="text-[10px] text-zinc-400">Delivered: {order.deliveredAt}</span>
                      </div>
                      <p className="text-xs text-zinc-300">{order.deliveryNotes || 'Work completed according to agreed project scope.'}</p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        <button
                          onClick={() => setSelectedDeliveryOrder(order)}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-500 text-zinc-950 font-bold text-xs shadow-md"
                        >
                          Review Delivery & Complete Order
                        </button>
                        <button
                          onClick={() => requestRevision(order.id, 'Please adjust font spacing')}
                          className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-300 font-bold text-xs border border-zinc-700"
                        >
                          Request Revision
                        </button>
                        <button
                          onClick={() => openDispute(order.id, 'Work does not match agreement')}
                          className="px-4 py-2 rounded-xl bg-red-500/10 text-red-400 font-bold text-xs border border-red-500/30"
                        >
                          Open Dispute
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              ))
            )}
          </div>
        )}

        {/* Saved Favorites Grid */}
        {activeTab === 'favorites' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteServices.map(s => (
              <div 
                key={s.id} 
                onClick={() => { setSelectedService(s); setCurrentView('service-detail'); }}
                className="p-4 rounded-2xl bg-[#0E0E18] border border-amber-500/20 hover:border-amber-400/50 cursor-pointer transition-all space-y-3"
              >
                <img src={s.thumbnail} alt="" className="w-full h-36 rounded-xl object-cover" />
                <h3 className="text-sm font-bold text-white line-clamp-1">{s.title}</h3>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">{s.sellerName}</span>
                  <span className="font-bold text-amber-400">{formatCurrency(s.price)}</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Delivery Review Modal */}
      {selectedDeliveryOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="w-full max-w-lg bg-[#0E0E18] border border-amber-500/30 rounded-3xl p-6 space-y-5">
            <h2 className="text-lg font-bold text-white">Approve Delivery & Rate Seller</h2>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400">Rating (1 to 5 Stars)</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => setReviewRating(star)}
                    className={`p-2 rounded-lg border ${reviewRating >= star ? 'bg-amber-500/20 text-amber-400 border-amber-400' : 'bg-zinc-900 text-zinc-600 border-zinc-800'}`}
                  >
                    <Star className="w-5 h-5 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400">Review Feedback</label>
              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full h-24 bg-[#141424] text-white text-xs rounded-xl p-3 border border-zinc-800 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setSelectedDeliveryOrder(null)}
                className="flex-1 py-3 rounded-xl bg-zinc-900 text-zinc-400 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => handleApprove(selectedDeliveryOrder.id)}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black text-xs shadow-lg"
              >
                Approve & Release Funds
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
