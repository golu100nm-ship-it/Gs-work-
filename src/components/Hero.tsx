import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Globe2, 
  Zap, 
  Lock, 
  CheckCircle2, 
  UserCheck, 
  Star, 
  Bot, 
  CreditCard,
  Building2,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Hero: React.FC = () => {
  const { setCurrentView, setCurrentRole, setIsAiDrawerOpen } = useApp();

  return (
    <div className="relative overflow-hidden bg-[#08080C] py-16 lg:py-24 border-b border-amber-500/10">
      
      {/* Background Ambient Glows & Grid */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-10 w-[300px] h-[300px] bg-yellow-500/5 blur-[100px] rounded-full pointer-events-none" />
      
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#1f1f2e_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Trust Pill Header */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold backdrop-blur-md shadow-[0_0_20px_rgba(245,158,11,0.15)] animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Next-Generation Global Marketplace</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          </div>
        </div>

        {/* Main Headlines */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-none">
            <span className="block bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(245,158,11,0.3)]">
              GS WORK
            </span>
            <span className="block text-2xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-100 mt-2">
              Your Skills. Your Marketplace. Your Future.
            </span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl mx-auto pt-2">
            Connect with global clients. Discover trusted digital talent. Build, sell and grow — all in one powerful marketplace.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setCurrentView('categories')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-zinc-950 font-bold text-sm tracking-wide shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_45px_rgba(245,158,11,0.6)] transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4 text-zinc-950 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => { setCurrentRole('seller'); setCurrentView('create-service'); }}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#12121D] hover:bg-[#181826] text-white font-semibold text-sm border border-amber-500/30 hover:border-amber-400/60 shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>Start Selling</span>
            </button>

            <button
              onClick={() => setIsAiDrawerOpen(true)}
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-semibold text-sm border border-amber-500/30 transition-all flex items-center justify-center gap-2"
            >
              <Bot className="w-4 h-4 text-amber-400" />
              <span>AI Match Brief</span>
            </button>
          </div>
        </div>

        {/* Premium 3D / Glass Marketplace Interactive Visual */}
        <div className="mt-14 relative max-w-5xl mx-auto">
          
          {/* Decorative Outer Glow Ring */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-amber-600/20 blur-xl opacity-75" />

          <div className="relative rounded-3xl bg-[#0E0E18]/90 border border-amber-500/30 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl overflow-hidden">
            
            {/* Visual Top Bar Header */}
            <div className="flex items-center justify-between pb-6 border-b border-zinc-800/80">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs font-mono text-zinc-400 ml-2">GS-WORK-GLOBAL-HUB // VERIFIED SECURE</span>
              </div>
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Escrow Node</span>
              </div>
            </div>

            {/* Grid Visual Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              
              {/* Node 1: Client side */}
              <div className="p-5 rounded-2xl bg-[#141424] border border-amber-500/20 hover:border-amber-400/50 transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                    Verified Buyer
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">Global Clients</h3>
                <p className="text-xs text-zinc-400 mt-1">Institutional investors, venture startups & corporate brands sourcing top talent.</p>
                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400">
                  <span>Active Briefs</span>
                  <span className="font-bold text-amber-400">12,840+</span>
                </div>
              </div>

              {/* Node 2: AI Neural Engine */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-[#18182E] to-[#121220] border border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.15)] group relative">
                <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-amber-500 text-zinc-950 text-[10px] font-bold uppercase tracking-wider">
                  AI Matching
                </div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-zinc-950 font-bold">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span className="text-xs font-bold">4.99 Match Rate</span>
                  </div>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">Neural Talent Routing</h3>
                <p className="text-xs text-zinc-400 mt-1">Smart contract escrow & AI project generator matching scope to top 1% creators.</p>
                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400">
                  <span>Match Time</span>
                  <span className="font-bold text-amber-400">&lt; 30 Seconds</span>
                </div>
              </div>

              {/* Node 3: Seller side */}
              <div className="p-5 rounded-2xl bg-[#141424] border border-amber-500/20 hover:border-amber-400/50 transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                    Pro Verified
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">Pro Creators & Sellers</h3>
                <p className="text-xs text-zinc-400 mt-1">Expert UI architects, AI engineers, video editors & full-stack builders.</p>
                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400">
                  <span>Payout Rate</span>
                  <span className="font-bold text-emerald-400">100% Guaranteed</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Trust Section Banner */}
        <div className="mt-12 text-center">
          <p className="text-xs uppercase tracking-widest font-bold text-zinc-400 mb-4">
            Trusted Marketplace • Secure Payments • Global Talent • AI-Powered
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-70 text-zinc-400 text-xs font-semibold">
            <span className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> Bank-Grade Escrow
            </span>
            <span className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Globe2 className="w-4 h-4 text-amber-400" /> 180+ Countries
            </span>
            <span className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Zap className="w-4 h-4 text-amber-400" /> Gemini AI Powered
            </span>
            <span className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Lock className="w-4 h-4 text-amber-400" /> 2FA & KYC Security
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
