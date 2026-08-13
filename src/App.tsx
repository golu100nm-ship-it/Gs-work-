import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryBar } from './components/CategoryBar';
import { ServiceCard } from './components/ServiceCard';
import { ServiceDetailView } from './components/ServiceDetailView';
import { CheckoutModal } from './components/CheckoutModal';
import { ClientDashboard } from './components/ClientDashboard';
import { SellerDashboard } from './components/SellerDashboard';
import { CreateServiceModal } from './components/CreateServiceModal';
import { AdminDashboard } from './components/AdminDashboard';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { FloatingAiWidget } from './components/FloatingAiWidget';
import { MessagesView } from './components/MessagesView';
import { OtpModal } from './components/OtpModal';
import { AuthModal } from './components/AuthModal';
import { LogoutModal } from './components/LogoutModal';
import { UserProfileView } from './components/UserProfileView';
import { AccountSettingsView } from './components/AccountSettingsView';
import { AccountAssistant } from './components/AccountAssistant';
import { Footer } from './components/Footer';
import { Sparkles, Layers, Search, Bot, ShieldCheck } from 'lucide-react';
import { Service } from './types';

const MainLayout: React.FC = () => {
  const { 
    currentView, 
    setCurrentView, 
    services, 
    selectedCategoryId, 
    selectedService, 
    setSelectedService, 
    searchQuery,
    setIsAiDrawerOpen,
    currentUser,
    isAuthenticated
  } = useApp();

  const [checkoutService, setCheckoutService] = useState<Service | null>(null);
  const [checkoutPackage, setCheckoutPackage] = useState<string>('Standard');

  // Filter services based on category or search
  const filteredServices = services.filter(srv => {
    if (selectedCategoryId) {
      const matchCat = srv.category.toLowerCase().includes(selectedCategoryId.replace('-', ' '));
      if (!matchCat) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchQuery = srv.title.toLowerCase().includes(q) || 
                         srv.category.toLowerCase().includes(q) || 
                         srv.tags.some(t => t.toLowerCase().includes(q));
      if (!matchQuery) return false;
    }
    return true;
  });

  const featuredServices = services.filter(s => s.isFeatured);

  const handleOrderClick = (packageName: string) => {
    if (selectedService) {
      setCheckoutPackage(packageName);
      setCheckoutService(selectedService);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080C] text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      
      {/* Top Glass Navigation Header */}
      <Navbar />

      {/* Main View Router */}
      <main className="flex-1">
        
        {/* VIEW: HOME */}
        {currentView === 'home' && (
          <div>
            <Hero />
            <CategoryBar />

            {/* Featured Services Section */}
            <section className="py-16 bg-[#08080C]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>Curated Global Excellence</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white">
                      Featured Services
                    </h2>
                    <p className="text-xs text-zinc-400 mt-1">Verified top 1% talent delivering enterprise-grade outcomes</p>
                  </div>

                  <button
                    onClick={() => setCurrentView('categories')}
                    className="px-5 py-2.5 rounded-xl bg-[#12121E] hover:bg-[#18182B] text-amber-300 font-bold text-xs border border-amber-500/30 transition-all"
                  >
                    View All Services ({services.length})
                  </button>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {featuredServices.map(service => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
                </div>

                {/* AI Concierge Banner */}
                <div className="p-8 rounded-3xl bg-gradient-to-r from-[#0E0E18] via-[#161628] to-[#0E0E18] border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-2xl">
                  <div className="space-y-2 max-w-xl">
                    <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center gap-1.5 w-max">
                      <Bot className="w-3.5 h-3.5 text-amber-400" /> AI Neural Concierge
                    </span>
                    <h3 className="text-xl font-bold text-white">Need a Custom Enterprise Solution?</h3>
                    <p className="text-xs text-zinc-400">
                      Let GS AI Assistant analyze your project requirements, match top-tier global creators, and estimate budgets in seconds.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsAiDrawerOpen(true)}
                    className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-zinc-950 font-black text-xs tracking-wide shadow-[0_0_25px_rgba(245,158,11,0.35)] shrink-0 transition-all"
                  >
                    Launch AI Match Concierge
                  </button>
                </div>

              </div>
            </section>
          </div>
        )}

        {/* VIEW: CATEGORIES / SEARCH RESULTS */}
        {(currentView === 'categories' || currentView === 'search') && (
          <div>
            <CategoryBar />
            
            <section className="py-12 bg-[#08080C] min-h-screen">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                  <div>
                    <h1 className="text-2xl font-black text-white">
                      {searchQuery ? `Search Results for "${searchQuery}"` : selectedCategoryId ? `Category: ${selectedCategoryId}` : 'All Marketplace Services'}
                    </h1>
                    <p className="text-xs text-zinc-400 mt-1">Showing {filteredServices.length} digital services</p>
                  </div>
                </div>

                {filteredServices.length === 0 ? (
                  <div className="p-16 text-center rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-4">
                    <p className="text-zinc-400 text-sm">No services matched your current filter criteria.</p>
                    <button
                      onClick={() => { setCurrentView('home'); }}
                      className="px-6 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredServices.map(service => (
                      <ServiceCard key={service.id} service={service} />
                    ))}
                  </div>
                )}

              </div>
            </section>
          </div>
        )}

        {/* VIEW: SERVICE DETAIL */}
        {currentView === 'service-detail' && (
          <ServiceDetailView onOrderClick={handleOrderClick} />
        )}

        {/* VIEW: CLIENT DASHBOARD */}
        {currentView === 'client-dashboard' && (
          <ClientDashboard />
        )}

        {/* VIEW: SELLER DASHBOARD */}
        {currentView === 'seller-dashboard' && (
          <SellerDashboard />
        )}

        {/* VIEW: CREATE SERVICE */}
        {currentView === 'create-service' && (
          <CreateServiceModal />
        )}

        {/* VIEW: ADMIN DASHBOARD */}
        {currentView === 'admin-dashboard' && (
          <AdminDashboard />
        )}

        {/* VIEW: MESSAGES */}
        {currentView === 'messages' && (
          <MessagesView />
        )}

        {/* VIEW: PROFILE DOSSIER */}
        {currentView === 'profile' && (
          <UserProfileView />
        )}

        {/* VIEW: ACCOUNT & SECURITY SETTINGS */}
        {currentView === 'account-settings' && (
          <AccountSettingsView />
        )}

      </main>

      {/* CHECKOUT MODAL OVERLAY */}
      {checkoutService && (
        <CheckoutModal
          service={checkoutService}
          packageName={checkoutPackage}
          onClose={() => setCheckoutService(null)}
          onSuccess={(orderId) => {
            setCheckoutService(null);
            setCurrentView('client-dashboard');
          }}
        />
      )}

      {/* GS AI ASSISTANT DRAWER & FLOATING WIDGET */}
      <AiAssistantDrawer />
      <FloatingAiWidget />

      {/* ACCOUNT AI ASSISTANT CHAT BOX */}
      <AccountAssistant />

      {/* AUTHENTICATION & SECURITY MODALS */}
      <AuthModal />
      <LogoutModal />

      {/* OTP SECURITY MODAL */}
      <OtpModal />

      {/* FOOTER */}
      <Footer />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
