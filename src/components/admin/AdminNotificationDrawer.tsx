import React from 'react';
import { 
  X, 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  Package, 
  ShieldAlert, 
  UserPlus, 
  Check 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AdminNotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminNotificationDrawer: React.FC<AdminNotificationDrawerProps> = ({ isOpen, onClose }) => {
  const { notifications, markNotificationsRead } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0A0A12] border-l border-amber-500/30 p-6 space-y-6 shadow-2xl flex flex-col justify-between">
          
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-400" />
                <h2 className="text-base font-black text-white">Real-Time Admin Alerts</h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={markNotificationsRead}
                  className="p-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-amber-300 text-xs flex items-center gap-1"
                  title="Mark All Read"
                >
                  <Check className="w-3.5 h-3.5" /> Read All
                </button>
                <button onClick={onClose} className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
              {notifications.map(n => (
                <div key={n.id} className="p-3.5 rounded-2xl bg-[#121222] border border-amber-500/20 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{n.title}</span>
                    <span className="text-[10px] text-amber-400 font-mono">{n.time}</span>
                  </div>
                  <p className="text-xs text-zinc-300">{n.message}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-amber-500 text-zinc-950 font-black text-xs hover:bg-amber-400 transition-all text-center"
          >
            Close Alerts Drawer
          </button>

        </div>
      </div>
    </div>
  );
};
