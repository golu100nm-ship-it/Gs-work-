import React, { useState } from 'react';
import { 
  Send, 
  Paperclip, 
  MessageSquare, 
  Briefcase, 
  ShieldCheck, 
  User as UserIcon,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MessagesView: React.FC = () => {
  const { messages, sendMessage, currentUser, allUsers, orders } = useApp();

  const [activePartnerId, setActivePartnerId] = useState<string>('user-seller-2');
  const [textInput, setTextInput] = useState<string>('');

  const activePartner = allUsers.find(u => u.id === activePartnerId) || allUsers[1];

  const threadMessages = messages.filter(
    m => (m.senderId === currentUser.id && m.receiverId === activePartnerId) ||
         (m.senderId === activePartnerId && m.receiverId === currentUser.id)
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (textInput.trim()) {
      sendMessage(activePartnerId, textInput);
      setTextInput('');
    }
  };

  return (
    <div className="py-8 bg-[#08080C] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="h-[700px] rounded-3xl bg-[#0E0E18] border border-amber-500/20 shadow-2xl flex overflow-hidden">
          
          {/* Left Partner Thread List */}
          <div className="w-80 border-r border-zinc-800/80 bg-[#0B0B14] flex flex-col">
            <div className="p-4 border-b border-zinc-800">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-amber-400" /> Marketplace Messages
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {allUsers.filter(u => u.id !== currentUser.id).map(usr => (
                <button
                  key={usr.id}
                  onClick={() => setActivePartnerId(usr.id)}
                  className={`w-full p-3 rounded-2xl flex items-center gap-3 text-left transition-all ${
                    activePartnerId === usr.id ? 'bg-amber-500/15 border border-amber-500/30' : 'hover:bg-zinc-900/60'
                  }`}
                >
                  <img src={usr.avatar} alt="" className="w-10 h-10 rounded-xl object-cover shrink-0 ring-1 ring-amber-500/30" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white line-clamp-1">{usr.name}</p>
                    <p className="text-[10px] text-amber-400 font-medium capitalize">{usr.role}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Active Chat Window */}
          <div className="flex-1 flex flex-col bg-[#0E0E18]">
            
            {/* Thread Header */}
            <div className="p-4 bg-[#121220] border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={activePartner.avatar} alt="" className="w-9 h-9 rounded-xl object-cover ring-2 ring-amber-500/40" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-white">{activePartner.name}</h3>
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <p className="text-[10px] text-zinc-400">{activePartner.country} • Active Now</p>
                </div>
              </div>
            </div>

            {/* Messages Stream */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {threadMessages.length === 0 ? (
                <div className="text-center py-20 text-zinc-500 text-xs">
                  No previous messages. Start a secure conversation with {activePartner.name}.
                </div>
              ) : (
                threadMessages.map(msg => {
                  const isMe = msg.senderId === currentUser.id;
                  return (
                    <div key={msg.id} className={`flex gap-3 ${isMe ? 'justify-end' : 'justify-start'}`}>
                      {!isMe && (
                        <img src={msg.senderAvatar} alt="" className="w-7 h-7 rounded-full object-cover mt-1" />
                      )}
                      
                      <div className={`p-3.5 rounded-2xl max-w-md text-xs leading-relaxed space-y-1 ${
                        isMe ? 'bg-amber-500/20 text-amber-100 border border-amber-500/40' : 'bg-[#141424] text-zinc-200 border border-zinc-800'
                      }`}>
                        <p>{msg.text}</p>
                        <span className="text-[9px] text-zinc-500 block text-right">{msg.timestamp}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSend} className="p-4 bg-[#0B0B14] border-t border-zinc-800 flex items-center gap-3">
              <button type="button" className="p-2.5 rounded-xl bg-[#141424] text-zinc-400 hover:text-amber-300 border border-zinc-800">
                <Paperclip className="w-4 h-4" />
              </button>
              
              <input
                type="text"
                placeholder={`Message ${activePartner.name}...`}
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="flex-1 bg-[#141424] text-white text-xs rounded-xl px-4 py-3 border border-amber-500/20 focus:border-amber-400 focus:outline-none"
              />

              <button
                type="submit"
                disabled={!textInput.trim()}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold text-xs shadow-md disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

        </div>

      </div>
    </div>
  );
};
