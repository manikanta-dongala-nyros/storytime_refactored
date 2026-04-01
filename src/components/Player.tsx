import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2,
  Share2,
  Repeat,
  Shuffle,
  Heart,
  Music
} from 'lucide-react';
import { PlaybackState } from '../types';

interface PlayerProps {
  playback: PlaybackState | null;
  onTogglePlay: () => void;
}

export const Player = ({ playback, onTogglePlay }: PlayerProps) => {
  return (
    <div className="bg-[#151619]/90 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-[#f5f2ed]/5 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      <div className="absolute top-0 right-0 p-6 flex gap-4">
        <Share2 className="text-[#f5f2ed]/20 w-5 h-5 cursor-pointer hover:text-[#ff4e00] transition-colors" />
        <Volume2 className="text-[#ff4e00] w-5 h-5 cursor-pointer" />
      </div>
      
      <AnimatePresence mode="wait">
        {playback ? (
          <motion.div 
            key={playback.trackUri}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative group mb-10">
              <div className="absolute -inset-6 bg-[#ff4e00]/20 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
              <img 
                src={playback.albumImageUrl} 
                className="w-72 h-72 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.8)] object-cover transition-transform duration-1000 group-hover:scale-105 relative z-10" 
                referrerPolicy="no-referrer"
              />
              
              {/* Animated Visualizer Bars */}
              {playback.isPlaying && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-end gap-1 h-12 z-20">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [8, 24, 12, 32, 16] }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 0.5 + Math.random() * 0.5,
                        ease: "easeInOut"
                      }}
                      className="w-1.5 bg-[#ff4e00] rounded-full"
                    />
                  ))}
                </div>
              )}
            </div>
            
            <div className="mb-10">
              <h3 className="text-4xl font-display italic mb-3 tracking-tight leading-tight">{playback.trackName}</h3>
              <p className="text-[#f5f2ed]/40 font-bold tracking-[0.4em] uppercase text-[10px]">{playback.artistName}</p>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full space-y-3 mb-10">
              <div className="w-full h-2 bg-[#f5f2ed]/5 rounded-full overflow-hidden cursor-pointer group relative">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "45%" }}
                  className="h-full bg-gradient-to-r from-[#ff4e00] to-[#ff8c00] relative z-10"
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
                <div className="absolute inset-0 bg-[#ff4e00]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex justify-between text-[11px] font-mono text-[#f5f2ed]/30 uppercase tracking-widest">
                <span>02:14</span>
                <span>04:52</span>
              </div>
            </div>

            <div className="flex items-center gap-10">
              <button className="text-[#f5f2ed]/20 hover:text-[#ff4e00] transition-colors"><Shuffle className="w-5 h-5" /></button>
              <button className="text-[#f5f2ed]/40 hover:text-[#f5f2ed] transition-colors"><SkipBack className="w-7 h-7 fill-current" /></button>
              <button 
                onClick={onTogglePlay}
                className="w-24 h-24 bg-[#ff4e00] rounded-full flex items-center justify-center text-white shadow-[0_15px_40px_rgba(255,78,0,0.4)] hover:scale-110 active:scale-95 transition-all duration-500 group/play"
              >
                {playback.isPlaying ? (
                  <Pause className="w-10 h-10 fill-current" />
                ) : (
                  <Play className="w-10 h-10 fill-current translate-x-1" />
                )}
              </button>
              <button className="text-[#f5f2ed]/40 hover:text-[#f5f2ed] transition-colors"><SkipForward className="w-7 h-7 fill-current" /></button>
              <button className="text-[#f5f2ed]/20 hover:text-[#ff4e00] transition-colors"><Repeat className="w-5 h-5" /></button>
            </div>

            <div className="mt-10 pt-8 border-t border-[#f5f2ed]/5 w-full flex justify-center gap-6">
              <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#f5f2ed]/40 hover:text-red-400 transition-colors">
                <Heart className="w-4 h-4" /> Save to Library
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="h-[500px] flex flex-col items-center justify-center text-[#f5f2ed]/20">
            <div className="w-20 h-20 rounded-full border border-[#f5f2ed]/5 flex items-center justify-center mb-6 animate-pulse">
              <Music className="w-8 h-8 opacity-20" />
            </div>
            <p className="font-serif italic text-lg">Select a story to begin your journey.</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
