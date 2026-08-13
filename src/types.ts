export type UserRole = 'client' | 'seller' | 'admin';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AED' | 'INR';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // multiplier relative to USD
}

export interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface LoginActivityItem {
  id: string;
  timestamp: string;
  device: string;
  ip: string;
  location: string;
  status: 'successful' | 'suspicious' | 'failed';
}

export interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  category: string;
  link?: string;
}

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  phone?: string;
  avatar: string;
  role: UserRole;
  accountType?: 'client' | 'seller' | 'both';
  bio?: string;
  sellerTitle?: string;
  sellerRating?: number;
  sellerReviewsCount?: number;
  sellerLevel?: 'Pro Verified' | 'Top Rated' | 'Rising Talent' | 'Master Seller';
  responseRate?: number; // e.g. 99%
  responseTime?: string; // e.g. "1 hour"
  totalEarnings?: number; // in USD
  totalSpent?: number; // in USD
  kycStatus: 'none' | 'pending' | 'verified';
  country: string;
  preferredLanguage?: string;
  languages?: string[];
  skills?: string[];
  portfolio?: PortfolioItem[];
  completedOrdersCount?: number;
  isEmailVerified?: boolean;
  authProvider?: 'email' | 'google_gmail';
  isTwoFactorEnabled?: boolean;
  memberSince: string;
  notificationPreferences?: {
    orderNotifs: boolean;
    messageNotifs: boolean;
    paymentNotifs: boolean;
    promoNotifs: boolean;
    emailNotifs: boolean;
    pushNotifs: boolean;
  };
  privacyPreferences?: {
    profileVisibility: 'public' | 'clients_only' | 'private';
    onlineStatus: boolean;
    messagePermissions: 'everyone' | 'buyers_only';
  };
}

export interface ServicePackage {
  name: string;
  title: string;
  description: string;
  price: number; // USD
  deliveryDays: number;
  revisions: number;
  features: string[];
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  category: string;
  price: number; // Starting price in USD
  rating: number;
  reviewsCount: number;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  sellerLevel: 'Pro Verified' | 'Top Rated' | 'Rising Talent' | 'Master Seller';
  sellerCountry: string;
  thumbnail: string;
  gallery: string[];
  description: string;
  deliveryDays: number;
  revisions: number;
  includedFeatures: string[];
  isFeatured?: boolean;
  isAiPowered?: boolean;
  tags: string[];
  salesCount: number;
  packages?: {
    basic: ServicePackage;
    standard: ServicePackage;
    premium: ServicePackage;
  };
}

export type OrderStatus = 
  | 'pending'
  | 'in_progress'
  | 'delivered'
  | 'in_revision'
  | 'completed'
  | 'cancelled'
  | 'disputed';

export interface Order {
  id: string;
  serviceId: string;
  serviceTitle: string;
  serviceThumbnail: string;
  category: string;
  packageName: string;
  clientId: string;
  clientName: string;
  clientAvatar: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  amount: number; // base price in USD
  platformFee: number; // calculate via commission rate in USD
  totalAmount: number; // total paid by client in USD
  currency: CurrencyCode;
  status: OrderStatus;
  orderedAt: string;
  deliveryDueDate: string;
  deliveredAt?: string;
  deliveryNotes?: string;
  deliveryFiles?: { name: string; size: string; url: string }[];
  revisionCount: number;
  rating?: number;
  reviewComment?: string;
  paymentMethod: string;
  transactionHash?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  description: string;
  serviceCount: number;
  featuredImageUrl: string;
}

export interface Message {
  id: string;
  orderId?: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  receiverId: string;
  text: string;
  timestamp: string;
  attachments?: { name: string; size: string; type: string }[];
}

export interface PayoutRequest {
  id: string;
  sellerId: string;
  sellerName: string;
  amount: number; // USD
  status: 'pending' | 'approved' | 'rejected';
  method: 'Bank Wire' | 'Crypto USDT' | 'PayPal' | 'Stripe Direct';
  requestedAt: string;
  processedAt?: string;
}

export interface KYCSubmission {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  docType: 'Passport' | 'National ID' | 'Drivers License';
  docNumber: string;
  status: 'pending' | 'verified' | 'rejected';
  submittedAt: string;
}

export interface Dispute {
  id: string;
  orderId: string;
  serviceTitle: string;
  clientName: string;
  sellerName: string;
  reason: string;
  status: 'open' | 'resolved_client' | 'resolved_seller';
  amount: number;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'payment' | 'system' | 'message';
}

export interface PlatformSettings {
  commissionRate: number; // percentage, e.g., 28 (between 25 and 30)
  autoApproveDays: number;
  minWithdrawal: number;
  maintenanceMode: boolean;
  supportedCurrencies: CurrencyCode[];
}
