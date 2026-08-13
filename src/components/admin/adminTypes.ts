export type AdminRole = 
  | 'Super Admin' 
  | 'Finance Admin' 
  | 'Support Admin' 
  | 'Moderator' 
  | 'Marketing Admin' 
  | 'Seller Manager';

export interface AdminRolePermission {
  role: AdminRole;
  description: string;
  canManageUsers: boolean;
  canManageFinancials: boolean;
  canManageCommission: boolean;
  canManageDisputes: boolean;
  canManageSecurity: boolean;
  canManageMarketing: boolean;
  canApproveServices: boolean;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: 'Billing' | 'Technical' | 'Account' | 'Dispute' | 'General';
  userEmail: string;
  userName: string;
  userRole: 'client' | 'seller';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'assigned' | 'in_progress' | 'resolved' | 'closed';
  assignedTo?: string;
  createdAt: string;
  lastUpdated: string;
  messagesCount: number;
}

export interface SecurityAlert {
  id: string;
  type: 'suspicious_login' | 'failed_2fa' | 'rapid_orders' | 'ip_mismatch' | 'large_withdrawal';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  details: string;
  targetUser: string;
  ipAddress: string;
  device: string;
  location: string;
  timestamp: string;
  status: 'active' | 'investigating' | 'resolved' | 'dismissed';
}

export interface MarketingCampaign {
  id: string;
  title: string;
  type: 'banner' | 'coupon' | 'push' | 'email';
  code?: string;
  discountPercent?: number;
  status: 'active' | 'scheduled' | 'ended';
  impressions: number;
  conversions: number;
  startDate: string;
  endDate: string;
}

export interface AuditLogItem {
  id: string;
  actorName: string;
  actorRole: AdminRole;
  action: string;
  target: string;
  ipAddress: string;
  timestamp: string;
}
