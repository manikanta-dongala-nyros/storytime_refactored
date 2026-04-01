import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { MusicGrid } from '../MusicGrid';

interface HomeViewProps {
  searchResults: any;
  onPlay: (track: any) => void;
  recentlyPlayed: any[];
  narrators: any[];
}

export const HomeView = ({ searchResults, onPlay, recentlyPlayed, narrators }: HomeViewProps) => {
  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative h-[450px] rounded-[3.5rem] overflow-hidden group shadow-2xl">
        <img 
          src="https://picsum.photos/seed/story/1200/600" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-[#ff4e00] text-white text-[9px] font-bold uppercase tracking-widest rounded-full">Live Now</span>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/60">1.2k Listening</span>
            </div>
            <h2 className="text-7xl font-display italic mb-6 leading-none tracking-tight">The Alchemist's<br />Hidden Legacy</h2>
            <p className="text-[#f5f2ed]/70 max-w-md mb-10 font-light leading-relaxed text-lg">
              A journey through forgotten realms and ancient secrets. Join the community in this immersive audio experience.
            </p>
            <div className="flex gap-6">
              <button className="flex items-center gap-4 bg-white text-black px-12 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#ff4e00] hover:text-white transition-all group/btn shadow-xl">
                <Play className="w-4 h-4 fill-current group-hover/btn:scale-110 transition-transform" /> Join Room
              </button>
              <button className="px-12 py-5 rounded-full border border-white/20 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                View Details
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Recently Played - Horizontal Scroll */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-3xl font-display italic tracking-tight">Recently Journeyed</h3>
          <button className="text-[10px] uppercase tracking-widest text-[#ff4e00] font-bold">View History</button>
        </div>
        <div className="flex gap-8 overflow-x-auto pb-6 scrollbar-hide">
          {recentlyPlayed.map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ scale: 1.05 }}
              className="flex-shrink-0 w-48 group cursor-pointer"
              onClick={() => onPlay(item)}
            >
              <div className="relative aspect-square rounded-[2rem] overflow-hidden mb-4 shadow-lg">
                <img src={item.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="w-10 h-10 text-white fill-current" />
                </div>
              </div>
              <h4 className="font-medium text-sm mb-1 group-hover:text-[#ff4e00] transition-colors line-clamp-1">{item.name}</h4>
              <p className="text-xs text-white/40 font-light">{item.artist}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <MusicGrid 
        results={searchResults} 
        onPlay={onPlay} 
        title="Trending Now" 
      />

      {/* Top Narrators */}
      <section className="space-y-10">
        <h3 className="text-3xl font-display italic tracking-tight">Master Storytellers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {narrators.map((narrator) => (
            <div key={narrator.id} className="glass rounded-[2.5rem] p-8 flex items-center gap-6 hover:bg-[#151619]/60 transition-all group cursor-pointer">
              <img src={narrator.image} className="w-20 h-20 rounded-full object-cover border-2 border-[#ff4e00]/20 group-hover:border-[#ff4e00] transition-colors" referrerPolicy="no-referrer" />
              <div>
                <h4 className="font-bold text-lg mb-1">{narrator.name}</h4>
                <p className="text-xs text-white/40 uppercase tracking-widest">{narrator.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <MusicGrid 
        results={searchResults} 
        onPlay={onPlay} 
        title="New Releases" 
      />
    </div>
  );
};
