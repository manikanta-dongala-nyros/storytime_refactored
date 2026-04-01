import { motion } from 'motion/react';
import { Library, Heart, Clock, Download, Plus, Search } from 'lucide-react';

interface LibraryViewProps {
  onPlay: (track: any) => void;
}

const LIBRARY_ITEMS = [
  { id: 'l1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', image: 'https://picsum.photos/seed/gatsby/200/200', type: 'Audiobook' },
  { id: 'l2', title: '1984', author: 'George Orwell', image: 'https://picsum.photos/seed/1984/200/200', type: 'Audiobook' },
  { id: 'l3', title: 'Brave New World', author: 'Aldous Huxley', image: 'https://picsum.photos/seed/brave/200/200', type: 'Audiobook' },
  { id: 'l4', title: 'The Hobbit', author: 'J.R.R. Tolkien', image: 'https://picsum.photos/seed/hobbit/200/200', type: 'Audiobook' },
];

export const LibraryView = ({ onPlay }: LibraryViewProps) => {
  return (
    <div className="space-y-24">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="space-y-6">
          <h2 className="text-6xl font-display italic tracking-tight">Your <span className="text-[#ff4e00]">Library</span></h2>
          <p className="text-xl text-white/40 font-light max-w-2xl">
            Access your saved stories, favorite narrators, and personal collections.
          </p>
        </div>
        <div className="flex gap-6">
          <button className="flex items-center gap-4 bg-white/5 border border-white/10 px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all group">
            <Plus className="w-4 h-4 text-[#ff4e00] group-hover:scale-110 transition-transform" /> New Collection
          </button>
          <button className="flex items-center gap-4 bg-[#ff4e00] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-xl shadow-[#ff4e00]/20 hover:scale-105 transition-transform">
            <Download className="w-4 h-4" /> Offline Mode
          </button>
        </div>
      </section>

      {/* Library Tabs & Search */}
      <section className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/5 pb-8">
          <div className="flex gap-12 text-[11px] uppercase tracking-[0.4em] font-bold text-white/20">
            <button className="text-[#ff4e00] border-b-2 border-[#ff4e00] pb-8 -mb-8">All Items</button>
            <button className="hover:text-white transition-colors">Audiobooks</button>
            <button className="hover:text-white transition-colors">Narrators</button>
            <button className="hover:text-white transition-colors">Downloads</button>
          </div>
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#ff4e00] transition-colors" />
            <input 
              type="text" 
              placeholder="Search library..." 
              className="bg-white/5 border border-white/10 rounded-full pl-14 pr-8 py-4 text-sm focus:outline-none focus:border-[#ff4e00]/40 focus:bg-white/10 transition-all w-full md:w-80"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {LIBRARY_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => onPlay(item)}
            >
              <div className="relative aspect-square rounded-[3rem] overflow-hidden mb-6 shadow-2xl">
                <img src={item.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black shadow-2xl">
                    <Library className="w-7 h-7" />
                  </div>
                </div>
              </div>
              <h4 className="text-xl font-medium group-hover:text-[#ff4e00] transition-colors mb-2">{item.title}</h4>
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-widest text-[#ff4e00] font-bold">{item.type}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span className="text-xs text-white/40 font-light">{item.author}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Empty State / Recommendations */}
      <section className="glass rounded-[4rem] p-20 flex flex-col items-center text-center space-y-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-[#ff4e00] rounded-full blur-[120px]" />
        </div>
        <div className="w-24 h-24 rounded-[2rem] bg-[#ff4e00]/10 flex items-center justify-center mb-4">
          <Heart className="w-10 h-10 text-[#ff4e00] animate-pulse" />
        </div>
        <h3 className="text-4xl font-display italic tracking-tight max-w-xl">Your collection is waiting for its next masterpiece.</h3>
        <p className="text-white/40 font-light max-w-lg leading-relaxed">
          Explore our curated selections and add your favorites to build a library that reflects your unique journey.
        </p>
        <button className="bg-white text-black px-12 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#ff4e00] hover:text-white transition-all shadow-2xl">
          Discover More
        </button>
      </section>
    </div>
  );
};
