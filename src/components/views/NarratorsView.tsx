import { motion } from 'motion/react';
import { Mic2, Star, Play, Heart, Users, Award } from 'lucide-react';

interface NarratorsViewProps {
  onPlay: (track: any) => void;
}

const NARRATORS = [
  { id: 'n1', name: 'Stephen Fry', role: 'Master Storyteller', image: 'https://picsum.photos/seed/fry/400/400', rating: 4.9, listeners: '1.2M', awards: 12 },
  { id: 'n2', name: 'Jim Dale', role: 'Voice Artist', image: 'https://picsum.photos/seed/dale/400/400', rating: 4.8, listeners: '850K', awards: 8 },
  { id: 'n3', name: 'Meryl Streep', role: 'Narrator', image: 'https://picsum.photos/seed/streep/400/400', rating: 4.9, listeners: '2.1M', awards: 15 },
  { id: 'n4', name: 'Neil Gaiman', role: 'Author & Narrator', image: 'https://picsum.photos/seed/gaiman/400/400', rating: 4.7, listeners: '1.5M', awards: 10 },
  { id: 'n5', name: 'Benedict Cumberbatch', role: 'Voice Actor', image: 'https://picsum.photos/seed/cumber/400/400', rating: 4.8, listeners: '1.1M', awards: 9 },
  { id: 'n6', name: 'Toni Morrison', role: 'Narrator', image: 'https://picsum.photos/seed/morrison/400/400', rating: 4.9, listeners: '600K', awards: 14 },
];

export const NarratorsView = ({ onPlay }: NarratorsViewProps) => {
  return (
    <div className="space-y-24">
      {/* Header */}
      <section className="space-y-6">
        <h2 className="text-6xl font-display italic tracking-tight">Master <span className="text-[#ff4e00]">Narrators</span></h2>
        <p className="text-xl text-white/40 font-light max-w-2xl">
          The voices that bring stories to life. Meet our world-class storytellers.
        </p>
      </section>

      {/* Featured Narrators Grid */}
      <section className="space-y-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Mic2 className="w-6 h-6 text-[#ff4e00]" />
            <h3 className="text-3xl font-display italic tracking-tight">Top Storytellers</h3>
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] font-bold text-white/20">
            <button className="text-[#ff4e00] border-b-2 border-[#ff4e00] pb-2">All Narrators</button>
            <button className="hover:text-white transition-colors pb-2">Popular</button>
            <button className="hover:text-white transition-colors pb-2">New</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {NARRATORS.map((narrator, i) => (
            <motion.div
              key={narrator.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -12 }}
              className="group relative glass rounded-[3rem] p-10 hover:border-[#ff4e00]/40 hover:bg-[#151619]/60 cursor-pointer transition-all duration-500 overflow-hidden shadow-xl"
            >
              <div className="flex flex-col items-center text-center gap-8">
                <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-[#ff4e00]/10 group-hover:border-[#ff4e00]/40 transition-colors shadow-2xl">
                  <img src={narrator.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-10 h-10 text-white fill-current" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-3xl font-display italic group-hover:text-[#ff4e00] transition-colors leading-tight">{narrator.name}</h4>
                  <p className="text-xs text-white/40 uppercase tracking-[0.3em] font-bold">{narrator.role}</p>
                </div>

                <div className="w-full grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="flex items-center gap-1.5 text-[#ff4e00]">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-sm font-black">{narrator.rating}</span>
                    </div>
                    <span className="text-[9px] uppercase tracking-widest text-white/20 font-bold">Rating</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 border-x border-white/5">
                    <div className="flex items-center gap-1.5 text-white">
                      <Users className="w-3.5 h-3.5" />
                      <span className="text-sm font-black">{narrator.listeners}</span>
                    </div>
                    <span className="text-[9px] uppercase tracking-widest text-white/20 font-bold">Listeners</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="flex items-center gap-1.5 text-white">
                      <Award className="w-3.5 h-3.5" />
                      <span className="text-sm font-black">{narrator.awards}</span>
                    </div>
                    <span className="text-[9px] uppercase tracking-widest text-white/20 font-bold">Awards</span>
                  </div>
                </div>

                <button className="w-full py-4 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
                  View Profile
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
