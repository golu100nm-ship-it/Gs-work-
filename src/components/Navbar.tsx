import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  Heart, 
  Bell, 
  User as UserIcon, 
  Shield, 
  Globe, 
  Briefcase, 
  ChevronDown, 
  Menu, 
  X, 
  DollarSign, 
  LayoutDashboard, 
  MessageSquare,
  LogOut,
  CheckCircle2,
  Sliders,
  LogIn,
  UserPlus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CurrencyCode, UserRole } from '../types';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    currentUser,
    isAuthenticated,
    openAuthModal,
    openLogoutModal,
    setCurrentRole,
    currentCurrency,
    setCurrentCurrency,
    searchQuery,
    setSearchQuery,
    favorites,
    notifications,
    markNotificationsRead,
    setIsAiDrawerOpen,
    setSelectedCategoryId
  } = useApp();

  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSelectedCategoryId(null);
      setCurrentView('search');
    }
  };

  const currencies: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'JPY', 'AED', 'INR'];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#08080C]/85 border-b border-amber-500/15 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 sm:gap-8">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { setSelectedCategoryId(null); setCurrentView('home'); }}>
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-[1px] shadow-[0_0_20px_rgba(245,158,11,0.35)] group-hover:shadow-[0_0_30px_rgba(245,158,11,0.55)] transition-all">
              <div className="w-full h-full bg-[#0D0D15] rounded-[11px] flex items-center justify-center">
                <span className="font-extrabold text-lg tracking-wider bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                  GS
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-xl tracking-tight text-white group-hover:text-amber-300 transition-colors">
                  GS WORK
                </span>
                <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-zinc-400 font-medium tracking-wider uppercase hidden sm:block">
                Global Services
              </p>
            </div>
          </div>

          {/* Search Input Bar (Desktop) */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md relative">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search AI agents, React, UI/UX, Video Editing..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#12121C] text-zinc-100 placeholder-zinc-500 text-sm rounded-full pl-11 pr-24 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400/50 shadow-inner transition-all"
              />
              <Search className="absolute left-4 top-3 w-4 h-4 text-amber-400/80" />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-semibold text-xs rounded-full shadow-md transition-all flex items-center gap-1"
              >
                Find
              </button>
            </div>
          </form>

          {/* Right Action Icons & Controls */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* AI Assistant Launcher */}
            <button
              onClick={() => setIsAiDrawerOpen(true)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 via-amber-400/15 to-yellow-500/10 border border-amber-500/30 hover:border-amber-400/60 text-amber-300 text-xs font-semibold shadow-[0_0_15px_rgba(245,158,11,0.15)] transition-all hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>GS AI Assistant</span>
            </button>

            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141420] text-zinc-300 hover:text-amber-300 border border-amber-500/20 text-xs font-semibold transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-amber-400" />
                <span>{currentCurrency}</span>
                <ChevronDown className="w-3 h-3 opacity-60" />
              </button>

              {isCurrencyDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-[#0E0E18] border border-amber-500/30 rounded-xl shadow-2xl py-2 z-50 backdrop-blur-2xl">
                  {currencies.map(c => (
                    <button
                      key={c}
                      onClick={() => { setCurrentCurrency(c); setIsCurrencyDropdownOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-xs font-medium flex items-center justify-between hover:bg-amber-500/10 hover:text-amber-300 transition-colors ${currentCurrency === c ? 'text-amber-400 font-bold bg-amber-500/10' : 'text-zinc-300'}`}
                    >
                      <span>{c}</span>
                      {currentCurrency === c && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => { setIsNotifOpen(!isNotifOpen); markNotificationsRead(); }}
                className="relative p-2 rounded-xl bg-[#141420] text-zinc-300 hover:text-amber-300 border border-amber-500/20 transition-colors"
              >
                <Bell className="w-4 h-4 text-zinc-300" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-zinc-950 font-bold text-[10px] flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-[#0E0E18] border border-amber-500/30 rounded-2xl shadow-2xl p-4 z-50 backdrop-blur-2xl">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <span className="font-bold text-sm text-white flex items-center gap-2">
                      <Bell className="w-4 h-4 text-amber-400" /> Notifications
                    </span>
                    <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">
                      Real-Time
                    </span>
                  </div>
                  <div className="mt-3 space-y-2.5 max-h-64 overflow-y-auto pr-1">
                    {notifications.map(n => (
                      <div key={n.id} className="p-2.5 rounded-xl bg-[#141424] border border-zinc-800/80 hover:border-amber-500/30 transition-all">
                        <p className="text-xs font-semibold text-amber-300">{n.title}</p>
                        <p className="text-[11px] text-zinc-400 mt-0.5">{n.message}</p>
                        <span className="text-[9px] text-zinc-500 block mt-1.5">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Messages Quick Access */}
            <button
              onClick={() => setCurrentView('messages')}
              className={`p-2 rounded-xl border border-amber-500/20 transition-colors ${currentView === 'messages' ? 'bg-amber-500/20 text-amber-300' : 'bg-[#141420] text-zinc-300 hover:text-amber-300'}`}
              title="Messages"
            >
              <MessageSquare className="w-4 h-4" />
            </button>

            {/* User Profile / Auth Control Dropdown */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-zinc-900 to-[#141424] border border-amber-500/30 hover:border-amber-400/60 shadow-lg transition-all"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-amber-500/40"
                  />
                  <div className="text-left hidden xl:block">
                    <p className="text-xs font-bold text-white line-clamp-1">{currentUser.name}</p>
                    <p className="text-[10px] text-amber-400 font-medium capitalize flex items-center gap-1">
                      {currentUser.role} Workspace
                    </p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                </button>

                {isRoleDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-60 bg-[#0D0D18] border border-amber-500/30 rounded-2xl shadow-2xl p-2 z-50 backdrop-blur-2xl">
                    <div className="px-3 py-2.5 border-b border-zinc-800">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-white">{currentUser.name}</p>
                        <span className="text-[9px] text-amber-400 font-bold uppercase px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                          {currentUser.role}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 truncate mt-0.5">{currentUser.email}</p>
                      
                      <div className="mt-2 p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-1.5 text-[10px] text-emerald-300 font-semibold">
                        <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                        </svg>
                        <span>Gmail Connected ({currentUser.email.includes('@gmail.com') ? 'Gmail' : 'OAuth 2.0'})</span>
                      </div>
                    </div>

                    <div className="py-2 space-y-1">
                      <p className="px-3 text-[10px] font-bold text-amber-400/80 uppercase tracking-wider">Navigation & Profile</p>
                      
                      <button
                        onClick={() => { setCurrentView('profile'); setIsRoleDropdownOpen(false); }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:bg-zinc-800 transition-colors"
                      >
                        <UserIcon className="w-4 h-4 text-amber-400" />
                        <span>View Profile Dossier</span>
                      </button>

                      <button
                        onClick={() => { setCurrentView('account-settings'); setIsRoleDropdownOpen(false); }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:bg-zinc-800 transition-colors"
                      >
                        <Sliders className="w-4 h-4 text-amber-400" />
                        <span>Account & Security Settings</span>
                      </button>

                      <p className="px-3 pt-2 text-[10px] font-bold text-amber-400/80 uppercase tracking-wider">Switch Workspace</p>

                      <button
                        onClick={() => { setCurrentRole('client'); setIsRoleDropdownOpen(false); }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${currentUser.role === 'client' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-zinc-300 hover:bg-zinc-800'}`}
                      >
                        <UserIcon className="w-4 h-4 text-amber-400" />
                        <span>Client Dashboard</span>
                      </button>

                      <button
                        onClick={() => { setCurrentRole('seller'); setIsRoleDropdownOpen(false); }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${currentUser.role === 'seller' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-zinc-300 hover:bg-zinc-800'}`}
                      >
                        <Briefcase className="w-4 h-4 text-amber-400" />
                        <span>Seller Studio</span>
                      </button>

                      <button
                        onClick={() => { setCurrentRole('admin'); setIsRoleDropdownOpen(false); }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${currentUser.role === 'admin' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-zinc-300 hover:bg-zinc-800'}`}
                      >
                        <Shield className="w-4 h-4 text-amber-400" />
                        <span>Admin Control Panel</span>
                      </button>

                      <div className="pt-2 border-t border-zinc-800">
                        <button
                          onClick={() => { openLogoutModal(); setIsRoleDropdownOpen(false); }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-500/10 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAuthModal('gmail')}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#181828] via-[#141424] to-[#181828] hover:from-[#202038] hover:to-[#202038] text-white border border-amber-500/30 text-xs font-bold transition-all flex items-center gap-2 shadow-md hover:scale-105"
                  title="Quick Sign In with Gmail / Google Account"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Gmail Login</span>
                </button>

                <button
                  onClick={() => openAuthModal('login')}
                  className="px-3.5 py-2 rounded-xl bg-[#141420] hover:bg-[#1A1A2E] text-zinc-200 border border-amber-500/20 text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5 text-amber-400" /> Log In
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs shadow-lg transition-all flex items-center gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Sign Up
                </button>
              </div>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#141420] text-zinc-300 border border-amber-500/20"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0B14] border-b border-amber-500/20 px-4 py-5 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#141424] text-white text-sm rounded-xl pl-10 pr-4 py-2.5 border border-amber-500/20"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-amber-400" />
          </form>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { setIsAiDrawerOpen(true); setIsMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-semibold text-xs"
            >
              <Sparkles className="w-4 h-4" /> GS AI Assistant
            </button>

            <button
              onClick={() => { setCurrentView('messages'); setIsMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#141424] text-zinc-300 font-semibold text-xs border border-zinc-800"
            >
              <MessageSquare className="w-4 h-4" /> Messages
            </button>
          </div>

          <div className="pt-2 border-t border-zinc-800 space-y-2">
            <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Navigation & Account</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setCurrentView('profile'); setIsMobileMenuOpen(false); }}
                className="py-2.5 rounded-xl bg-[#141424] border border-amber-500/20 text-xs font-semibold text-amber-300"
              >
                Profile Dossier
              </button>
              <button
                onClick={() => { setCurrentView('account-settings'); setIsMobileMenuOpen(false); }}
                className="py-2.5 rounded-xl bg-[#141424] border border-amber-500/20 text-xs font-semibold text-amber-300"
              >
                Account Settings
              </button>
            </div>

            <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 pt-2">Workspace Role</p>
            <div className="flex gap-2">
              <button
                onClick={() => { setCurrentRole('client'); setIsMobileMenuOpen(false); }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold ${currentUser.role === 'client' ? 'bg-amber-500 text-zinc-950' : 'bg-[#141424] text-zinc-300'}`}
              >
                Client
              </button>
              <button
                onClick={() => { setCurrentRole('seller'); setIsMobileMenuOpen(false); }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold ${currentUser.role === 'seller' ? 'bg-amber-500 text-zinc-950' : 'bg-[#141424] text-zinc-300'}`}
              >
                Seller
              </button>
              <button
                onClick={() => { setCurrentRole('admin'); setIsRoleDropdownOpen(false); setIsMobileMenuOpen(false); }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold ${currentUser.role === 'admin' ? 'bg-amber-500 text-zinc-950' : 'bg-[#141424] text-zinc-300'}`}
              >
                Admin
              </button>
            </div>

            <button
              onClick={() => { openLogoutModal(); setIsMobileMenuOpen(false); }}
              className="w-full py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 font-bold text-xs mt-2"
            >
              Log Out
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
