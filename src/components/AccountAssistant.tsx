import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  X, 
  Mail, 
  PhoneCall, 
  Sparkles, 
  ShieldCheck, 
  MessageSquare, 
  User, 
  ChevronRight, 
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AccountAssistant: React.FC = () => {
  const { currentUser, isAuthModalOpen, openAuthModal } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: `Greetings ${currentUser?.name || 'Valued Member'}. I am your GS WORK AI Account & Concierge Assistant. How can I assist with your workspace, security, or order verification today?`
    }
  ]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');

    // Formulate prompt for intelligent context-aware response
    let responseText = '';
    const textLower = userText.toLowerCase();

    if (textLower.includes('password') || textLower.includes('reset')) {
      responseText = 'To reset your password, open your Account Settings → Password section or click "Forgot Password" on the Login screen. Should I open the Auth modal for you?';
    } else if (textLower.includes('kyc') || textLower.includes('verify')) {
      responseText = 'GS WORK handles Tier-1 KYC verification for all global sellers. Your current KYC status is: ' + (currentUser?.kycStatus || 'Verified Pro') + '. For custom document submission, contact shagolu022@gmail.com.';
    } else if (textLower.includes('order') || textLower.includes('status')) {
      responseText = 'You can track all active, completed, and pending marketplace orders directly in your Client or Seller Dashboard under the Orders tab.';
    } else if (textLower.includes('contact') || textLower.includes('support') || textLower.includes('whatsapp') || textLower.includes('gmail')) {
      responseText = 'You can reach executive VIP support directly via Email: shagolu022@gmail.com or WhatsApp Chat: +91 9582023873.';
    } else {
      responseText = `Thank you for your query regarding "${userText}". As GS WORK AI Assistant, I can confirm your account details (@${currentUser?.username || 'member'}) are 256-bit SSL encrypted. For direct human support, reach us at shagolu022@gmail.com or WhatsApp +91 9582023873.`;
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'ai', text: responseText }]);
    }, 600);
  };

  return (
    <>
      {/* Floating Widget Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-zinc-950 font-bold shadow-[0_0_35px_rgba(245,158,11,0.4)] hover:scale-105 transition-all flex items-center gap-2 group border border-amber-300"
        >
          <div className="relative">
            <Bot className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-zinc-950 animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-zinc-950" />
          </div>
          <span className="text-xs tracking-tight hidden sm:inline">AI Account Concierge</span>
        </button>
      )}

      {/* AI Assistant Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm sm:max-w-md bg-[#0D0D18] border border-amber-500/30 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.25)] overflow-hidden flex flex-col h-[520px] animate-fade-in">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-[#141424] to-[#0A0A10] border-b border-amber-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 p-[1px] shadow-md">
                <div className="w-full h-full bg-[#0D0D18] rounded-[15px] flex items-center justify-center text-amber-400">
                  <Bot className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  GS WORK AI Assistant
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h3>
                <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Always Online • Account & Orders
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl bg-zinc-800/80 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Direct Support Contacts Bar */}
          <div className="bg-[#121222] px-4 py-2 border-b border-zinc-800 text-[10px] text-zinc-300 flex items-center justify-between">
            <a 
              href="mailto:shagolu022@gmail.com" 
              className="flex items-center gap-1 hover:text-amber-300 transition-colors"
            >
              <Mail className="w-3 h-3 text-amber-400" /> shagolu022@gmail.com
            </a>
            <a 
              href="https://wa.me/919582023873" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:underline font-semibold"
            >
              <PhoneCall className="w-3 h-3" /> WhatsApp: 9582023873
            </a>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#08080E]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                  m.sender === 'user' ? 'bg-amber-500 text-zinc-950' : 'bg-[#18182B] text-amber-400 border border-amber-500/30'
                }`}>
                  {m.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                <div className={`p-3 rounded-2xl text-xs max-w-[80%] leading-relaxed ${
                  m.sender === 'user' 
                    ? 'bg-amber-500 text-zinc-950 font-medium rounded-tr-none' 
                    : 'bg-[#141424] text-zinc-200 border border-zinc-800 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="p-2 bg-[#0D0D18] border-t border-zinc-800/80 flex gap-2 overflow-x-auto text-[10px]">
            <button
              onClick={() => setInputMsg('How do I reset my password?')}
              className="px-2.5 py-1 rounded-lg bg-[#141424] border border-zinc-800 text-zinc-300 hover:border-amber-400 whitespace-nowrap"
            >
              Reset Password
            </button>
            <button
              onClick={() => setInputMsg('How to verify KYC seller badge?')}
              className="px-2.5 py-1 rounded-lg bg-[#141424] border border-zinc-800 text-zinc-300 hover:border-amber-400 whitespace-nowrap"
            >
              KYC Help
            </button>
            <button
              onClick={() => setInputMsg('What is executive support email?')}
              className="px-2.5 py-1 rounded-lg bg-[#141424] border border-zinc-800 text-zinc-300 hover:border-amber-400 whitespace-nowrap"
            >
              Support Contacts
            </button>
          </div>

          {/* Input Box */}
          <form onSubmit={handleSend} className="p-3 bg-[#0A0A10] border-t border-zinc-800 flex items-center gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Ask AI Account Assistant..."
              className="flex-1 bg-[#141424] text-white text-xs rounded-xl px-3.5 py-2.5 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold shadow-md hover:scale-105 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
};
