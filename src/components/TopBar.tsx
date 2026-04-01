import { FormEvent } from 'react';
import { Search, Bell, Sparkles } from 'lucide-react';

interface TopBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearch: (e: FormEvent) => void;
}

export const TopBar = ({ searchQuery, setSearchQuery, onSearch }: TopBarProps) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
      <div className="flex-1 w-full max-w-3xl">
        <form onSubmit={onSearch} className="relative group">
          <div className="absolute inset-0 bg-[#ff4e00]/5 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-[#f5f2ed]/20 w-6 h-6 group-focus-within:text-[#ff4e00] transition-colors" />
          <input 
            type="text" 
            placeholder="Search for audiobooks, music, or stories..."
            className="w-full bg-[#151619]/50 backdrop-blur-xl border border-[#f5f2ed]/5 rounded-3xl py-6 pl-20 pr-8 focus:outline-none focus:border-[#ff4e00]/50 transition-all text-xl font-light placeholder:text-[#f5f2ed]/10 relative z-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4 px-6 py-3 bg-[#151619]/50 rounded-2xl border border-[#f5f2ed]/5">
          <Sparkles className="w-5 h-5 text-[#ff4e00]" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#f5f2ed]/40">Premium Member</span>
        </div>
        <button className="relative p-4 bg-[#151619]/50 rounded-2xl border border-[#f5f2ed]/5 hover:bg-[#151619] transition-colors group">
          <Bell className="w-5 h-5 text-[#f5f2ed]/40 group-hover:text-[#f5f2ed]" />
          <div className="absolute top-4 right-4 w-2 h-2 bg-[#ff4e00] rounded-full border-2 border-[#151619]" />
        </button>
      </div>
    </div>
  );
};
