import React, { useState } from 'react';
import { 
  Star, 
  ShieldCheck, 
  Clock, 
  RotateCcw, 
  Check, 
  ArrowLeft, 
  Share2, 
  Heart, 
  MessageSquare, 
  Sparkles,
  Bot,
  Globe2,
  Calendar,
  Lock
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ServicePackage } from '../types';

interface ServiceDetailViewProps {
  onOrderClick: (packageName: string) => void;
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({ onOrderClick }) => {
  const { selectedService, setCurrentView, favorites, toggleFavorite, formatCurrency, sendMessage, currentUser } = useApp();

  if (!selectedService) {
    return (
      <div className="py-20 text-center">
        <p className="text-zinc-400">No service selected.</p>
        <button onClick={() => setCurrentView('categories')} className="mt-4 px-4 py-2 bg-amber-500 text-zinc-950 rounded-xl font-bold">
          Browse Services
        </button>
      </div>
    );
  }

  const [activeImage, setActiveImage] = useState<string>(selectedService.thumbnail);
  const [selectedPkgTab, setSelectedPkgTab] = useState<'basic' | 'standard' | 'premium'>('standard');
  const isFav = favorites.includes(selectedService.id);

  // Fallback packages if not defined explicitly
  const pkgs = selectedService.packages || {
    basic: {
      name: 'Essential Gold',
      title: 'Basic Scope',
      description: 'Core deliverables with basic configuration.',
      price: selectedService.price,
      deliveryDays: selectedService.deliveryDays,
      revisions: selectedService.revisions,
      features: selectedService.includedFeatures.slice(0, 3),
    },
    standard: {
      name: 'Pro Sovereign',
      title: 'Standard Enterprise Scope',
      description: 'Full-featured package with interactive prototypes and documentation.',
      price: Math.round(selectedService.price * 2.2),
      deliveryDays: Math.max(2, selectedService.deliveryDays + 2),
      revisions: selectedService.revisions + 2,
      features: selectedService.includedFeatures,
    },
    premium: {
      name: 'Imperial Enterprise',
      title: 'Complete Custom System',
      description: 'Maximum customization with dedicated priority support and unlimited revisions.',
      price: Math.round(selectedService.price * 4.5),
      deliveryDays: Math.max(3, selectedService.deliveryDays + 4),
      revisions: 99,
      features: [...selectedService.includedFeatures, 'Priority 24/7 Support', '1-on-1 Consultation Call'],
    },
  };

  const activePackage: ServicePackage = pkgs[selectedPkgTab];

  return (
    <div className="py-10 bg-[#08080C] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button & Breadcrumbs */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => setCurrentView('categories')}
            className="flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleFavorite(selectedService.id)}
              className={`p-2.5 rounded-xl border backdrop-blur-md transition-all ${
                isFav ? 'bg-amber-500/20 border-amber-400 text-amber-400' : 'bg-[#141420] border-zinc-800 text-zinc-400 hover:text-amber-300'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Left Content Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Title Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                  {selectedService.category}
                </span>
                {selectedService.isAiPowered && (
                  <span className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-xs font-semibold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-yellow-400" /> AI-Enhanced
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {selectedService.title}
              </h1>

              {/* Seller Brief Bar */}
              <div className="flex items-center gap-4 mt-4 pb-4 border-b border-zinc-800">
                <img
                  src={selectedService.sellerAvatar}
                  alt={selectedService.sellerName}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-amber-500/40"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white">{selectedService.sellerName}</span>
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span className="text-xs text-amber-400 font-semibold px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                      {selectedService.sellerLevel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-zinc-400 mt-1">
                    <span className="flex items-center gap-1 text-amber-300 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {selectedService.rating.toFixed(2)}
                    </span>
                    <span>({selectedService.reviewsCount} reviews)</span>
                    <span>•</span>
                    <span>{selectedService.sellerCountry}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gallery Section */}
            <div className="space-y-4">
              <div className="relative h-[380px] sm:h-[450px] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-amber-500/20 shadow-2xl">
                <img
                  src={activeImage}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {selectedService.gallery && selectedService.gallery.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {selectedService.gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(imgUrl)}
                      className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                        activeImage === imgUrl ? 'border-amber-400 scale-105 shadow-[0_0_15px_rgba(245,158,11,0.3)]' : 'border-zinc-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description Card */}
            <div className="p-6 rounded-2xl bg-[#0E0E18] border border-amber-500/20 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" /> About This Service
              </h2>
              <div className="text-sm text-zinc-300 leading-relaxed space-y-3 whitespace-pre-line">
                {selectedService.description}
              </div>
            </div>

            {/* Included Features Checklist */}
            <div className="p-6 rounded-2xl bg-[#0E0E18] border border-amber-500/20 space-y-4">
              <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider">
                Included Deliverables & Guarantees
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedService.includedFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#141424] border border-zinc-800">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs text-zinc-200 font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Seller Profile Summary */}
            <div className="p-6 rounded-2xl bg-[#0E0E18] border border-amber-500/20 space-y-4">
              <h2 className="text-lg font-bold text-white">About The Seller</h2>
              <div className="flex items-start gap-4">
                <img
                  src={selectedService.sellerAvatar}
                  alt={selectedService.sellerName}
                  className="w-16 h-16 rounded-2xl object-cover ring-2 ring-amber-500/40"
                />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white">{selectedService.sellerName}</h3>
                  <p className="text-xs text-amber-400 font-semibold">{selectedService.sellerLevel}</p>
                  <p className="text-xs text-zinc-400">{selectedService.sellerCountry}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-zinc-800 text-xs">
                <div className="p-3 rounded-xl bg-[#141424]">
                  <p className="text-zinc-500 text-[10px] uppercase">Rating</p>
                  <p className="font-bold text-amber-300 mt-0.5">★ {selectedService.rating.toFixed(2)}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#141424]">
                  <p className="text-zinc-500 text-[10px] uppercase">Response Time</p>
                  <p className="font-bold text-white mt-0.5">Under 1 Hour</p>
                </div>
                <div className="p-3 rounded-xl bg-[#141424]">
                  <p className="text-zinc-500 text-[10px] uppercase">Orders Done</p>
                  <p className="font-bold text-white mt-0.5">{selectedService.salesCount}+</p>
                </div>
                <div className="p-3 rounded-xl bg-[#141424]">
                  <p className="text-zinc-500 text-[10px] uppercase">Verification</p>
                  <p className="font-bold text-emerald-400 mt-0.5">KYC Verified</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Sticky Checkout Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              
              {/* Package Selector Container */}
              <div className="rounded-2xl bg-[#0E0E18] border border-amber-500/30 overflow-hidden shadow-2xl">
                
                {/* Tabs */}
                <div className="flex border-b border-zinc-800">
                  <button
                    onClick={() => setSelectedPkgTab('basic')}
                    className={`flex-1 py-3 text-xs font-bold uppercase transition-colors ${
                      selectedPkgTab === 'basic' ? 'bg-amber-500/20 text-amber-300 border-b-2 border-amber-400' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Basic
                  </button>
                  <button
                    onClick={() => setSelectedPkgTab('standard')}
                    className={`flex-1 py-3 text-xs font-bold uppercase transition-colors ${
                      selectedPkgTab === 'standard' ? 'bg-amber-500/20 text-amber-300 border-b-2 border-amber-400' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Standard
                  </button>
                  <button
                    onClick={() => setSelectedPkgTab('premium')}
                    className={`flex-1 py-3 text-xs font-bold uppercase transition-colors ${
                      selectedPkgTab === 'premium' ? 'bg-amber-500/20 text-amber-300 border-b-2 border-amber-400' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Premium
                  </button>
                </div>

                {/* Active Package Details */}
                <div className="p-6 space-y-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      {activePackage.name}
                    </span>
                    <span className="text-2xl font-black bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                      {formatCurrency(activePackage.price)}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {activePackage.description}
                  </p>

                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 py-2 border-y border-zinc-800">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-400" /> {activePackage.deliveryDays} Days Delivery
                    </span>
                    <span className="flex items-center gap-1.5">
                      <RotateCcw className="w-4 h-4 text-amber-400" /> {activePackage.revisions} Revisions
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Includes:</p>
                    {activePackage.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Order CTA */}
                  <button
                    onClick={() => onOrderClick(activePackage.name)}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-zinc-950 font-black text-sm tracking-wide shadow-[0_0_25px_rgba(245,158,11,0.35)] transition-all transform hover:-translate-y-0.5"
                  >
                    Continue to Checkout ({formatCurrency(activePackage.price)})
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-400">
                    <Lock className="w-3 h-3 text-emerald-400" />
                    <span>Protected by GS WORK Automated Escrow</span>
                  </div>
                </div>

              </div>

              {/* Contact Seller Button */}
              <button
                onClick={() => {
                  sendMessage(selectedService.sellerId, `Hello ${selectedService.sellerName}, I am interested in your service: ${selectedService.title}`);
                  setCurrentView('messages');
                }}
                className="w-full py-3 rounded-xl bg-[#141424] hover:bg-[#18182D] text-zinc-200 font-bold text-xs border border-amber-500/20 hover:border-amber-400/50 transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-amber-400" />
                <span>Contact Seller ({selectedService.sellerName})</span>
              </button>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
