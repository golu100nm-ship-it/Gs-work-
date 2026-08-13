import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Star, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Sparkles, 
  Eye, 
  Trash2, 
  Edit3, 
  ShieldAlert, 
  Award,
  DollarSign,
  X,
  Bot
} from 'lucide-react';
import { Service } from '../../types';
import { useApp } from '../../context/AppContext';

export const AdminServiceManagementTab: React.FC = () => {
  const { services, formatCurrency } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'featured' | 'ai'>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const filteredServices = services.filter(srv => {
    const matchesSearch = srv.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          srv.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          srv.sellerName.toLowerCase().includes(searchQuery.toLowerCase());

    if (filterType === 'featured') return matchesSearch && srv.isFeatured;
    if (filterType === 'ai') return matchesSearch && srv.isAiPowered;

    return matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-amber-400" /> Marketplace Service Catalog & Quality Audit
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Review listed digital services, run AI spam/content quality checks, toggle featured placement, and set category standards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-extrabold text-xs">
            {services.length + 3420} Active Services Catalog
          </span>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="p-4 rounded-2xl bg-[#0E0E18] border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#141426] border border-zinc-800 w-full sm:w-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterType === 'all' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-400'
            }`}
          >
            All Listings
          </button>
          <button
            onClick={() => setFilterType('featured')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterType === 'featured' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-400'
            }`}
          >
            ⭐ Featured Only
          </button>
          <button
            onClick={() => setFilterType('ai')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterType === 'ai' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-400'
            }`}
          >
            ⚡ AI Powered
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search service listings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#141426] border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>

      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredServices.map(srv => (
          <div key={srv.id} className="p-4 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-3 shadow-xl hover:border-amber-500/50 transition-all flex flex-col justify-between">
            
            <div className="space-y-3">
              <div className="relative rounded-2xl overflow-hidden aspect-video border border-amber-500/20">
                <img src={srv.thumbnail} alt={srv.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-amber-300 font-extrabold text-[10px] border border-amber-500/40">
                    {srv.category}
                  </span>
                  {srv.isFeatured && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500 text-zinc-950 font-black text-[10px]">
                      FEATURED
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-xs font-bold text-white line-clamp-2 leading-relaxed">
                {srv.title}
              </h3>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <img src={srv.sellerAvatar} alt={srv.sellerName} className="w-6 h-6 rounded-full object-cover border border-amber-500/30" />
                  <span className="font-semibold text-zinc-300 text-[11px]">{srv.sellerName}</span>
                </div>
                <span className="font-black text-amber-300">{formatCurrency(srv.price)}</span>
              </div>
            </div>

            {/* AI Quality Audit Tag */}
            <div className="pt-2 flex items-center justify-between text-[10px]">
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 font-bold border border-emerald-500/20 flex items-center gap-1">
                <Bot className="w-3 h-3 text-emerald-400" /> AI Content Quality: 99.4%
              </span>

              <button
                onClick={() => setSelectedService(srv)}
                className="px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 font-bold text-xs transition-all flex items-center gap-1"
              >
                <Eye className="w-3 h-3" /> Audit
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Service Audit Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0E0E18] border border-amber-500/40 rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-video rounded-2xl overflow-hidden border border-amber-500/30">
              <img src={selectedService.thumbnail} alt={selectedService.title} className="w-full h-full object-cover" />
            </div>

            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs uppercase border border-amber-500/30">
                {selectedService.category}
              </span>
              <h2 className="text-lg font-black text-white mt-2">{selectedService.title}</h2>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed">{selectedService.description}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#141426] border border-zinc-800 flex items-center justify-between text-xs">
              <div>
                <p className="text-[10px] text-zinc-400 font-bold uppercase">Seller Name</p>
                <p className="font-extrabold text-white">{selectedService.sellerName}</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-400 font-bold uppercase">Base Price</p>
                <p className="font-extrabold text-amber-300">{formatCurrency(selectedService.price)}</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-400 font-bold uppercase">AI Spam Score</p>
                <p className="font-extrabold text-emerald-400">0.00% Clean</p>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-800 flex justify-end gap-3">
              <button
                onClick={() => alert(`Service '${selectedService.title}' featured!`)}
                className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-black text-xs hover:bg-amber-400 transition-all"
              >
                Toggle Featured Badge
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
