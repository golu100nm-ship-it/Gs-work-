import React, { useState } from 'react';
import { ShieldCheck, Lock, ArrowRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OtpModal: React.FC = () => {
  const { isOtpModalOpen, closeOtpModal } = useApp();
  const [code, setCode] = useState<string>('882910');

  if (!isOtpModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="w-full max-w-sm bg-[#0E0E18] border border-amber-500/40 rounded-3xl p-6 space-y-5 text-center shadow-2xl relative">
        <button
          onClick={closeOtpModal}
          className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:text-white rounded-full bg-zinc-900"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-6 h-6" />
        </div>

        <div>
          <h2 className="text-base font-bold text-white">2FA Security Authorization</h2>
          <p className="text-xs text-zinc-400 mt-1">Enter 6-digit OTP code sent to your registered device</p>
        </div>

        <div className="space-y-2">
          <input
            type="text"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full bg-[#141424] text-center text-amber-300 font-mono font-bold text-2xl tracking-[0.4em] rounded-xl py-3 border border-amber-500/30 focus:border-amber-400 focus:outline-none"
          />
          <p className="text-[10px] text-emerald-400 font-mono">Demo Verification Code Injected: 882910</p>
        </div>

        <button
          onClick={closeOtpModal}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shadow-lg"
        >
          Confirm Authorization
        </button>
      </div>
    </div>
  );
};
