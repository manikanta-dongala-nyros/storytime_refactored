import { motion } from 'motion/react';
import { BookOpen, Play, Clock, Star, Heart } from 'lucide-react';

interface StoriesViewProps {
  onPlay: (track: any) => void;
}

const STORIES = [
  { id: 's1', title: 'The Midnight Library', author: 'Matt Haig', image: 'https://picsum.photos/seed/library/400/400', rating: 4.9, duration: '4:32' },
  { id: 's2', title: 'Circe', author: 'Madeline Miller', image: 'https://picsum.photos/seed/myth/400/400', rating: 4.8, duration: '5:15' },
  { id: 's3', title: 'Project Hail Mary', author: 'Andy Weir', image: 'https://picsum.photos/seed/space/400/400', rating: 4.9, duration: '6:20' },
  { id: 's4', title: 'The Night Circus', author: 'Erin Morgenstern', image: 'https://picsum.photos/seed/circus/400/400', rating: 4.7, duration: '4:45' },
  { id: 's5', title: 'Dune', author: 'Frank Herbert', image: 'https://picsum.photos/seed/desert/400/400', rating: 4.8, duration: '8:10' },
  { id: 's6', title: 'Where the Crawdads Sing', author: 'Delia Owens', image: 'https://picsum.photos/seed/marsh/400/400', rating: 4.6, duration: '5:30' },
];

export const StoriesView = ({ onPlay }: StoriesViewProps) => {
  return (
    <div className="space-y-24">
      {/* Header */}
      <section className="space-y-6">
        <h2 className="text-6xl font-display italic tracking-tight">Audio <span className="text-[#ff4e00]">Stories</span></h2>
        <p className="text-xl text-white/40 font-light max-w-2xl">
          Immerse yourself in epic tales and intimate narratives. Every story is a journey.
        </p>
      </section>

      {/* Featured Stories Grid */}
      <section className="space-y-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <BookOpen className="w-6 h-6 text-[#ff4e00]" />
            <h3 className="text-3xl font-display italic tracking-tight">Featured Stories</h3>
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] font-bold text-white/20">
            <button className="text-[#ff4e00] border-b-2 border-[#ff4e00] pb-2">All Stories</button>
            <button className="hover:text-white transition-colors pb-2">Popular</button>
            <button className="hover:text-white transition-colors pb-2">Recent</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {STORIES.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -12 }}
              className="group relative glass rounded-[3rem] p-7 hover:border-[#ff4e00]/40 hover:bg-[#151619]/60 cursor-pointer transition-all duration-500 overflow-hidden shadow-xl"
              onClick={() => onPlay(story)}
            >
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff4e00]/5 rounded-full blur-3xl group-hover:bg-[#ff4e00]/15 transition-colors" />
              
              <div className="flex flex-col gap-8">
                <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-2xl">
                  <img src={story.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <div className="w-full flex justify-between items-center">
                      <div className="flex items-center gap-3 text-[10px] text-white/80 uppercase tracking-[0.2em] font-bold">
                        <Clock className="w-3 h-3 text-[#ff4e00]" /> {story.duration}
                      </div>
                      <div className="flex items-center gap-1.5 text-[#ff4e00]">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="text-[11px] font-black">{story.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#ff4e00] rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 shadow-[0_0_40px_rgba(255,78,0,0.5)]">
                    <Play className="w-7 h-7 fill-current translate-x-0.5" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-2xl font-medium group-hover:text-[#ff4e00] transition-colors leading-tight line-clamp-1">{story.title}</h4>
                    <button className="text-white/10 hover:text-red-500 transition-colors">
                      <Heart className="w-6 h-6" />
                    </button>
                  </div>
                  <p className="text-sm text-white/40 font-light tracking-widest uppercase">{story.author}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
