import React, { useState } from 'react';
import { AdminRole } from './admin/adminTypes';
import { AdminHeader } from './admin/AdminHeader';
import { AdminSidebar, AdminTabId } from './admin/AdminSidebar';
import { AdminOverviewTab } from './admin/AdminOverviewTab';
import { AdminAnalyticsTab } from './admin/AdminAnalyticsTab';
import { AdminUserManagementTab } from './admin/AdminUserManagementTab';
import { AdminSellerManagementTab } from './admin/AdminSellerManagementTab';
import { AdminServiceManagementTab } from './admin/AdminServiceManagementTab';
import { AdminOrderManagementTab } from './admin/AdminOrderManagementTab';
import { AdminPaymentManagementTab } from './admin/AdminPaymentManagementTab';
import { AdminCommissionTab } from './admin/AdminCommissionTab';
import { AdminWithdrawalTab } from './admin/AdminWithdrawalTab';
import { AdminDisputeTab } from './admin/AdminDisputeTab';
import { AdminSecurityTab } from './admin/AdminSecurityTab';
import { AdminAiAssistantTab } from './admin/AdminAiAssistantTab';
import { AdminSupportTab } from './admin/AdminSupportTab';
import { AdminMarketingTab } from './admin/AdminMarketingTab';
import { AdminGlobalMarketplaceTab } from './admin/AdminGlobalMarketplaceTab';
import { AdminSettingsTab } from './admin/AdminSettingsTab';
import { AdminRolesTab } from './admin/AdminRolesTab';
import { AdminNotificationDrawer } from './admin/AdminNotificationDrawer';
import { useApp } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { 
    notifications, 
    payoutRequests, 
    kycSubmissions, 
    disputes 
  } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTabId>('overview');
  const [currentAdminRole, setCurrentAdminRole] = useState<AdminRole>('Super Admin');
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState<boolean>(false);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;
  const pendingWithdrawalsCount = payoutRequests.filter(p => p.status === 'pending').length;
  const pendingKycCount = kycSubmissions.filter(k => k.status === 'pending').length;
  const openDisputesCount = disputes.filter(d => d.status === 'open').length;

  const handleRunAnomalyScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setActiveTab('ai-assistant');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#08080C] text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      
      {/* Top Brand Header */}
      <AdminHeader
        currentAdminRole={currentAdminRole}
        setCurrentAdminRole={setCurrentAdminRole}
        unreadNotificationsCount={unreadNotificationsCount}
        onToggleNotificationDrawer={() => setIsNotificationDrawerOpen(!isNotificationDrawerOpen)}
        onRunAnomalyScan={handleRunAnomalyScan}
        isScanning={isScanning}
      />

      {/* Main Container Layout */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto flex flex-col lg:flex-row">
        
        {/* Left Navigation Sidebar */}
        <AdminSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          pendingWithdrawalsCount={pendingWithdrawalsCount}
          pendingKycCount={pendingKycCount}
          openDisputesCount={openDisputesCount}
          openTicketsCount={3}
        />

        {/* Center Main View Canvas */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {activeTab === 'overview' && <AdminOverviewTab setActiveTab={setActiveTab} onRunAnomalyScan={handleRunAnomalyScan} />}
          {activeTab === 'analytics' && <AdminAnalyticsTab />}
          {activeTab === 'users' && <AdminUserManagementTab />}
          {activeTab === 'sellers' && <AdminSellerManagementTab />}
          {activeTab === 'services' && <AdminServiceManagementTab />}
          {activeTab === 'orders' && <AdminOrderManagementTab />}
          {activeTab === 'payments' && <AdminPaymentManagementTab />}
          {activeTab === 'commission' && <AdminCommissionTab />}
          {activeTab === 'withdrawals' && <AdminWithdrawalTab />}
          {activeTab === 'disputes' && <AdminDisputeTab />}
          {activeTab === 'security' && <AdminSecurityTab />}
          {activeTab === 'ai-assistant' && <AdminAiAssistantTab />}
          {activeTab === 'support' && <AdminSupportTab />}
          {activeTab === 'marketing' && <AdminMarketingTab />}
          {activeTab === 'global' && <AdminGlobalMarketplaceTab />}
          {activeTab === 'settings' && <AdminSettingsTab />}
          {activeTab === 'roles' && <AdminRolesTab currentAdminRole={currentAdminRole} setCurrentAdminRole={setCurrentAdminRole} />}
        </main>

      </div>

      {/* Slide-out Notification Drawer */}
      <AdminNotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
      />

    </div>
  );
};
