import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  Bot, 
  ChevronRight,
  Lightbulb,
  Mail,
  MessageCircle,
  PhoneCall,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AiAssistantDrawer: React.FC = () => {
  const { isAiDrawerOpen, setIsAiDrawerOpen } = useApp();

  const [inputMessage, setInputMessage] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'model'; text: string }>>([
    {
      role: 'model',
      text: `Hello! I am **GS AI Assistant**, your luxury marketplace concierge.\n\nHow can I assist your project today?\n- **Recommend top 1% global sellers** for your brief\n- **Generate a custom job scope** or contract specification\n- **Estimate project budget and delivery timeline**\n\n📩 **Direct Gmail**: shagolu022@gmail.com\n💬 **WhatsApp Support**: +91 9582023873 (9582023873)`,
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  if (!isAiDrawerOpen) return null;

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim()) return;

    const newMsgs = [...messages, { role: 'user' as const, text: query }];
    setMessages(newMsgs);
    setInputMessage('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setMessages([...newMsgs, { role: 'model', text: data.reply || 'Our top sellers in UI/UX and AI Services are ready to build your vision.' }]);
    } catch (err) {
      setMessages([...newMsgs, { role: 'model', text: 'Apologies, our neural network encountered a brief delay. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    'Recommend top UI/UX designers for a dark mode SaaS',
    'Generate a project brief for an AI Agent in Python',
    'What are the fees and escrow protection guarantees?',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0D0D18] border-l border-amber-500/30 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-5 bg-gradient-to-r from-[#141424] to-[#0E0E18] border-b border-amber-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-zinc-950 font-black shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
                  GS AI Assistant
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h2>
                <p className="text-[10px] text-amber-400 font-mono">Gemini 3.6 Neural Concierge</p>
              </div>
            </div>

            <button
              onClick={() => setIsAiDrawerOpen(false)}
              className="p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-900 border border-zinc-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Direct Support & Contact Banner */}
          <div className="p-3 bg-gradient-to-r from-[#121222] via-[#1A1A30] to-[#121222] border-b border-amber-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider flex items-center gap-1">
                <PhoneCall className="w-3 h-3 text-amber-400" /> Direct Contact & Support
              </span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                Online 24/7
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {/* WhatsApp Contact Box */}
              <a
                href="https://wa.me/919582023873?text=Hello%20GS%20WORK%20Support"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col p-2.5 rounded-xl bg-[#18182D] hover:bg-emerald-500/10 border border-emerald-500/30 hover:border-emerald-400/60 transition-all text-left relative overflow-hidden"
              >
                <div className="flex items-center justify-between text-emerald-400">
                  <span className="text-[10px] font-extrabold uppercase flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 fill-emerald-400/20" /> WhatsApp
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-70 group-hover:opacity-100" />
                </div>
                <span className="text-xs font-bold text-white mt-1 group-hover:text-emerald-300 tracking-tight">
                  9582023873
                </span>
                <span className="text-[9px] text-zinc-400">Instant Chat & Call</span>
              </a>

              {/* Gmail Contact Box */}
              <a
                href="mailto:shagolu022@gmail.com?subject=GS%20WORK%20Marketplace%20Support"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col p-2.5 rounded-xl bg-[#18182D] hover:bg-amber-500/10 border border-amber-500/30 hover:border-amber-400/60 transition-all text-left relative overflow-hidden"
              >
                <div className="flex items-center justify-between text-amber-400">
                  <span className="text-[10px] font-extrabold uppercase flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" /> Gmail
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-70 group-hover:opacity-100" />
                </div>
                <span className="text-[11px] font-bold text-white mt-1 group-hover:text-amber-300 truncate">
                  shagolu022@gmail.com
                </span>
                <span className="text-[9px] text-zinc-400">Direct Email Support</span>
              </a>
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="p-3 bg-[#121220] border-b border-zinc-800 space-y-1.5">
            <span className="text-[10px] font-bold uppercase text-amber-400/80 tracking-wider flex items-center gap-1">
              <Lightbulb className="w-3 h-3 text-amber-400" /> Suggested Concierge Prompts:
            </span>
            <div className="space-y-1">
              {quickPrompts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(p)}
                  className="w-full text-left p-2 rounded-lg bg-[#18182D] hover:bg-amber-500/10 border border-zinc-800 hover:border-amber-500/30 text-[11px] text-zinc-300 hover:text-amber-300 transition-all flex items-center justify-between"
                >
                  <span className="line-clamp-1">{p}</span>
                  <ChevronRight className="w-3 h-3 text-amber-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Chat Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'model' && (
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`p-3.5 rounded-2xl max-w-[85%] text-xs leading-relaxed whitespace-pre-line ${
                  m.role === 'user' 
                    ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40' 
                    : 'bg-[#141424] text-zinc-200 border border-zinc-800'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-amber-400 animate-pulse">
                <Bot className="w-4 h-4" />
                <span>AI Marketplace Engine thinking...</span>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <div className="p-4 bg-[#0E0E18] border-t border-zinc-800">
            <div className="relative">
              <input
                type="text"
                placeholder="Ask AI Concierge for recommendations, brief help..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="w-full bg-[#141424] text-white text-xs rounded-xl pl-4 pr-12 py-3 border border-amber-500/30 focus:border-amber-400 focus:outline-none"
              />
              <button
                onClick={() => handleSend()}
                disabled={!inputMessage.trim()}
                className="absolute right-2 top-2 bottom-2 px-3 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-lg flex items-center justify-center disabled:opacity-40"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
