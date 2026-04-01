import { motion } from 'motion/react';
import { Play, Heart, Clock, Star } from 'lucide-react';

interface MusicGridProps {
  results: any;
  onPlay: (track: any) => void;
  title: string;
}

export const MusicGrid = ({ results, onPlay, title }: MusicGridProps) => {
  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <h3 className="text-4xl font-display italic tracking-tight">{title}</h3>
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] font-bold text-[#f5f2ed]/30">
          <button className="text-[#ff4e00] border-b-2 border-[#ff4e00] pb-2">All Tracks</button>
          <button className="hover:text-[#f5f2ed] transition-colors pb-2">Popular</button>
          <button className="hover:text-[#f5f2ed] transition-colors pb-2">Recent</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
        {results?.tracks?.items.map((track: any, index: number) => (
          <motion.div 
            key={track.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -12 }}
            className="group relative glass rounded-[3rem] p-7 hover:border-[#ff4e00]/40 hover:bg-[#151619]/60 cursor-pointer transition-all duration-500 overflow-hidden shadow-xl"
            onClick={() => onPlay(track)}
          >
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff4e00]/5 rounded-full blur-3xl group-hover:bg-[#ff4e00]/15 transition-colors" />
            
            <div className="flex flex-col gap-8">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-2xl">
                <img 
                  src={track.album.images[0].url} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="w-full flex justify-between items-center">
                    <div className="flex items-center gap-3 text-[10px] text-white/80 uppercase tracking-[0.2em] font-bold">
                      <Clock className="w-3 h-3 text-[#ff4e00]" /> 4:32
                    </div>
                    <div className="flex items-center gap-1.5 text-[#ff4e00]">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-[11px] font-black">4.9</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#ff4e00] rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 shadow-[0_0_40px_rgba(255,78,0,0.5)]">
                  <Play className="w-7 h-7 fill-current translate-x-0.5" />
                </div>
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-medium group-hover:text-[#ff4e00] transition-colors leading-tight line-clamp-1">{track.name}</h4>
                  <button className="text-[#f5f2ed]/10 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-[#f5f2ed]/40 font-light tracking-wide">{track.artists[0].name}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
