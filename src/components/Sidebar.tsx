import { 
  Music, 
  BookOpen, 
  Users, 
  MessageSquare,
  LogOut,
  Settings,
  LayoutDashboard,
  Heart,
  Library,
  Compass,
  Mic2
} from 'lucide-react';
import { UserProfile } from '../types';

interface SidebarProps {
  profile: UserProfile | null;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar = ({ profile, onLogout, activeTab, setActiveTab }: SidebarProps) => {
  const mainNav = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
    { id: 'explore', icon: Compass, label: 'Explore' },
    { id: 'music', icon: Music, label: 'Music' },
    { id: 'stories', icon: BookOpen, label: 'Stories' },
  ];

  const libraryNav = [
    { id: 'library', icon: Library, label: 'Library' },
    { id: 'favorites', icon: Heart, label: 'Favorites' },
    { id: 'narrators', icon: Mic2, label: 'Narrators' },
  ];

  const socialNav = [
    { id: 'community', icon: Users, label: 'Rooms' },
    { id: 'chat', icon: MessageSquare, label: 'Chat' },
  ];

  return (
    <aside className="w-full md:w-28 bg-[#0a0502] border-r border-[#f5f2ed]/5 flex flex-col items-center py-10 gap-12 z-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#ff4e00]/5 to-transparent pointer-events-none" />
      
      <div className="w-14 h-14 bg-[#ff4e00] rounded-[1.25rem] flex items-center justify-center shadow-[0_10px_30px_rgba(255,78,0,0.4)] rotate-6 hover:rotate-0 transition-all duration-500 cursor-pointer group relative z-10">
        <BookOpen className="text-white w-7 h-7 group-hover:scale-110 transition-transform" />
      </div>
      
      <div className="flex flex-col gap-10 flex-1 w-full px-4 relative z-10">
        <div className="space-y-4">
          <span className="text-[8px] uppercase tracking-[0.4em] font-black text-white/10 block text-center mb-2">Menu</span>
          {mainNav.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full p-4 rounded-2xl transition-all group relative flex justify-center ${
                activeTab === item.id 
                  ? 'text-[#ff4e00] bg-[#ff4e00]/10 shadow-[inset_0_0_20px_rgba(255,78,0,0.05)]' 
                  : 'text-[#f5f2ed]/30 hover:text-[#f5f2ed] hover:bg-[#f5f2ed]/5'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="absolute left-full ml-6 px-3 py-1.5 bg-[#151619] text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap pointer-events-none uppercase tracking-[0.2em] font-bold border border-[#f5f2ed]/10 shadow-2xl z-50">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <span className="text-[8px] uppercase tracking-[0.4em] font-black text-white/10 block text-center mb-2">Library</span>
          {libraryNav.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full p-4 rounded-2xl transition-all group relative flex justify-center ${
                activeTab === item.id 
                  ? 'text-[#ff4e00] bg-[#ff4e00]/10' 
                  : 'text-[#f5f2ed]/30 hover:text-[#f5f2ed] hover:bg-[#f5f2ed]/5'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="absolute left-full ml-6 px-3 py-1.5 bg-[#151619] text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap pointer-events-none uppercase tracking-[0.2em] font-bold border border-[#f5f2ed]/10 shadow-2xl z-50">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <span className="text-[8px] uppercase tracking-[0.4em] font-black text-white/10 block text-center mb-2">Social</span>
          {socialNav.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full p-4 rounded-2xl transition-all group relative flex justify-center ${
                activeTab === item.id 
                  ? 'text-[#ff4e00] bg-[#ff4e00]/10' 
                  : 'text-[#f5f2ed]/30 hover:text-[#f5f2ed] hover:bg-[#f5f2ed]/5'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="absolute left-full ml-6 px-3 py-1.5 bg-[#151619] text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap pointer-events-none uppercase tracking-[0.2em] font-bold border border-[#f5f2ed]/10 shadow-2xl z-50">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-8 items-center relative z-10 pb-4">
        <button className="p-4 text-[#f5f2ed]/30 hover:text-[#f5f2ed] transition-all hover:rotate-45 duration-500">
          <Settings className="w-5 h-5" />
        </button>
        {profile?.images?.[0] && (
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-[#ff4e00] to-[#ff8c00] rounded-2xl opacity-0 group-hover:opacity-100 blur-sm transition-opacity" />
            <img 
              src={profile.images[0].url} 
              alt="Profile" 
              className="w-12 h-12 rounded-2xl border border-[#f5f2ed]/10 object-cover cursor-pointer relative z-10 grayscale hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#ff4e00] border-2 border-[#0a0502] rounded-full z-20" />
          </div>
        )}
        <button onClick={onLogout} className="p-4 text-[#f5f2ed]/30 hover:text-red-500 transition-all hover:scale-110">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </aside>
  );
};
