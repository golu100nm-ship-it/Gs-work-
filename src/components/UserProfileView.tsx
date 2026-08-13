import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Star, 
  Globe, 
  MessageSquare, 
  ShieldCheck, 
  Briefcase, 
  MapPin, 
  Calendar, 
  Clock, 
  Award, 
  Edit3, 
  ExternalLink, 
  Share2, 
  Plus, 
  Sparkles, 
  X,
  Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ServiceCard } from './ServiceCard';

export const UserProfileView: React.FC = () => {
  const { currentUser, services, setCurrentView, openAuthModal, updateUserProfile } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'portfolio' | 'reviews'>('overview');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Edit form state
  const [editName, setEditName] = useState(currentUser.name);
  const [editBio, setEditBio] = useState(currentUser.bio || '');
  const [editTitle, setEditTitle] = useState(currentUser.sellerTitle || '');
  const [editCountry, setEditCountry] = useState(currentUser.country);
  const [editSkills, setEditSkills] = useState((currentUser.skills || []).join(', '));

  const userServices = services.filter(s => s.sellerId === currentUser.id);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: editName,
      bio: editBio,
      sellerTitle: editTitle,
      country: editCountry,
      skills: editSkills.split(',').map(s => s.trim()).filter(Boolean)
    });
    setIsEditModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#08080C] text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Hero Cover & Profile Header Card */}
        <div className="relative rounded-3xl bg-[#0D0D18] border border-amber-500/25 shadow-2xl overflow-hidden">
          
          {/* Cover Background Gradient & Pattern */}
          <div className="h-44 sm:h-56 w-full bg-gradient-to-r from-zinc-950 via-[#18182B] to-[#120F05] relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(245,158,11,0.15),transparent_60%)]" />
            <div className="absolute top-4 right-6 flex items-center gap-3 z-10">
              <button
                onClick={() => alert('Profile URL copied to clipboard!')}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-semibold hover:border-amber-400 transition-all"
              >
                <Share2 className="w-3.5 h-3.5" /> Share Profile
              </button>
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 text-xs font-bold shadow-lg hover:from-amber-400 hover:to-amber-500 transition-all"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Profile
              </button>
            </div>
          </div>

          {/* User Info Dossier Bar */}
          <div className="px-6 sm:px-10 pb-8 relative -mt-16 sm:-mt-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              <div className="relative group">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover ring-4 ring-[#0D0D18] border-2 border-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.35)]"
                />
                <button
                  onClick={() => setIsEditModalOpen(true)}
                  className="absolute bottom-2 right-2 p-1.5 rounded-xl bg-amber-500 text-zinc-950 font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Change Photo"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">{currentUser.name}</h1>
                  {currentUser.kycStatus === 'verified' && (
                    <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 text-[10px] font-bold uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified Pro
                    </span>
                  )}
                  {currentUser.sellerLevel && (
                    <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-[10px] font-bold">
                      <Award className="w-3.5 h-3.5 text-yellow-400" /> {currentUser.sellerLevel}
                    </span>
                  )}
                </div>

                <p className="text-xs text-amber-400/90 font-medium">@{currentUser.username}</p>
                <p className="text-xs sm:text-sm text-zinc-300 font-medium max-w-xl">{currentUser.sellerTitle || currentUser.bio}</p>

                <div className="flex items-center gap-4 text-xs text-zinc-400 pt-2 flex-wrap">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" /> {currentUser.country}
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-amber-400" /> {currentUser.preferredLanguage || 'English'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" /> Member since {currentUser.memberSince}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Metrics Badge Suite */}
            <div className="grid grid-cols-3 gap-3 w-full md:w-auto bg-[#141424] p-3 rounded-2xl border border-amber-500/20 text-center">
              <div>
                <p className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">Rating</p>
                <p className="text-sm font-bold text-amber-300 flex items-center justify-center gap-1 mt-0.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {currentUser.sellerRating || 5.0}
                </p>
              </div>
              <div className="border-x border-zinc-800 px-3">
                <p className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">Completed</p>
                <p className="text-sm font-bold text-white mt-0.5">{currentUser.completedOrdersCount || 42} orders</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">Response</p>
                <p className="text-sm font-bold text-amber-400 mt-0.5">{currentUser.responseTime || '15 mins'}</p>
              </div>
            </div>

          </div>

          {/* Navigation Tabs Bar */}
          <div className="border-t border-zinc-800/80 px-6 sm:px-10 flex gap-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'overview' ? 'border-amber-400 text-amber-300' : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Overview & Bio
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'services' ? 'border-amber-400 text-amber-300' : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Services ({userServices.length})
            </button>
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'portfolio' ? 'border-amber-400 text-amber-300' : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Portfolio Showcase
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'reviews' ? 'border-amber-400 text-amber-300' : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Client Reviews ({currentUser.sellerReviewsCount || 12})
            </button>
          </div>

        </div>

        {/* TAB CONTENTS */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Bio & Skills */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" /> Executive Dossier & Bio
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {currentUser.bio || "No custom bio provided yet. Add your specialized experience, global track record, and technical skill set to highlight your offerings."}
                </p>
              </div>

              {/* Skills Suite */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" /> Verified Technical Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(currentUser.skills || ['AI Agent Fine-Tuning', 'Figma Systems', 'Full-Stack React', 'Solidity Smart Contracts', 'Fintech Architecture']).map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl bg-[#141424] border border-amber-500/30 text-amber-300 text-xs font-semibold shadow-inner"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Globe className="w-4 h-4 text-amber-400" /> Languages Spoken
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {(currentUser.languages || ['English (Native)', 'Japanese (Fluent)', 'German (Conversational)']).map(lang => (
                    <div key={lang} className="p-3 rounded-2xl bg-[#141424] border border-zinc-800 text-xs font-semibold text-zinc-200">
                      {lang}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Sidebar: Security & Account Meta */}
            <div className="space-y-6">
              
              <div className="p-6 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-amber-400">Account Credentials</h3>
                
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-2 border-b border-zinc-800">
                    <span className="text-zinc-400">Email</span>
                    <span className="text-white font-mono">{currentUser.email}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-zinc-800">
                    <span className="text-zinc-400">Phone</span>
                    <span className="text-white font-mono">{currentUser.phone || '+1 (555) 019-2831'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-zinc-800">
                    <span className="text-zinc-400">Email Status</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-zinc-400">2FA Protection</span>
                    <span className={currentUser.isTwoFactorEnabled ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                      {currentUser.isTwoFactorEnabled ? "Active" : "Disabled"}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentView('account-settings')}
                  className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                >
                  Manage Security & Settings
                </button>
              </div>

            </div>

          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Active Marketplace Offerings</h3>
              <button
                onClick={() => setCurrentView('seller-dashboard')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 text-xs font-bold shadow-lg"
              >
                <Plus className="w-4 h-4" /> Create New Service
              </button>
            </div>

            {userServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userServices.map(srv => (
                  <ServiceCard key={srv.id} service={srv} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20">
                <Briefcase className="w-12 h-12 text-amber-400/50 mx-auto mb-3" />
                <p className="text-base font-bold text-white">No Active Offerings Yet</p>
                <p className="text-xs text-zinc-400 mt-1 max-w-md mx-auto">
                  Publish high-converting service listings on GS WORK to receive orders from global clients.
                </p>
              </div>
            )}
          </div>
        )}

        {/* PORTFOLIO TAB */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Selected Project Showcase</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(currentUser.portfolio || [
                { id: 'p1', title: 'Aegis Dark UI System', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80', category: 'Figma UI' },
                { id: 'p2', title: 'Neural RAG Hub', image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80', category: 'AI Pipeline' },
                { id: 'p3', title: 'Swiss Wealth Portal', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', category: 'Fintech' }
              ]).map(item => (
                <div key={item.id} className="group rounded-2xl bg-[#0D0D18] border border-amber-500/20 overflow-hidden hover:border-amber-400 transition-all">
                  <div className="h-48 overflow-hidden relative">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-bold text-amber-300 border border-amber-500/30">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white">{item.title}</h4>
                    <ExternalLink className="w-4 h-4 text-amber-400 opacity-60 group-hover:opacity-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" /> Client Testimonials
              </h3>

              <div className="space-y-4 pt-2">
                {[
                  {
                    client: 'Vance Capital Ltd.',
                    rating: 5,
                    date: 'August 2026',
                    comment: 'Exceptional delivery speed, zero bugs, and absolute master craftsmanship in dark mode UI design.'
                  },
                  {
                    client: 'Aegis Hedge Systems',
                    rating: 5,
                    date: 'July 2026',
                    comment: 'The fine-tuned LLM engine delivered by this provider handled enterprise production load effortlessly.'
                  }
                ].map((rev, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#141424] border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-300">{rev.client}</span>
                      <span className="text-[10px] text-zinc-500">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* EDIT PROFILE MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="relative w-full max-w-lg bg-[#0D0D18] border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <h3 className="text-base font-bold text-white">Edit Profile Dossier</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Full Display Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Professional Headline / Title</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="e.g. Senior AI Systems Architect"
                  className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Bio / Overview</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Country</label>
                  <input
                    type="text"
                    value={editCountry}
                    onChange={(e) => setEditCountry(e.target.value)}
                    className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Skills (comma separated)</label>
                  <input
                    type="text"
                    value={editSkills}
                    onChange={(e) => setEditSkills(e.target.value)}
                    placeholder="React, Figma, AI"
                    className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold rounded-xl text-xs shadow-lg"
              >
                Save Dossier Changes
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
