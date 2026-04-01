import { motion } from 'motion/react';
import { Search, TrendingUp, Compass, Zap } from 'lucide-react';

interface ExploreViewProps {
  onPlay: (track: any) => void;
}

const CATEGORIES = [
  { id: '1', name: 'Fantasy', color: '#ff4e00', image: 'https://picsum.photos/seed/fantasy/400/400' },
  { id: '2', name: 'Sci-Fi', color: '#00d2ff', image: 'https://picsum.photos/seed/scifi/400/400' },
  { id: '3', name: 'Mystery', color: '#9d50bb', image: 'https://picsum.photos/seed/mystery/400/400' },
  { id: '4', name: 'History', color: '#f1c40f', image: 'https://picsum.photos/seed/history/400/400' },
  { id: '5', name: 'Biography', color: '#2ecc71', image: 'https://picsum.photos/seed/bio/400/400' },
  { id: '6', name: 'Philosophy', color: '#e74c3c', image: 'https://picsum.photos/seed/philosophy/400/400' },
];

const TRENDING_TOPICS = [
  "The Future of AI",
  "Ancient Civilizations",
  "Mindfulness & Meditation",
  "Space Exploration",
  "Classic Literature",
];

export const ExploreView = ({ onPlay }: ExploreViewProps) => {
  return (
    <div className="space-y-24">
      {/* Header */}
      <section className="space-y-6">
        <h2 className="text-6xl font-display italic tracking-tight">Explore <span className="text-[#ff4e00]">Worlds</span></h2>
        <p className="text-xl text-white/40 font-light max-w-2xl">
          Discover new stories, narrators, and communities. Dive deep into the unknown.
        </p>
      </section>

      {/* Categories Grid */}
      <section className="space-y-10">
        <div className="flex items-center gap-4">
          <Compass className="w-6 h-6 text-[#ff4e00]" />
          <h3 className="text-3xl font-display italic tracking-tight">Browse Categories</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIES.map((cat) => (
            <motion.div
              key={cat.id}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative aspect-square rounded-[2.5rem] overflow-hidden group cursor-pointer shadow-xl"
            >
              <img src={cat.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 border border-white/10">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg font-bold uppercase tracking-widest text-white">{cat.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Topics */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-10">
          <div className="flex items-center gap-4">
            <TrendingUp className="w-6 h-6 text-[#ff4e00]" />
            <h3 className="text-3xl font-display italic tracking-tight">Trending Topics</h3>
          </div>
          <div className="space-y-4">
            {TRENDING_TOPICS.map((topic, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-[#151619]/60 transition-all"
              >
                <div className="flex items-center gap-6">
                  <span className="text-2xl font-display italic text-white/10 group-hover:text-[#ff4e00] transition-colors">0{i + 1}</span>
                  <span className="text-lg font-medium">{topic}</span>
                </div>
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#ff4e00] transition-colors">
                  <TrendingUp className="w-4 h-4 text-white/20 group-hover:text-[#ff4e00]" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass rounded-[3.5rem] p-12 flex flex-col justify-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Compass className="w-64 h-64 text-[#ff4e00]" />
          </div>
          <h4 className="text-4xl font-display italic leading-tight relative z-10">Find your next<br />obsession.</h4>
          <p className="text-white/40 font-light leading-relaxed relative z-10">
            Our AI-driven discovery engine learns your taste and suggests stories that resonate with your soul.
          </p>
          <button className="bg-[#ff4e00] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs self-start shadow-xl shadow-[#ff4e00]/20 hover:scale-105 transition-transform relative z-10">
            Start Discovery
          </button>
        </div>
      </section>
    </div>
  );
};
