import React from 'react';
import { 
  ShieldCheck, 
  Globe2, 
  Lock, 
  Sparkles, 
  CheckCircle2, 
  Briefcase, 
  Layers,
  Mail,
  MessageCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { currentCurrency, setCurrentCurrency, setCurrentView, setSelectedCategoryId, categories } = useApp();

  return (
    <footer className="bg-[#050508] border-t border-amber-500/15 text-zinc-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-[1px] shadow-[0_0_20px_rgba(245,158,11,0.25)]">
                <div className="w-full h-full bg-[#0D0D15] rounded-[11px] flex items-center justify-center">
                  <span className="font-extrabold text-base bg-gradient-to-r from-amber-200 to-yellow-500 bg-clip-text text-transparent">
                    GS
                  </span>
                </div>
              </div>
              <div>
                <span className="font-black text-xl text-white tracking-tight">GS WORK</span>
                <p className="text-[10px] text-amber-400 uppercase font-bold tracking-widest">Global Marketplace</p>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Your Skills. Your Marketplace. Your Future. Connecting enterprise clients with top 1% global digital talent in AI, UI/UX, Web Dev & Media.
            </p>

            {/* Direct Contact Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
              <a
                href="https://wa.me/919582023873?text=Hello%20GS%20WORK%20Support"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:text-emerald-300 font-bold transition-all text-xs"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-400/20" /> WhatsApp: 9582023873
              </a>

              <a
                href="mailto:shagolu022@gmail.com?subject=GS%20WORK%20Support"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:text-amber-300 font-bold transition-all text-xs"
              >
                <Mail className="w-4 h-4" /> Gmail: shagolu022@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-3 text-xs text-zinc-300 pt-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-amber-400" /> Bank-Grade Escrow
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Globe2 className="w-4 h-4 text-amber-400" /> Multi-Currency
              </span>
            </div>
          </div>

          {/* Categories Col 1 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Top Categories</h4>
            <ul className="space-y-2 text-xs">
              {categories.slice(0, 5).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => { setSelectedCategoryId(cat.id); setCurrentView('categories'); }}
                    className="hover:text-amber-300 transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Col 2 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">More Categories</h4>
            <ul className="space-y-2 text-xs">
              {categories.slice(5, 10).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => { setSelectedCategoryId(cat.id); setCurrentView('categories'); }}
                    className="hover:text-amber-300 transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentView('client-dashboard')} className="hover:text-amber-300 transition-colors">
                  Client Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('seller-dashboard')} className="hover:text-amber-300 transition-colors">
                  Seller Studio
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('admin-dashboard')} className="hover:text-amber-300 transition-colors">
                  Admin Control
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 GS WORK Inc. All rights reserved. Ultra-Luxury Digital Marketplace.</p>

          <div className="flex items-center gap-4 text-[11px] text-zinc-500">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security & Escrow</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
