import React from 'react';
import { 
  ShieldAlert, 
  Lock, 
  Activity, 
  Globe2, 
  Smartphone, 
  CheckCircle2, 
  AlertTriangle, 
  UserX,
  Clock
} from 'lucide-react';
import { MOCK_SECURITY_ALERTS, MOCK_AUDIT_LOGS } from './adminMockData';

export const AdminSecurityTab: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-amber-400" /> Platform Threat Operations & Security Center
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time fraud monitoring, 2FA enforcement, IP mismatch alerts, and executive system audit logs.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-extrabold text-xs flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Security Threat Level: LOW
        </span>
      </div>

      {/* Security Alerts List */}
      <div className="space-y-3">
        <h2 className="text-sm font-extrabold text-white uppercase tracking-wider">Active Security & Fraud Alerts</h2>

        <div className="space-y-3">
          {MOCK_SECURITY_ALERTS.map(alert => (
            <div key={alert.id} className="p-5 rounded-2xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                    alert.severity === 'high' ? 'bg-rose-500/20 text-rose-300' : 'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {alert.severity} Severity
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400">{alert.id}</span>
                  <span className="text-xs text-zinc-400">• {alert.timestamp}</span>
                </div>
                <h3 className="text-sm font-bold text-white">{alert.title}</h3>
                <p className="text-xs text-zinc-300">{alert.details}</p>
                <p className="text-[10px] text-zinc-400">Target: <strong className="text-white">{alert.targetUser}</strong> | IP: {alert.ipAddress} ({alert.location})</p>
              </div>

              <button
                onClick={() => window.alert(`Investigating alert ${alert.id}`)}
                className="px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold hover:bg-amber-500/20 transition-all shrink-0"
              >
                Investigate Threat
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Audit Logs */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 space-y-4">
        <h2 className="text-sm font-extrabold text-white uppercase tracking-wider">System Audit Trail</h2>
        <div className="space-y-2">
          {MOCK_AUDIT_LOGS.map(log => (
            <div key={log.id} className="p-3 rounded-xl bg-[#141426] border border-zinc-800/80 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-white">{log.action}</p>
                <p className="text-[10px] text-zinc-400">Actor: {log.actorName} ({log.actorRole}) | Target: {log.target}</p>
              </div>
              <span className="text-[10px] text-amber-400 font-mono">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
