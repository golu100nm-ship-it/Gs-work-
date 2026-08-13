import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ActiveSession,
  Category, 
  CurrencyCode, 
  Dispute, 
  KYCSubmission, 
  LoginActivityItem,
  Message, 
  NotificationItem, 
  Order, 
  PayoutRequest, 
  PlatformSettings, 
  Service, 
  User, 
  UserRole 
} from '../types';
import { CATEGORIES, CURRENCIES, INITIAL_ORDERS, INITIAL_PLATFORM_SETTINGS, INITIAL_SERVICES, MOCK_USERS } from '../data/mockData';

interface AppContextType {
  // Navigation & View
  currentView: string;
  setCurrentView: (view: string) => void;
  selectedCategoryId: string | null;
  setSelectedCategoryId: (catId: string | null) => void;
  selectedService: Service | null;
  setSelectedService: (service: Service | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Authentication & Users
  isAuthenticated: boolean;
  currentUser: User;
  setCurrentRole: (role: UserRole) => void;
  allUsers: User[];
  login: (email: string, pass: string, rememberMe?: boolean) => { success: boolean; message?: string };
  loginWithGoogle: (gmailEmail?: string) => void;
  loginWithGmail: (gmailEmail?: string, customName?: string) => void;
  register: (data: {
    name: string;
    username: string;
    email: string;
    password?: string;
    country: string;
    preferredLanguage: string;
    accountType: 'client' | 'seller' | 'both';
  }) => void;
  logout: () => void;
  logoutFromAllDevices: () => void;
  updateUserProfile: (updated: Partial<User>) => void;

  // Auth Modals
  isAuthModalOpen: boolean;
  authModalTab: 'login' | 'register' | 'forgot' | 'verify_otp' | 'reset_password' | 'gmail';
  openAuthModal: (tab?: 'login' | 'register' | 'forgot' | 'verify_otp' | 'reset_password' | 'gmail') => void;
  closeAuthModal: () => void;
  isLogoutModalOpen: boolean;
  openLogoutModal: () => void;
  closeLogoutModal: () => void;

  // Security & Sessions
  activeSessions: ActiveSession[];
  revokeSession: (sessionId: string) => void;
  loginActivity: LoginActivityItem[];
  toggleTwoFactor: () => void;

  // Internationalization
  userLanguage: string;
  setUserLanguage: (lang: string) => void;

  // Currency
  currentCurrency: CurrencyCode;
  setCurrentCurrency: (code: CurrencyCode) => void;
  formatCurrency: (amountInUSD: number) => string;

  // Platform Settings
  platformSettings: PlatformSettings;
  updateCommissionRate: (rate: number) => void;

  // Marketplace Content
  categories: Category[];
  services: Service[];
  addService: (newService: Service) => void;
  
  // Favorites
  favorites: string[]; // service IDs
  toggleFavorite: (serviceId: string) => void;

  // Orders & Flow
  orders: Order[];
  createOrder: (service: Service, packageName: string, paymentMethod: string) => Order;
  deliverOrder: (orderId: string, notes: string, files: { name: string; size: string; url: string }[]) => void;
  approveOrder: (orderId: string, rating: number, comment: string) => void;
  requestRevision: (orderId: string, notes: string) => void;
  openDispute: (orderId: string, reason: string) => void;

  // Payouts & Financials
  payoutRequests: PayoutRequest[];
  requestPayout: (amount: number, method: 'Bank Wire' | 'Crypto USDT' | 'PayPal' | 'Stripe Direct') => void;
  approvePayout: (payoutId: string) => void;

  // KYC
  kycSubmissions: KYCSubmission[];
  submitKYC: (docType: 'Passport' | 'National ID' | 'Drivers License', docNumber: string) => void;
  approveKYC: (kycId: string) => void;

  // Disputes
  disputes: Dispute[];
  resolveDispute: (disputeId: string, winner: 'client' | 'seller') => void;

  // Messages & Notifications
  messages: Message[];
  sendMessage: (receiverId: string, text: string, orderId?: string) => void;
  notifications: NotificationItem[];
  markNotificationsRead: () => void;

  // AI Assistant Drawer
  isAiDrawerOpen: boolean;
  setIsAiDrawerOpen: (open: boolean) => void;

  // OTP Verification Modal
  isOtpModalOpen: boolean;
  openOtpModal: (onSuccess: () => void) => void;
  closeOtpModal: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // All Users state with LocalStorage persistence
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('gswork_users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  useEffect(() => {
    localStorage.setItem('gswork_users', JSON.stringify(allUsers));
  }, [allUsers]);

  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('gswork_auth');
    return saved ? saved === 'true' : true;
  });

  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    return localStorage.getItem('gswork_user_id') || 'user-client-1';
  });

  const currentUser = allUsers.find(u => u.id === currentUserId) || allUsers[0];

  const [userLanguage, setUserLanguage] = useState<string>(currentUser.preferredLanguage || 'English');

  const setCurrentRole = (role: UserRole) => {
    // If not admin and trying to switch to admin without admin permission
    if (role === 'admin' && currentUser.role !== 'admin') {
      const adminUser = allUsers.find(u => u.role === 'admin');
      if (adminUser) setCurrentUserId(adminUser.id);
    } else if (role === 'seller' && currentUser.role === 'client') {
      // Find or promote user
      setAllUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, role: 'seller', accountType: 'both' } : u));
    } else if (role === 'client' && currentUser.role === 'seller') {
      // Normal switch
    }
    
    if (role === 'client') setCurrentView('client-dashboard');
    else if (role === 'seller') setCurrentView('seller-dashboard');
    else if (role === 'admin') setCurrentView('admin-dashboard');
  };

  // Auth Modals state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register' | 'forgot' | 'verify_otp' | 'reset_password' | 'gmail'>('login');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState<boolean>(false);

  const openAuthModal = (tab: 'login' | 'register' | 'forgot' | 'verify_otp' | 'reset_password' | 'gmail' = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const openLogoutModal = () => {
    setIsLogoutModalOpen(true);
  };

  const closeLogoutModal = () => {
    setIsLogoutModalOpen(false);
  };

  const addNotification = (title: string, message: string, type: 'order' | 'payment' | 'system' | 'message' = 'system') => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      time: 'Just now',
      read: false,
      type,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Login action
  const login = (email: string, pass: string, rememberMe: boolean = true) => {
    const cleanEmail = email.trim().toLowerCase();
    const foundUser = allUsers.find(u => u.email.toLowerCase() === cleanEmail);

    if (foundUser) {
      setCurrentUserId(foundUser.id);
      setIsAuthenticated(true);
      localStorage.setItem('gswork_auth', 'true');
      localStorage.setItem('gswork_user_id', foundUser.id);
      
      if (rememberMe) {
        localStorage.setItem('gswork_remember_email', cleanEmail);
      }

      addNotification('Login Successful', `Welcome back, ${foundUser.name}! Session secured with 256-bit encryption.`, 'system');
      
      // Add to login activity
      setLoginActivity(prev => [
        {
          id: `log-${Date.now()}`,
          timestamp: 'Just now',
          device: 'MacBook Pro / Chrome',
          ip: '192.168.1.102',
          location: foundUser.country || 'United States',
          status: 'successful'
        },
        ...prev
      ]);

      closeAuthModal();
      return { success: true };
    }

    // Default fallback mock login if email not registered yet
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: cleanEmail.split('@')[0].toUpperCase(),
      username: cleanEmail.split('@')[0],
      email: cleanEmail,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      role: 'client',
      accountType: 'client',
      kycStatus: 'none',
      country: 'United States',
      preferredLanguage: 'English',
      isEmailVerified: true,
      isTwoFactorEnabled: false,
      memberSince: 'Just now'
    };

    setAllUsers(prev => [newUser, ...prev]);
    setCurrentUserId(newUser.id);
    setIsAuthenticated(true);
    localStorage.setItem('gswork_auth', 'true');
    localStorage.setItem('gswork_user_id', newUser.id);

    addNotification('Account Created & Logged In', `Welcome to GS WORK, ${newUser.name}!`, 'system');
    closeAuthModal();
    return { success: true };
  };

  // Google / Gmail Sign In
  const loginWithGoogle = (gmailEmail?: string) => {
    loginWithGmail(gmailEmail);
  };

  const loginWithGmail = (gmailEmail?: string, customName?: string) => {
    const targetEmail = (gmailEmail || 'golu.100nm@gmail.com').trim().toLowerCase();
    const cleanUsername = targetEmail.split('@')[0];
    const displayName = customName || (cleanUsername.charAt(0).toUpperCase() + cleanUsername.slice(1).replace(/[._]/g, ' '));

    // Check if user with this Gmail already exists
    const existing = allUsers.find(u => u.email.toLowerCase() === targetEmail);

    if (existing) {
      const updatedUser = {
        ...existing,
        isEmailVerified: true,
        authProvider: 'google_gmail' as const
      };
      setAllUsers(prev => prev.map(u => u.id === existing.id ? updatedUser : u));
      setCurrentUserId(existing.id);
      setIsAuthenticated(true);
      localStorage.setItem('gswork_auth', 'true');
      localStorage.setItem('gswork_user_id', existing.id);

      addNotification('Gmail Login Successful', `Authenticated via Google OAuth 2.0 as ${targetEmail}`, 'system');
      closeAuthModal();
      return;
    }

    // Create a new Gmail user profile
    const newGmailUser: User = {
      id: `user-gmail-${Date.now()}`,
      name: displayName,
      username: cleanUsername,
      email: targetEmail,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      role: 'client',
      accountType: 'both',
      kycStatus: 'none',
      country: 'United States',
      preferredLanguage: 'English',
      isEmailVerified: true,
      authProvider: 'google_gmail',
      isTwoFactorEnabled: false,
      memberSince: 'Just now',
      skills: ['Product Development', 'Digital Strategy'],
      languages: ['English'],
      notificationPreferences: {
        orderNotifs: true,
        messageNotifs: true,
        paymentNotifs: true,
        promoNotifs: true,
        emailNotifs: true,
        pushNotifs: true,
      },
      privacyPreferences: {
        profileVisibility: 'public',
        onlineStatus: true,
        messagePermissions: 'everyone',
      }
    };

    setAllUsers(prev => [newGmailUser, ...prev]);
    setCurrentUserId(newGmailUser.id);
    setIsAuthenticated(true);
    localStorage.setItem('gswork_auth', 'true');
    localStorage.setItem('gswork_user_id', newGmailUser.id);

    addNotification('Gmail Account Connected', `Welcome ${displayName}! Your account was verified with Google (${targetEmail}).`, 'system');
    closeAuthModal();
  };

  // Register
  const register = (data: {
    name: string;
    username: string;
    email: string;
    password?: string;
    country: string;
    preferredLanguage: string;
    accountType: 'client' | 'seller' | 'both';
  }) => {
    const initialRole: UserRole = data.accountType === 'seller' ? 'seller' : 'client';
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name,
      username: data.username || data.name.toLowerCase().replace(/\s+/g, '_'),
      email: data.email,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80`,
      role: initialRole,
      accountType: data.accountType,
      kycStatus: 'none',
      country: data.country || 'United States',
      preferredLanguage: data.preferredLanguage || 'English',
      isEmailVerified: false,
      isTwoFactorEnabled: false,
      memberSince: 'Just now',
      languages: [data.preferredLanguage || 'English'],
      skills: ['Strategy', 'Project Management'],
      notificationPreferences: {
        orderNotifs: true,
        messageNotifs: true,
        paymentNotifs: true,
        promoNotifs: true,
        emailNotifs: true,
        pushNotifs: true,
      },
      privacyPreferences: {
        profileVisibility: 'public',
        onlineStatus: true,
        messagePermissions: 'everyone',
      }
    };

    setAllUsers(prev => [newUser, ...prev]);
    setCurrentUserId(newUser.id);
    setIsAuthenticated(true);
    localStorage.setItem('gswork_auth', 'true');
    localStorage.setItem('gswork_user_id', newUser.id);

    addNotification('Welcome to GS WORK!', `Verification code sent to ${data.email}. Please verify your email.`, 'system');

    // Switch to OTP verification modal
    setAuthModalTab('verify_otp');
  };

  // Logout
  const logout = () => {
    setIsAuthenticated(false);
    localStorage.setItem('gswork_auth', 'false');
    closeLogoutModal();
    setCurrentView('home');
    addNotification('Logged Out', 'Your active session has been securely closed.', 'system');
  };

  // Logout from all devices
  const logoutFromAllDevices = () => {
    setActiveSessions([
      {
        id: 'sess-current',
        device: 'MacBook Pro (16-inch)',
        browser: 'Chrome 122.0',
        ip: '192.168.1.102',
        location: currentUser.country || 'United States',
        lastActive: 'Active Now',
        isCurrent: true,
      }
    ]);
    addNotification('Sessions Revoked', 'Logged out from all other active devices & locations.', 'system');
  };

  // Update Profile
  const updateUserProfile = (updated: Partial<User>) => {
    setAllUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, ...updated } : u));
    addNotification('Profile Updated', 'Your profile changes have been saved successfully.', 'system');
  };

  // Sessions and Security logs
  const [activeSessions, setActiveSessions] = useState<ActiveSession[]>([
    {
      id: 'sess-1',
      device: 'MacBook Pro (16-inch)',
      browser: 'Chrome 122.0',
      ip: '192.168.1.102',
      location: 'New York, United States',
      lastActive: 'Active Now',
      isCurrent: true,
    },
    {
      id: 'sess-2',
      device: 'iPhone 15 Pro Max',
      browser: 'Mobile Safari 17.2',
      ip: '172.56.21.90',
      location: 'London, United Kingdom',
      lastActive: '2 hours ago',
      isCurrent: false,
    },
    {
      id: 'sess-3',
      device: 'iPad Air 5th Gen',
      browser: 'GS WORK App v2.4',
      ip: '118.238.12.5',
      location: 'Tokyo, Japan',
      lastActive: 'Yesterday',
      isCurrent: false,
    }
  ]);

  const revokeSession = (sessionId: string) => {
    setActiveSessions(prev => prev.filter(s => s.id !== sessionId));
    addNotification('Session Terminated', 'Selected device has been logged out.', 'system');
  };

  const [loginActivity, setLoginActivity] = useState<LoginActivityItem[]>([
    {
      id: 'log-1',
      timestamp: 'Today, 10:42 AM',
      device: 'MacBook Pro / Chrome',
      ip: '192.168.1.102',
      location: 'New York, US',
      status: 'successful',
    },
    {
      id: 'log-2',
      timestamp: 'Yesterday, 04:15 PM',
      device: 'iPhone 15 Pro Safari',
      ip: '172.56.21.90',
      location: 'London, UK',
      status: 'successful',
    },
    {
      id: 'log-3',
      timestamp: 'Aug 10, 2026 09:30 AM',
      device: 'Linux Firefox / VPN',
      ip: '185.220.101.5',
      location: 'Zurich, Switzerland',
      status: 'suspicious',
    }
  ]);

  const toggleTwoFactor = () => {
    const nextState = !currentUser.isTwoFactorEnabled;
    updateUserProfile({ isTwoFactorEnabled: nextState });
    addNotification(
      nextState ? '2FA Enabled' : '2FA Disabled',
      nextState ? 'Two-Factor Authentication is now active for your GS WORK account.' : 'Two-Factor Authentication was turned off.',
      'system'
    );
  };

  const [currentCurrency, setCurrentCurrency] = useState<CurrencyCode>('USD');

  const formatCurrency = (amountInUSD: number): string => {
    const config = CURRENCIES[currentCurrency] || CURRENCIES.USD;
    const converted = amountInUSD * config.rate;
    
    if (currentCurrency === 'JPY') {
      return `${config.symbol}${Math.round(converted).toLocaleString()}`;
    }
    return `${config.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  };

  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(() => {
    const saved = localStorage.getItem('gswork_settings');
    return saved ? JSON.parse(saved) : INITIAL_PLATFORM_SETTINGS;
  });

  const updateCommissionRate = (rate: number) => {
    const validRate = Math.min(30, Math.max(25, rate));
    const updated = { ...platformSettings, commissionRate: validRate };
    setPlatformSettings(updated);
    localStorage.setItem('gswork_settings', JSON.stringify(updated));
  };

  const [categories] = useState<Category[]>(CATEGORIES);

  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('gswork_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const addService = (newService: Service) => {
    const updated = [newService, ...services];
    setServices(updated);
    localStorage.setItem('gswork_services', JSON.stringify(updated));
  };

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('gswork_favorites');
    return saved ? JSON.parse(saved) : ['srv-1', 'srv-2'];
  });

  const toggleFavorite = (serviceId: string) => {
    let updated: string[];
    if (favorites.includes(serviceId)) {
      updated = favorites.filter(id => id !== serviceId);
    } else {
      updated = [...favorites, serviceId];
    }
    setFavorites(updated);
    localStorage.setItem('gswork_favorites', JSON.stringify(updated));
  };

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('gswork_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const createOrder = (service: Service, packageName: string, paymentMethod: string): Order => {
    const basePrice = service.packages && packageName in service.packages 
      ? (service.packages as any)[packageName.toLowerCase()].price 
      : service.price;

    const commissionPercent = platformSettings.commissionRate;
    const platformFee = Math.round(basePrice * (commissionPercent / 100));
    const totalAmount = basePrice + platformFee;

    const newOrder: Order = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      serviceId: service.id,
      serviceTitle: service.title,
      serviceThumbnail: service.thumbnail,
      category: service.category,
      packageName,
      clientId: currentUser.id,
      clientName: currentUser.name,
      clientAvatar: currentUser.avatar,
      sellerId: service.sellerId,
      sellerName: service.sellerName,
      sellerAvatar: service.sellerAvatar,
      amount: basePrice,
      platformFee,
      totalAmount,
      currency: currentCurrency,
      status: 'in_progress',
      orderedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      deliveryDueDate: new Date(Date.now() + (service.deliveryDays || 5) * 86400000).toISOString().replace('T', ' ').substring(0, 16),
      revisionCount: 0,
      paymentMethod,
      transactionHash: `tx_${Math.random().toString(36).substring(2, 10)}`,
    };

    const updated = [newOrder, ...orders];
    setOrders(updated);
    localStorage.setItem('gswork_orders', JSON.stringify(updated));

    addNotification('Order Placed Successfully', `Your order ${newOrder.id} for "${service.title.substring(0, 30)}..." is active!`, 'order');

    return newOrder;
  };

  const deliverOrder = (orderId: string, notes: string, files: { name: string; size: string; url: string }[]) => {
    const updated = orders.map(ord => {
      if (ord.id === orderId) {
        return {
          ...ord,
          status: 'delivered' as const,
          deliveryNotes: notes,
          deliveryFiles: files,
          deliveredAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        };
      }
      return ord;
    });
    setOrders(updated);
    localStorage.setItem('gswork_orders', JSON.stringify(updated));
  };

  const approveOrder = (orderId: string, rating: number, comment: string) => {
    const updated = orders.map(ord => {
      if (ord.id === orderId) {
        return {
          ...ord,
          status: 'completed' as const,
          rating,
          reviewComment: comment,
        };
      }
      return ord;
    });
    setOrders(updated);
    localStorage.setItem('gswork_orders', JSON.stringify(updated));

    const targetOrder = orders.find(o => o.id === orderId);
    if (targetOrder) {
      const sellerEarned = targetOrder.amount;
      setAllUsers(prev => prev.map(u => {
        if (u.id === targetOrder.sellerId) {
          return {
            ...u,
            totalEarnings: (u.totalEarnings || 0) + sellerEarned,
          };
        }
        return u;
      }));
    }
  };

  const requestRevision = (orderId: string, notes: string) => {
    const updated = orders.map(ord => {
      if (ord.id === orderId) {
        return {
          ...ord,
          status: 'in_revision' as const,
          revisionCount: ord.revisionCount + 1,
        };
      }
      return ord;
    });
    setOrders(updated);
    localStorage.setItem('gswork_orders', JSON.stringify(updated));
  };

  const openDispute = (orderId: string, reason: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    const newDispute: Dispute = {
      id: `DISP-${Math.floor(1000 + Math.random() * 9000)}`,
      orderId,
      serviceTitle: targetOrder.serviceTitle,
      clientName: targetOrder.clientName,
      sellerName: targetOrder.sellerName,
      reason,
      status: 'open',
      amount: targetOrder.totalAmount,
      createdAt: new Date().toISOString().substring(0, 10),
    };

    setDisputes(prev => [newDispute, ...prev]);
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: 'disputed' } : o));
  };

  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([
    {
      id: 'PAY-1002',
      sellerId: 'user-seller-2',
      sellerName: 'Elena Rostova',
      amount: 4500,
      status: 'pending',
      method: 'Bank Wire',
      requestedAt: '2026-08-11 10:00',
    },
  ]);

  const requestPayout = (amount: number, method: 'Bank Wire' | 'Crypto USDT' | 'PayPal' | 'Stripe Direct') => {
    const newReq: PayoutRequest = {
      id: `PAY-${Math.floor(1000 + Math.random() * 9000)}`,
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      amount,
      status: 'pending',
      method,
      requestedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };
    setPayoutRequests([newReq, ...payoutRequests]);
    addNotification('Payout Requested', `Withdrawal request for $${amount} via ${method} initiated.`, 'payment');
  };

  const approvePayout = (payoutId: string) => {
    setPayoutRequests(payoutRequests.map(p => p.id === payoutId ? { ...p, status: 'approved', processedAt: 'Just now' } : p));
  };

  const [kycSubmissions, setKycSubmissions] = useState<KYCSubmission[]>([
    {
      id: 'KYC-501',
      userId: 'user-seller-1',
      userName: 'Kaito Tanaka',
      userEmail: 'kaito@neuralcraft.ai',
      docType: 'Passport',
      docNumber: 'JP-982314-X',
      status: 'verified',
      submittedAt: '2026-01-15',
    },
  ]);

  const submitKYC = (docType: 'Passport' | 'National ID' | 'Drivers License', docNumber: string) => {
    const newKyc: KYCSubmission = {
      id: `KYC-${Math.floor(100 + Math.random() * 900)}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      docType,
      docNumber,
      status: 'pending',
      submittedAt: new Date().toISOString().substring(0, 10),
    };
    setKycSubmissions([newKyc, ...kycSubmissions]);
    setAllUsers(allUsers.map(u => u.id === currentUser.id ? { ...u, kycStatus: 'pending' } : u));
  };

  const approveKYC = (kycId: string) => {
    setKycSubmissions(kycSubmissions.map(k => {
      if (k.id === kycId) {
        setAllUsers(prev => prev.map(u => u.id === k.userId ? { ...u, kycStatus: 'verified' } : u));
        return { ...k, status: 'verified' };
      }
      return k;
    }));
  };

  const [disputes, setDisputes] = useState<Dispute[]>([]);

  const resolveDispute = (disputeId: string, winner: 'client' | 'seller') => {
    setDisputes(disputes.map(d => d.id === disputeId ? { ...d, status: winner === 'client' ? 'resolved_client' : 'resolved_seller' } : d));
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      senderId: 'user-seller-2',
      senderName: 'Elena Rostova',
      senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      receiverId: 'user-client-1',
      text: 'Greetings Sterling! I have initiated the dark mode glass components for Vance Capital.',
      timestamp: '10:45 AM',
      orderId: 'ORD-98214',
    },
    {
      id: 'msg-2',
      senderId: 'user-client-1',
      senderName: 'Sterling Vance',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      receiverId: 'user-seller-2',
      text: 'Excellent work Elena. Please ensure the gold accents match our corporate HEX code #F59E0B.',
      timestamp: '10:48 AM',
      orderId: 'ORD-98214',
    },
  ]);

  const sendMessage = (receiverId: string, text: string, orderId?: string) => {
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      receiverId,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      orderId,
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      title: 'Work Delivered',
      message: 'Order ORD-98215 has been delivered by Kaito Tanaka.',
      time: '2 hours ago',
      read: false,
      type: 'order',
    },
    {
      id: 'notif-2',
      title: 'Security Verification',
      message: 'Two-Factor Authentication is active for your account.',
      time: '1 day ago',
      read: true,
      type: 'system',
    },
  ]);

  const markNotificationsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState<boolean>(false);

  // OTP Simulation State
  const [isOtpModalOpen, setIsOtpModalOpen] = useState<boolean>(false);
  const [otpCallback, setOtpCallback] = useState<(() => void) | null>(null);

  const openOtpModal = (onSuccess: () => void) => {
    setOtpCallback(() => onSuccess);
    setIsOtpModalOpen(true);
  };

  const closeOtpModal = () => {
    setIsOtpModalOpen(false);
    setOtpCallback(null);
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedCategoryId,
        setSelectedCategoryId,
        selectedService,
        setSelectedService,
        searchQuery,
        setSearchQuery,
        isAuthenticated,
        currentUser,
        setCurrentRole,
        allUsers,
        login,
        loginWithGoogle,
        loginWithGmail,
        register,
        logout,
        logoutFromAllDevices,
        updateUserProfile,
        isAuthModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        isLogoutModalOpen,
        openLogoutModal,
        closeLogoutModal,
        activeSessions,
        revokeSession,
        loginActivity,
        toggleTwoFactor,
        userLanguage,
        setUserLanguage,
        currentCurrency,
        setCurrentCurrency,
        formatCurrency,
        platformSettings,
        updateCommissionRate,
        categories,
        services,
        addService,
        favorites,
        toggleFavorite,
        orders,
        createOrder,
        deliverOrder,
        approveOrder,
        requestRevision,
        openDispute,
        payoutRequests,
        requestPayout,
        approvePayout,
        kycSubmissions,
        submitKYC,
        approveKYC,
        disputes,
        resolveDispute,
        messages,
        sendMessage,
        notifications,
        markNotificationsRead,
        isAiDrawerOpen,
        setIsAiDrawerOpen,
        isOtpModalOpen,
        openOtpModal,
        closeOtpModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
