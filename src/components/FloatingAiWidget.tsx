import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  MessageCircle, 
  Mail, 
  X, 
  ChevronUp, 
  Send,
  MessageSquare,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FloatingAiWidget: React.FC = () => {
  const { setIsAiDrawerOpen } = useApp();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [miniPrompt, setMiniPrompt] = useState<string>('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAiDrawerOpen(true);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Expanded Quick Chat Box / Popover */}
      {isOpen && (
        <div className="w-80 sm:w-96 bg-[#0D0D18]/95 border border-amber-500/30 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] p-4 backdrop-blur-2xl animate-fade-in space-y-3">
          
          {/* Box Header */}
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-zinc-950 font-black shadow-[0_0_12px_rgba(245,158,11,0.3)]">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white flex items-center gap-1">
                  GS AI Chat & Support
                  <Sparkles className="w-3 h-3 text-amber-400" />
                </h3>
                <span className="text-[10px] text-amber-400 font-mono">Gemini Neural Concierge</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Contact Support Direct Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <a
              href="https://wa.me/919582023873?text=Hello%20GS%20WORK%20Support"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#161628] hover:bg-emerald-500/15 border border-emerald-500/30 hover:border-emerald-400 transition-all text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] font-extrabold text-emerald-400 uppercase">WhatsApp Chat</p>
                <p className="text-xs font-bold text-white truncate">9582023873</p>
              </div>
            </a>

            <a
              href="mailto:shagolu022@gmail.com?subject=GS%20WORK%20Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#161628] hover:bg-amber-500/15 border border-amber-500/30 hover:border-amber-400 transition-all text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] font-extrabold text-amber-400 uppercase">Gmail Support</p>
                <p className="text-[10px] font-bold text-white truncate">shagolu022@gmail.com</p>
              </div>
            </a>
          </div>

          {/* AI Quick Prompt Launcher */}
          <div className="p-3 rounded-2xl bg-[#121220] border border-zinc-800/80 space-y-2">
            <p className="text-[11px] text-zinc-300 leading-relaxed">
              Ask AI Assistant to find top freelancers, estimate costs, or generate project briefs:
            </p>

            <button
              onClick={() => { setIsAiDrawerOpen(true); setIsOpen(false); }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-zinc-950 font-extrabold text-xs shadow-[0_0_15px_rgba(245,158,11,0.25)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Bot className="w-4 h-4" /> Open Full AI Chat Box
            </button>
          </div>

        </div>
      )}

      {/* Trigger Floating Action Button */}
      <div className="flex items-center gap-2">
        
        {/* Floating WhatsApp Quick Launcher Button */}
        <a
          href="https://wa.me/919582023873?text=Hello%20GS%20WORK%20Support"
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all hover:scale-110 border border-emerald-400/40"
          title="WhatsApp Support: 9582023873"
        >
          <MessageCircle className="w-5 h-5 fill-white/20" />
        </a>

        {/* Floating Main AI Chat Box Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-zinc-950 font-black text-xs shadow-[0_0_25px_rgba(245,158,11,0.45)] hover:shadow-[0_0_35px_rgba(245,158,11,0.65)] hover:scale-105 transition-all duration-300 border border-amber-300/50"
        >
          <div className="relative">
            <Bot className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-zinc-950 animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-zinc-950" />
          </div>

          <span className="tracking-wide">AI Chat Box</span>
          <Sparkles className="w-4 h-4 text-zinc-900 group-hover:rotate-12 transition-transform" />
        </button>
      </div>

    </div>
  );
};
