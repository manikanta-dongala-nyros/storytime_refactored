import { useRef, useEffect, FormEvent } from 'react';
import { MessageSquare } from 'lucide-react';
import { ChatMessage, UserProfile } from '../types';

interface ChatSidebarProps {
  messages: ChatMessage[];
  profile: UserProfile | null;
  newMessage: string;
  setNewMessage: (msg: string) => void;
  onSendMessage: (e: FormEvent) => void;
}

export const ChatSidebar = ({ messages, profile, newMessage, setNewMessage, onSendMessage }: ChatSidebarProps) => {
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="glass rounded-[3rem] flex flex-col h-[550px] shadow-[0_30px_60px_rgba(0,0,0,0.4)] overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#ff4e00]/5 to-transparent pointer-events-none" />
      
      <div className="p-10 border-b border-[#f5f2ed]/5 flex items-center justify-between bg-[#151619]/40 relative z-10">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-[#ff4e00] shadow-[0_0_15px_rgba(255,78,0,0.8)] animate-pulse" />
            <div className="absolute inset-0 w-3 h-3 rounded-full bg-[#ff4e00] blur-sm animate-ping" />
          </div>
          <h3 className="font-display italic text-2xl tracking-tight">Live Discussion</h3>
        </div>
        <div className="px-4 py-1.5 bg-[#ff4e00]/10 rounded-full border border-[#ff4e00]/20">
          <span className="text-[10px] text-[#ff4e00] uppercase tracking-[0.3em] font-black">128 Online</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-10 space-y-10 scroll-smooth relative z-10">
        {messages.map((msg, index) => {
          const isMe = msg.user === profile?.display_name;
          return (
            <div key={msg.id} className={`flex gap-4 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className="flex-shrink-0">
                <img 
                  src={`https://picsum.photos/seed/${msg.user}/100/100`} 
                  className="w-10 h-10 rounded-2xl border border-[#f5f2ed]/10 object-cover shadow-lg" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className={`flex flex-col max-w-[80%] ${isMe ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#f5f2ed]/30">{msg.user}</span>
                  <span className="text-[9px] text-[#f5f2ed]/10 font-mono">12:45</span>
                </div>
                <div className={`px-6 py-4 rounded-[1.75rem] text-sm leading-relaxed shadow-xl transition-all hover:scale-[1.02] ${
                  isMe 
                    ? 'bg-gradient-to-br from-[#ff4e00] to-[#ff8c00] text-white rounded-tr-none' 
                    : 'bg-[#151619]/80 text-[#f5f2ed] rounded-tl-none border border-[#f5f2ed]/5'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={onSendMessage} className="p-8 border-t border-[#f5f2ed]/5 flex gap-4 bg-[#151619]/60 relative z-10">
        <input 
          type="text" 
          placeholder="Share a thought..."
          className="flex-1 bg-[#0a0502]/80 border border-[#f5f2ed]/10 rounded-2xl px-8 py-5 text-sm focus:outline-none focus:border-[#ff4e00]/50 transition-all placeholder:text-[#f5f2ed]/20 font-light"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button className="w-16 h-16 bg-[#ff4e00] text-white rounded-2xl hover:bg-[#ff4e00]/80 transition-all shadow-[0_10px_30px_rgba(255,78,0,0.3)] flex items-center justify-center group active:scale-95">
          <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>
      </form>
    </div>
  );
};
