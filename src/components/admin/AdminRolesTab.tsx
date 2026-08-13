import React from 'react';
import { 
  UserCog, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Lock, 
  Users, 
  DollarSign, 
  Scale, 
  Megaphone 
} from 'lucide-react';
import { ADMIN_ROLE_PERMISSIONS } from './adminMockData';
import { AdminRole } from './adminTypes';

interface AdminRolesTabProps {
  currentAdminRole: AdminRole;
  setCurrentAdminRole: (role: AdminRole) => void;
}

export const AdminRolesTab: React.FC<AdminRolesTabProps> = ({ currentAdminRole, setCurrentAdminRole }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0E0E18] border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <UserCog className="w-6 h-6 text-amber-400" /> Role-Based Access Control (RBAC) Matrix
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Configure administrative permissions, grant financial oversight, dispute arbitration, or service moderation rights.
          </p>
        </div>

        <span className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 font-extrabold text-xs border border-amber-500/40">
          Active Role: {currentAdminRole}
        </span>
      </div>

      {/* Permissions Matrix Table */}
      <div className="rounded-3xl bg-[#0E0E18] border border-amber-500/20 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-[#121222] text-amber-300 font-extrabold uppercase text-[10px] tracking-wider border-b border-zinc-800">
              <tr>
                <th className="py-4 px-4">Admin Role</th>
                <th className="py-4 px-4">Scope & Role Description</th>
                <th className="py-4 px-3 text-center">Manage Users</th>
                <th className="py-4 px-3 text-center">Manage Financials</th>
                <th className="py-4 px-3 text-center">Commission (25%-30%)</th>
                <th className="py-4 px-3 text-center">Arbitrate Disputes</th>
                <th className="py-4 px-3 text-center">Security Controls</th>
                <th className="py-4 px-3 text-center">Switch Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium">
              {ADMIN_ROLE_PERMISSIONS.map((p, idx) => (
                <tr key={idx} className={`hover:bg-[#141426] transition-colors ${currentAdminRole === p.role ? 'bg-amber-500/10' : ''}`}>
                  <td className="py-4 px-4 font-black text-white flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-amber-400" /> {p.role}
                  </td>
                  <td className="py-4 px-4 text-zinc-300 text-[11px] leading-relaxed max-w-xs">{p.description}</td>

                  <td className="py-4 px-3 text-center">
                    {p.canManageUsers ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" /> : <XCircle className="w-4 h-4 text-zinc-600 mx-auto" />}
                  </td>
                  <td className="py-4 px-3 text-center">
                    {p.canManageFinancials ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" /> : <XCircle className="w-4 h-4 text-zinc-600 mx-auto" />}
                  </td>
                  <td className="py-4 px-3 text-center">
                    {p.canManageCommission ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" /> : <XCircle className="w-4 h-4 text-zinc-600 mx-auto" />}
                  </td>
                  <td className="py-4 px-3 text-center">
                    {p.canManageDisputes ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" /> : <XCircle className="w-4 h-4 text-zinc-600 mx-auto" />}
                  </td>
                  <td className="py-4 px-3 text-center">
                    {p.canManageSecurity ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" /> : <XCircle className="w-4 h-4 text-zinc-600 mx-auto" />}
                  </td>

                  <td className="py-4 px-3 text-center">
                    <button
                      onClick={() => setCurrentAdminRole(p.role)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                        currentAdminRole === p.role 
                          ? 'bg-amber-500 text-zinc-950 font-black' 
                          : 'bg-zinc-800 text-zinc-300 hover:bg-amber-500/20 hover:text-amber-300'
                      }`}
                    >
                      {currentAdminRole === p.role ? 'Current' : 'Select'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
