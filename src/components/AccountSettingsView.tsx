import React, { useState } from 'react';
import { 
  User as UserIcon, 
  ShieldCheck, 
  Bell, 
  Eye, 
  Wallet, 
  Globe, 
  Lock, 
  Smartphone, 
  Key, 
  LogOut, 
  CheckCircle2, 
  AlertCircle, 
  QrCode, 
  Download, 
  Trash2, 
  Laptop, 
  Shield, 
  CreditCard,
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
  FileText,
  Clock,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CurrencyCode } from '../types';

export const AccountSettingsView: React.FC = () => {
  const { 
    currentUser, 
    updateUserProfile, 
    activeSessions, 
    revokeSession, 
    loginActivity, 
    toggleTwoFactor,
    logoutFromAllDevices,
    openLogoutModal,
    currentCurrency,
    setCurrentCurrency,
    formatCurrency,
    userLanguage,
    setUserLanguage,
    orders,
    payoutRequests
  } = useApp();

  const [activeTab, setActiveTab] = useState<'account' | 'security' | 'notifications' | 'privacy' | 'wallet'>('account');

  // Account tab state
  const [emailInput, setEmailInput] = useState(currentUser.email);
  const [phoneInput, setPhoneInput] = useState(currentUser.phone || '+1 (555) 392-1084');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  // 2FA modal state
  const [is2faModalOpen, setIs2faModalOpen] = useState(false);

  // Notifications state
  const [notifPrefs, setNotifPrefs] = useState(currentUser.notificationPreferences || {
    orderNotifs: true,
    messageNotifs: true,
    paymentNotifs: true,
    promoNotifs: false,
    emailNotifs: true,
    pushNotifs: true,
  });

  // Privacy state
  const [privacyPrefs, setPrivacyPrefs] = useState(currentUser.privacyPreferences || {
    profileVisibility: 'public' as const,
    onlineStatus: true,
    messagePermissions: 'everyone' as const,
  });

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      email: emailInput,
      phone: phoneInput,
      preferredLanguage: userLanguage
    });
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword !== confirmPassword) {
      alert('Passwords do not match or field is empty.');
      return;
    }
    setPasswordSuccess(true);
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordSuccess(false), 3000);
  };

  const handleNotifToggle = (key: keyof typeof notifPrefs) => {
    const updated = { ...notifPrefs, [key]: !notifPrefs[key] };
    setNotifPrefs(updated);
    updateUserProfile({ notificationPreferences: updated });
  };

  const handlePrivacyToggle = (key: keyof typeof privacyPrefs, val: any) => {
    const updated = { ...privacyPrefs, [key]: val };
    setPrivacyPrefs(updated);
    updateUserProfile({ privacyPreferences: updated });
  };

  const languagesList = [
    'English',
    'German',
    'Japanese',
    'Spanish',
    'Arabic',
    'French',
    'Chinese',
    'Italian'
  ];

  const currenciesList: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'JPY', 'AED', 'INR'];

  return (
    <div className="min-h-screen bg-[#08080C] text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Account & Security Hub</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold uppercase tracking-wider">
                Enterprise Shield
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Manage multi-currency preferences, two-factor authentication, active devices, and wallet authorization
            </p>
          </div>

          <button
            onClick={openLogoutModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold transition-all"
          >
            <LogOut className="w-4 h-4 text-rose-400" />
            <span>Log Out Account</span>
          </button>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex gap-2 overflow-x-auto pb-2 border-b border-zinc-800">
          {[
            { id: 'account', label: 'Account Profile', icon: UserIcon },
            { id: 'security', label: 'Security & 2FA', icon: ShieldCheck },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'privacy', label: 'Privacy & Data', icon: Eye },
            { id: 'wallet', label: 'Wallet & Earnings', icon: Wallet },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive 
                    ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-amber-400/60 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' 
                    : 'bg-[#12121E] border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-zinc-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ACCOUNT PROFILE */}
        {activeTab === 'account' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2 space-y-6">
              
              {/* Account General Settings */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-6">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <UserIcon className="w-4 h-4 text-amber-400" /> Account Contact & Language
                </h2>

                <form onSubmit={handleSaveAccount} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Phone Number</label>
                      <input
                        type="text"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Preferred Language</label>
                      <select
                        value={userLanguage}
                        onChange={(e) => {
                          setUserLanguage(e.target.value);
                          updateUserProfile({ preferredLanguage: e.target.value });
                        }}
                        className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none appearance-none"
                      >
                        {languagesList.map(l => (
                          <option key={l} value={l} className="bg-[#141424] text-white">{l}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Preferred Display Currency</label>
                      <select
                        value={currentCurrency}
                        onChange={(e) => setCurrentCurrency(e.target.value as CurrencyCode)}
                        className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none appearance-none"
                      >
                        {currenciesList.map(c => (
                          <option key={c} value={c} className="bg-[#141424] text-white">{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs shadow-lg transition-all"
                  >
                    Save Contact & Localization
                  </button>
                </form>
              </div>

              {/* Password Change Box */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-6">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber-400" /> Change Security Password
                </h2>

                {passwordSuccess && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Password updated successfully! All active sessions remain protected.</span>
                  </div>
                )}

                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Current Password</label>
                    <input
                      type="password"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">New Password</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Min 8 chars"
                        className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Confirm New Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Min 8 chars"
                        className="w-full bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="py-3 px-6 rounded-xl bg-[#1A1A2E] hover:bg-[#22223D] border border-amber-500/30 text-amber-300 font-bold text-xs transition-all"
                  >
                    Update Password
                  </button>
                </form>
              </div>

            </div>

            {/* Sidebar Summary Card */}
            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-amber-400">Account Overview</h3>
                
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#141424] border border-zinc-800">
                  <img src={currentUser.avatar} alt={currentUser.name} className="w-12 h-12 rounded-xl object-cover ring-2 ring-amber-500/30" />
                  <div>
                    <p className="text-xs font-bold text-white">{currentUser.name}</p>
                    <p className="text-[10px] text-amber-400">@{currentUser.username}</p>
                    <p className="text-[10px] text-zinc-400 capitalize">{currentUser.role} Workspace</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-zinc-400 py-1 border-b border-zinc-800">
                    <span>Country</span>
                    <span className="text-white font-medium">{currentUser.country}</span>
                  </div>
                  <div className="flex justify-between text-zinc-400 py-1 border-b border-zinc-800">
                    <span>KYC Verification</span>
                    <span className="text-emerald-400 font-bold capitalize">{currentUser.kycStatus}</span>
                  </div>
                  <div className="flex justify-between text-zinc-400 py-1">
                    <span>Member Since</span>
                    <span className="text-white font-medium">{currentUser.memberSince}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: SECURITY & 2FA */}
        {activeTab === 'security' && (
          <div className="space-y-8">
            
            {/* 2FA Protection Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-white">Two-Factor Authentication (2FA)</h2>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${currentUser.isTwoFactorEnabled ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'}`}>
                      {currentUser.isTwoFactorEnabled ? 'Active Protection' : 'Disabled'}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 max-w-xl">
                    Add an extra layer of security using Google Authenticator, Authy, or hardware security keys for wallet transactions.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIs2faModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all flex items-center gap-2"
                >
                  <QrCode className="w-4 h-4" /> Setup QR Authenticator
                </button>
                <button
                  onClick={toggleTwoFactor}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    currentUser.isTwoFactorEnabled 
                      ? 'bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30' 
                      : 'bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 shadow-md'
                  }`}
                >
                  {currentUser.isTwoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                </button>
              </div>
            </div>

            {/* Active Sessions Suite */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Laptop className="w-4 h-4 text-amber-400" /> Active Sessions & Devices
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">Manage current signed-in devices across web and mobile</p>
                </div>

                <button
                  onClick={logoutFromAllDevices}
                  className="px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 text-xs font-bold transition-all"
                >
                  Logout From All Other Devices
                </button>
              </div>

              <div className="space-y-3 pt-2">
                {activeSessions.map(sess => (
                  <div key={sess.id} className="p-4 rounded-2xl bg-[#141424] border border-zinc-800/80 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#1B1B30] text-amber-400 flex items-center justify-center shrink-0">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold text-white">{sess.device}</p>
                          {sess.isCurrent && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[9px] font-bold">
                              Current Session
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-400 mt-0.5">{sess.browser} • {sess.location} ({sess.ip})</p>
                        <span className="text-[10px] text-zinc-500">Last active: {sess.lastActive}</span>
                      </div>
                    </div>

                    {!sess.isCurrent && (
                      <button
                        onClick={() => revokeSession(sess.id)}
                        className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-rose-500/20 hover:text-rose-300 text-zinc-400 text-xs font-semibold transition-colors"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Login Activity Logs */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" /> Recent Security Login Activity
              </h2>

              <div className="space-y-2">
                {loginActivity.map(log => (
                  <div key={log.id} className="p-3.5 rounded-2xl bg-[#141424] border border-zinc-800/80 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <Shield className={`w-4 h-4 ${log.status === 'successful' ? 'text-emerald-400' : 'text-amber-400'}`} />
                      <div>
                        <p className="font-semibold text-white">{log.device} - {log.location}</p>
                        <p className="text-[10px] text-zinc-400">{log.timestamp} • IP: {log.ip}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${log.status === 'successful' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                      {log.status === 'successful' ? 'Authorized' : 'Suspicious Flag'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: NOTIFICATIONS PREFERENCES */}
        {activeTab === 'notifications' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-400" /> Notification Channels & Triggers
            </h2>

            <div className="space-y-4 divide-y divide-zinc-800/80">
              {[
                { key: 'orderNotifs', title: 'Order & Milestone Updates', desc: 'Alerts when orders are placed, delivered, revised or approved.' },
                { key: 'messageNotifs', title: 'Direct Messages & Chat', desc: 'Instant notifications when clients or sellers send chat messages.' },
                { key: 'paymentNotifs', title: 'Wallet & Escrow Payouts', desc: 'Real-time updates on deposit, escrow releases, and bank withdrawals.' },
                { key: 'emailNotifs', title: 'Email Digest Notifications', desc: 'Daily summary digests of platform activity and dispute decisions.' },
                { key: 'pushNotifs', title: 'Browser Push Alerts', desc: 'Real-time desktop push popups for urgent messages and system events.' },
                { key: 'promoNotifs', title: 'Promotional & Product Updates', desc: 'New platform feature releases, seller growth tips, and ecosystem updates.' },
              ].map(item => {
                const k = item.key as keyof typeof notifPrefs;
                return (
                  <div key={k} className="pt-4 first:pt-0 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-white">{item.title}</p>
                      <p className="text-[11px] text-zinc-400 mt-0.5">{item.desc}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleNotifToggle(k)}
                      className={`w-12 h-6 rounded-full p-1 transition-colors relative shrink-0 ${
                        notifPrefs[k] ? 'bg-amber-500' : 'bg-zinc-800'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-zinc-950 transition-transform ${
                        notifPrefs[k] ? 'translate-x-6' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: PRIVACY & DATA */}
        {activeTab === 'privacy' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-amber-400" /> Privacy & Data Rights Controls
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Profile Visibility</label>
                <select
                  value={privacyPrefs.profileVisibility}
                  onChange={(e) => handlePrivacyToggle('profileVisibility', e.target.value)}
                  className="w-full max-w-md bg-[#141424] text-white text-xs rounded-xl p-3 border border-amber-500/20 focus:outline-none"
                >
                  <option value="public">Public (Visible to everyone & search engines)</option>
                  <option value="clients_only">Clients Only (Only registered GS WORK buyers)</option>
                  <option value="private">Private (Invite only)</option>
                </select>
              </div>

              <div className="flex items-center justify-between max-w-md pt-2 border-t border-zinc-800">
                <div>
                  <p className="text-xs font-bold text-white">Show Online Status Indicator</p>
                  <p className="text-[11px] text-zinc-400">Display green active status badge when browsing</p>
                </div>
                <button
                  type="button"
                  onClick={() => handlePrivacyToggle('onlineStatus', !privacyPrefs.onlineStatus)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors relative ${
                    privacyPrefs.onlineStatus ? 'bg-amber-500' : 'bg-zinc-800'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full bg-zinc-950 transition-transform ${
                    privacyPrefs.onlineStatus ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              <div className="pt-6 border-t border-zinc-800 space-y-4">
                <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider">GDPR Data Download & Deletion</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => alert('Preparing complete encrypted ZIP export of your GS WORK data & transaction logs... Check email in 5 mins.')}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141424] border border-amber-500/30 text-amber-300 text-xs font-semibold hover:bg-amber-500/10 transition-all"
                  >
                    <Download className="w-4 h-4" /> Download My Full Data Archive
                  </button>

                  <button
                    type="button"
                    onClick={() => alert('Data deletion request lodged. A compliance representative will confirm via email within 24 hours.')}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold hover:bg-rose-500/20 transition-all"
                  >
                    <Trash2 className="w-4 h-4" /> Request Account Data Purge
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: WALLET & EARNINGS */}
        {activeTab === 'wallet' && (
          <div className="space-y-8">
            
            {/* Wallet Balance Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#121222] to-[#0D0D18] border border-amber-500/30 shadow-xl space-y-2">
                <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Available Balance</p>
                <p className="text-2xl font-black text-amber-300">{formatCurrency(currentUser.totalEarnings || 128400)}</p>
                <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Ready for immediate withdrawal
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#121222] to-[#0D0D18] border border-amber-500/20 shadow-xl space-y-2">
                <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Pending Escrow</p>
                <p className="text-2xl font-black text-white">{formatCurrency(2850)}</p>
                <p className="text-[10px] text-amber-400 font-semibold">Holds until order completion</p>
              </div>

              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#121222] to-[#0D0D18] border border-amber-500/20 shadow-xl space-y-2">
                <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Total Lifetime Volume</p>
                <p className="text-2xl font-black text-amber-400">{formatCurrency((currentUser.totalEarnings || 0) + (currentUser.totalSpent || 0) + 148500)}</p>
                <p className="text-[10px] text-zinc-400 font-semibold">256-Bit Escrow Protection</p>
              </div>

            </div>

            {/* Payout Requests & Withdrawals */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D18] border border-amber-500/20 space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-amber-400" /> Recent Payout Withdrawals
              </h2>

              <div className="space-y-3">
                {payoutRequests.map(p => (
                  <div key={p.id} className="p-4 rounded-2xl bg-[#141424] border border-zinc-800 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{p.method} - {formatCurrency(p.amount)}</p>
                        <p className="text-[10px] text-zinc-400">{p.requestedAt} • ID: {p.id}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      p.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* 2FA SETUP MODAL */}
      {is2faModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="relative w-full max-w-md bg-[#0D0D18] border border-amber-500/30 rounded-3xl p-6 text-center space-y-4">
            <h3 className="text-lg font-bold text-white">Setup Authenticator 2FA</h3>
            <p className="text-xs text-zinc-400">Scan QR code using Google Authenticator or Authy</p>

            <div className="w-44 h-44 bg-white p-3 rounded-2xl mx-auto flex items-center justify-center shadow-2xl">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=otpauth://totp/GSWORK:sterling@vancecapital.global?secret=GSWORK2FASECRET99&issuer=GSWORK"
                alt="2FA QR Code"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#141424] border border-zinc-800 text-[11px] font-mono text-amber-300">
              SECRET KEY: GSWORK-2FA-SEC-9982
            </div>

            <button
              onClick={() => {
                toggleTwoFactor();
                setIs2faModalOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold text-xs"
            >
              Verify & Enable 2FA
            </button>
            <button onClick={() => setIs2faModalOpen(false)} className="text-xs text-zinc-400 hover:text-white block mx-auto">
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
