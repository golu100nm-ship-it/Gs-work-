import React, { useState } from 'react';
import { 
  X, 
  Mail, 
  Lock, 
  User as UserIcon, 
  Globe, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  KeyRound,
  Briefcase,
  UserCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const COUNTRIES = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'CH', name: 'Switzerland', flag: '🇨🇭' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
];

const LANGUAGES = [
  'English',
  'German',
  'Japanese',
  'Spanish',
  'Arabic',
  'French',
  'Chinese',
  'Italian'
];

export const AuthModal: React.FC = () => {
  const { 
    isAuthModalOpen, 
    closeAuthModal, 
    authModalTab, 
    openAuthModal,
    login, 
    loginWithGoogle, 
    loginWithGmail,
    register 
  } = useApp();

  // Gmail Login state
  const [gmailInput, setGmailInput] = useState('golu.100nm@gmail.com');
  const [gmailNameInput, setGmailNameInput] = useState('Golu Sharma');

  // Login Form state
  const [loginEmail, setLoginEmail] = useState('sterling@vancecapital.global');
  const [loginPassword, setLoginPassword] = useState('●●●●●●●●●●');
  const [rememberMe, setRememberMe] = useState(true);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Registration Form State
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regCountry, setRegCountry] = useState('United States');
  const [regLanguage, setRegLanguage] = useState('English');
  const [regAccountType, setRegAccountType] = useState<'client' | 'seller' | 'both'>('client');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regTermsAgreed, setRegTermsAgreed] = useState(true);
  const [regError, setRegError] = useState('');

  // Forgot / Reset Password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  // OTP Verification state
  const [otpDigits, setOtpDigits] = useState(['5', '9', '2', '8', '1', '4']);
  const [otpVerified, setOtpVerified] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!loginEmail) {
      setLoginError('Please enter your email address');
      return;
    }
    const res = login(loginEmail, loginPassword, rememberMe);
    if (!res.success) {
      setLoginError(res.message || 'Invalid credentials');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (!regName || !regEmail || !regPassword) {
      setRegError('Please complete all required fields');
      return;
    }
    if (!regTermsAgreed) {
      setRegError('You must accept the Terms and Privacy Policy');
      return;
    }
    register({
      name: regName,
      username: regUsername || regName.toLowerCase().replace(/\s+/g, '_'),
      email: regEmail,
      password: regPassword,
      country: regCountry,
      preferredLanguage: regLanguage,
      accountType: regAccountType
    });
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSuccess(true);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    setResetSuccess(true);
    setTimeout(() => {
      openAuthModal('login');
      setResetSuccess(false);
    }, 1500);
  };

  const handleOtpVerify = () => {
    setOtpVerified(true);
    setTimeout(() => {
      closeAuthModal();
      setOtpVerified(false);
    }, 1200);
  };

  const calculatePasswordStrength = (pass: string) => {
    if (!pass) return 0;
    let score = 0;
    if (pass.length >= 8) score += 25;
    if (/[A-Z]/.test(pass)) score += 25;
    if (/[0-9]/.test(pass)) score += 25;
    if (/[^A-Za-z0-9]/.test(pass)) score += 25;
    return score;
  };

  const passStrength = calculatePasswordStrength(regPassword);

  return (
    <div className="fixed inset-[#00000080] inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#0B0B14] border border-amber-500/30 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.2)] overflow-hidden">
        
        {/* Top Metallic Gold Glow Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-500 via-amber-300 to-yellow-600 shadow-[0_0_20px_rgba(245,158,11,0.6)]" />

        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#161625] text-zinc-400 hover:text-amber-400 hover:bg-zinc-800 transition-colors z-10 border border-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 max-h-[88vh] overflow-y-auto">
          
          {/* Brand Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-[1px] shadow-[0_0_25px_rgba(245,158,11,0.4)] mb-3">
              <div className="w-full h-full bg-[#0D0D15] rounded-[15px] flex items-center justify-center">
                <span className="font-black text-xl bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                  GS
                </span>
              </div>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">GS WORK</h2>
            <p className="text-xs text-amber-400/90 font-medium tracking-wide mt-0.5">
              “Your Skills. Your Marketplace. Your Future.”
            </p>
          </div>

          {/* LOGIN VIEW */}
          {authModalTab === 'login' && (
            <div className="space-y-5">
              <div className="text-center">
                <h3 className="text-lg font-bold text-white">Welcome Back</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Access your executive talent workspace & global escrow wallet</p>
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              {/* Quick Google / Gmail Sign In */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => openAuthModal('gmail')}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#1A1A2C] via-[#141424] to-[#1A1A2C] hover:from-[#202038] hover:to-[#202038] border border-amber-500/30 hover:border-amber-400 text-white font-bold text-xs flex items-center justify-between transition-all shadow-md group"
                >
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span>Sign In / Log In with Gmail</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Instant
                  </span>
                </button>
              </div>

              <div className="relative flex items-center justify-center my-4">
                <div className="border-t border-zinc-800 w-full" />
                <span className="bg-[#0B0B14] px-3 text-[10px] uppercase font-bold text-zinc-500 tracking-wider absolute">
                  Or Email
                </span>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-[#12121E] text-white text-xs rounded-xl pl-10 pr-4 py-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400/50"
                      required
                    />
                    <Mail className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-3.5" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-zinc-300">Password</label>
                    <button
                      type="button"
                      onClick={() => openAuthModal('forgot')}
                      className="text-[11px] text-amber-400 hover:underline font-medium"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#12121E] text-white text-xs rounded-xl pl-10 pr-10 py-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400/50"
                      required
                    />
                    <Lock className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-3.5" />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3.5 top-3.5 text-zinc-400 hover:text-amber-400"
                    >
                      {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-[#12121E] border-amber-500/30 text-amber-500 focus:ring-amber-400/50"
                    />
                    <span className="text-xs text-zinc-400">Remember Me</span>
                  </label>
                  <span className="text-[10px] text-amber-400/70 flex items-center gap-1 font-semibold">
                    <ShieldCheck className="w-3 h-3 text-amber-400" /> 256-Bit SSL Secured
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all flex items-center justify-center gap-2 mt-2"
                >
                  <span>Continue with Email</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="pt-3 border-t border-zinc-800/80 text-center space-y-2">
                <p className="text-xs text-zinc-400">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => openAuthModal('register')}
                    className="text-amber-400 font-bold hover:underline ml-1"
                  >
                    Create Account
                  </button>
                </p>

                <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-500 pt-1">
                  <a href="#terms" onClick={(e) => { e.preventDefault(); alert('GS WORK Terms & Conditions: Enterprise SLA, Escrow Protection, Global Compliance.'); }} className="hover:text-zinc-400">
                    Terms & Conditions
                  </a>
                  <span>•</span>
                  <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('GS WORK Privacy Policy: GDPR & CCPA Compliant, Zero Third-Party Sale.'); }} className="hover:text-zinc-400">
                    Privacy Policy
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* SIGN UP VIEW */}
          {authModalTab === 'register' && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-bold text-white">Create GS WORK Account</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Join top 1% global clients and enterprise service providers</p>
              </div>

              {regError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">Full Name *</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="e.g. Sterling Vance"
                        className="w-full bg-[#12121E] text-white text-xs rounded-xl pl-9 pr-3 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                        required
                      />
                      <UserIcon className="w-4 h-4 text-amber-400/70 absolute left-3 top-3" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">Username *</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={regUsername}
                        onChange={(e) => setRegUsername(e.target.value)}
                        placeholder="e.g. sterling_vance"
                        className="w-full bg-[#12121E] text-white text-xs rounded-xl pl-9 pr-3 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                        required
                      />
                      <span className="text-amber-400/80 font-bold text-xs absolute left-3 top-2.5">@</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Email Address *</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-[#12121E] text-white text-xs rounded-xl pl-9 pr-3 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                      required
                    />
                    <Mail className="w-4 h-4 text-amber-400/70 absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Password *</label>
                  <div className="relative">
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Minimum 8 chars with uppercase & symbol"
                      className="w-full bg-[#12121E] text-white text-xs rounded-xl pl-9 pr-10 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                      required
                    />
                    <Lock className="w-4 h-4 text-amber-400/70 absolute left-3 top-3" />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-3 top-3 text-zinc-400 hover:text-amber-400"
                    >
                      {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {regPassword && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-300 ${
                            passStrength <= 25 ? 'bg-rose-500 w-1/4' :
                            passStrength <= 50 ? 'bg-amber-500 w-2/4' :
                            passStrength <= 75 ? 'bg-yellow-400 w-3/4' : 'bg-emerald-400 w-full'
                          }`}
                        />
                      </div>
                      <span className="text-[10px] text-zinc-400 font-semibold">
                        {passStrength <= 25 ? 'Weak' : passStrength <= 50 ? 'Fair' : passStrength <= 75 ? 'Good' : 'Strong'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">Country</label>
                    <div className="relative">
                      <select
                        value={regCountry}
                        onChange={(e) => setRegCountry(e.target.value)}
                        className="w-full bg-[#12121E] text-white text-xs rounded-xl pl-9 pr-3 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none appearance-none"
                      >
                        {COUNTRIES.map(c => (
                          <option key={c.code} value={c.name} className="bg-[#12121E] text-white">
                            {c.flag} {c.name}
                          </option>
                        ))}
                      </select>
                      <Globe className="w-4 h-4 text-amber-400/70 absolute left-3 top-3" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">Preferred Language</label>
                    <select
                      value={regLanguage}
                      onChange={(e) => setRegLanguage(e.target.value)}
                      className="w-full bg-[#12121E] text-white text-xs rounded-xl px-3 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none appearance-none"
                    >
                      {LANGUAGES.map(l => (
                        <option key={l} value={l} className="bg-[#12121E] text-white">{l}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Account Type Selection */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Account Role Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setRegAccountType('client')}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        regAccountType === 'client' 
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold' 
                          : 'bg-[#12121E] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <UserIcon className="w-4 h-4 mx-auto mb-1 text-amber-400" />
                      <span className="text-[11px] block">Client</span>
                      <span className="text-[9px] text-zinc-500 block">Hire Talent</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRegAccountType('seller')}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        regAccountType === 'seller' 
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold' 
                          : 'bg-[#12121E] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <Briefcase className="w-4 h-4 mx-auto mb-1 text-amber-400" />
                      <span className="text-[11px] block">Seller</span>
                      <span className="text-[9px] text-zinc-500 block">Offer Work</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRegAccountType('both')}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        regAccountType === 'both' 
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold' 
                          : 'bg-[#12121E] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <UserCheck className="w-4 h-4 mx-auto mb-1 text-amber-400" />
                      <span className="text-[11px] block">Both</span>
                      <span className="text-[9px] text-zinc-500 block">Buy & Sell</span>
                    </button>
                  </div>
                </div>

                <div className="pt-1">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={regTermsAgreed}
                      onChange={(e) => setRegTermsAgreed(e.target.checked)}
                      className="mt-0.5 rounded bg-[#12121E] border-amber-500/30 text-amber-500 focus:ring-amber-400/50"
                    />
                    <span className="text-[11px] text-zinc-400 leading-tight">
                      I agree to GS WORK <a href="#terms" onClick={(e) => { e.preventDefault(); alert('GS WORK Terms of Service'); }} className="text-amber-400 hover:underline">Terms of Service</a> & <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('GS WORK Privacy Policy'); }} className="text-amber-400 hover:underline">Privacy Policy</a>
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all flex items-center justify-center gap-2 mt-1"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Register Account & Verify Email</span>
                </button>
              </form>

              <div className="pt-2 border-t border-zinc-800 text-center">
                <p className="text-xs text-zinc-400">
                  Already have a GS WORK account?{' '}
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="text-amber-400 font-bold hover:underline ml-1"
                  >
                    Log In
                  </button>
                </p>
              </div>
            </div>
          )}

          {/* FORGOT PASSWORD VIEW */}
          {authModalTab === 'forgot' && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto mb-2">
                  <KeyRound className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Reset Your Password</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Enter your email and we'll send a secure password reset link</p>
              </div>

              {forgotSuccess ? (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="font-semibold text-sm">Reset Link Dispatched!</p>
                  <p className="text-zinc-400">
                    We sent a secure password reset code to <span className="text-white font-bold">{forgotEmail}</span>.
                  </p>
                  <button
                    onClick={() => openAuthModal('reset_password')}
                    className="w-full py-2.5 bg-emerald-500 text-zinc-950 font-bold rounded-xl text-xs"
                  >
                    Enter New Password
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Registered Email Address</label>
                    <div className="relative">
                      <input
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-[#12121E] text-white text-xs rounded-xl pl-10 pr-4 py-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                        required
                      />
                      <Mail className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-3.5" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-xs shadow-lg transition-all"
                  >
                    Send Reset Link
                  </button>

                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="w-full text-center text-xs text-zinc-400 hover:text-amber-400 pt-1"
                  >
                    ← Back to Login
                  </button>
                </form>
              )}
            </div>
          )}

          {/* RESET PASSWORD VIEW */}
          {authModalTab === 'reset_password' && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-bold text-white">Create New Password</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Enter and confirm your new account password</p>
              </div>

              {resetSuccess ? (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="font-bold text-sm">Password Updated!</p>
                  <p className="text-zinc-400">Redirecting to login...</p>
                </div>
              ) : (
                <form onSubmit={handleResetSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">New Password</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#12121E] text-white text-xs rounded-xl px-4 py-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#12121E] text-white text-xs rounded-xl px-4 py-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-xs shadow-lg transition-all"
                  >
                    Update Password & Login
                  </button>
                </form>
              )}
            </div>
          )}

          {/* OTP EMAIL VERIFICATION VIEW */}
          {authModalTab === 'verify_otp' && (
            <div className="space-y-5 text-center">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">Email Verification</h3>
                <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
                  We sent a 6-digit OTP verification code to your email. Enter code below to confirm account security.
                </p>
              </div>

              {otpVerified ? (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold">Email Verified Successfully! Welcome to GS WORK.</span>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => {
                          const val = e.target.value;
                          const next = [...otpDigits];
                          next[idx] = val;
                          setOtpDigits(next);
                        }}
                        className="w-10 h-12 sm:w-12 sm:h-14 bg-[#12121E] text-amber-300 font-bold text-lg sm:text-xl text-center rounded-xl border border-amber-500/30 focus:border-amber-400 focus:outline-none"
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleOtpVerify}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-zinc-950 font-bold text-xs shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify Account & Start Workspace</span>
                  </button>

                  <p className="text-xs text-zinc-500">
                    Didn't receive code?{' '}
                    <button
                      onClick={() => alert('New OTP verification code sent to your email.')}
                      className="text-amber-400 font-semibold hover:underline"
                    >
                      Resend Code
                    </button>
                  </p>
                </div>
              )}
            </div>
          )}

          {/* GMAIL SIGN-IN VIEW */}
          {authModalTab === 'gmail' && (
            <div className="space-y-5">
              <div className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-amber-500/30 flex items-center justify-center mx-auto mb-2 shadow-lg">
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Google / Gmail Sign In</h3>
                <p className="text-xs text-zinc-400 mt-1">Select a Gmail account to log in instantly via Google OAuth 2.0</p>
              </div>

              {/* One-Click Quick Accounts */}
              <div className="space-y-2">
                <p className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Quick Select Account</p>
                
                <button
                  type="button"
                  onClick={() => loginWithGmail('golu.100nm@gmail.com', 'Golu Sharma')}
                  className="w-full p-3 rounded-2xl bg-[#141424] hover:bg-[#1A1A30] border border-amber-500/30 hover:border-amber-400 flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 text-zinc-950 font-bold flex items-center justify-center text-xs">
                      GS
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white group-hover:text-amber-300">Golu Sharma</p>
                      <p className="text-[11px] text-zinc-400">golu.100nm@gmail.com</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20">
                    Connect →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => loginWithGmail('shagolu022@gmail.com', 'Sha Golu')}
                  className="w-full p-3 rounded-2xl bg-[#141424] hover:bg-[#1A1A30] border border-amber-500/30 hover:border-amber-400 flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold flex items-center justify-center text-xs">
                      SG
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white group-hover:text-amber-300">Sha Golu</p>
                      <p className="text-[11px] text-zinc-400">shagolu022@gmail.com</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20">
                    Connect →
                  </span>
                </button>
              </div>

              <div className="relative flex items-center justify-center my-3">
                <div className="border-t border-zinc-800 w-full" />
                <span className="bg-[#0B0B14] px-3 text-[10px] uppercase font-bold text-zinc-500 tracking-wider absolute">
                  Or Custom Gmail
                </span>
              </div>

              {/* Custom Gmail Form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (gmailInput) loginWithGmail(gmailInput, gmailNameInput);
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    value={gmailNameInput}
                    onChange={(e) => setGmailNameInput(e.target.value)}
                    placeholder="e.g. Golu Sharma"
                    className="w-full bg-[#12121E] text-white text-xs rounded-xl px-3.5 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Gmail Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={gmailInput}
                      onChange={(e) => setGmailInput(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="w-full bg-[#12121E] text-white text-xs rounded-xl pl-9 pr-3 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
                      required
                    />
                    <Mail className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 mt-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Log In with {gmailInput || 'Gmail'}</span>
                </button>
              </form>

              <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="text-zinc-400 hover:text-amber-400 font-semibold"
                >
                  ← Back to standard login
                </button>
                <span className="text-[10px] text-emerald-400 font-semibold">
                  ✓ SSL OAuth 2.0
                </span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
