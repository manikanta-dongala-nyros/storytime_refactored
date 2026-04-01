import { motion } from 'motion/react';
import { Users, MessageSquare, Play, Plus, Radio, Headphones } from 'lucide-react';

const ROOMS = [
  { id: 'r1', name: 'The Fantasy Realm', listeners: 1240, current: 'The Alchemist\'s Hidden Legacy', image: 'https://picsum.photos/seed/fantasy/400/400', tags: ['Live', 'Fantasy'] },
  { id: 'r2', name: 'Sci-Fi Explorers', listeners: 850, current: 'Project Hail Mary', image: 'https://picsum.photos/seed/scifi/400/400', tags: ['Discussion', 'Sci-Fi'] },
  { id: 'r3', name: 'Mystery Solvers', listeners: 620, current: 'The Midnight Library', image: 'https://picsum.photos/seed/mystery/400/400', tags: ['Interactive', 'Mystery'] },
  { id: 'r4', name: 'History Buffs', listeners: 430, current: 'Ancient Civilizations', image: 'https://picsum.photos/seed/history/400/400', tags: ['Educational', 'History'] },
];

export const CommunityView = () => {
  return (
    <div className="space-y-24">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="space-y-6">
          <h2 className="text-6xl font-display italic tracking-tight">Story <span className="text-[#ff4e00]">Rooms</span></h2>
          <p className="text-xl text-white/40 font-light max-w-2xl">
            Join live listening rooms, discuss your favorite chapters, and connect with fellow explorers.
          </p>
        </div>
        <button className="flex items-center gap-4 bg-[#ff4e00] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-xl shadow-[#ff4e00]/20 hover:scale-105 transition-transform">
          <Plus className="w-4 h-4" /> Create Room
        </button>
      </section>

      {/* Live Rooms Grid */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
          <Radio className="w-6 h-6 text-[#ff4e00] animate-pulse" />
          <h3 className="text-3xl font-display italic tracking-tight">Active Rooms</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {ROOMS.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative glass rounded-[3.5rem] p-10 hover:border-[#ff4e00]/40 hover:bg-[#151619]/60 cursor-pointer transition-all duration-500 overflow-hidden shadow-xl"
            >
              <div className="flex flex-col md:flex-row gap-10">
                <div className="relative w-full md:w-48 aspect-square rounded-[2rem] overflow-hidden shadow-2xl flex-shrink-0">
                  <img src={room.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#ff4e00] text-white text-[9px] font-bold uppercase tracking-widest rounded-full flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> Live
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between py-2">
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-3">
                      {room.tags.map(tag => (
                        <span key={tag} className="text-[9px] uppercase tracking-widest font-bold text-white/20 border border-white/10 px-3 py-1 rounded-full">{tag}</span>
                      ))}
                    </div>
                    <h4 className="text-3xl font-display italic group-hover:text-[#ff4e00] transition-colors">{room.name}</h4>
                    <div className="flex items-center gap-3 text-white/40">
                      <Headphones className="w-4 h-4" />
                      <span className="text-sm font-light">Listening to: <span className="text-white font-medium">{room.current}</span></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-8">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-3">
                        {[1, 2, 3].map(i => (
                          <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} className="w-8 h-8 rounded-full border-2 border-[#0a0502]" referrerPolicy="no-referrer" />
                        ))}
                      </div>
                      <span className="text-xs text-white/40 font-medium">+{room.listeners} listening</span>
                    </div>
                    <button className="flex items-center gap-3 bg-white text-black px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-[#ff4e00] hover:text-white transition-all">
                      <Play className="w-3 h-3 fill-current" /> Join
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Community Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <div className="flex items-center gap-4">
            <Users className="w-6 h-6 text-[#ff4e00]" />
            <h3 className="text-3xl font-display italic tracking-tight">Recent Activity</h3>
          </div>
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass p-8 rounded-[2.5rem] flex gap-8 items-start">
                <img src={`https://picsum.photos/seed/user${i+10}/100/100`} className="w-14 h-14 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                <div className="space-y-3">
                  <p className="text-lg font-light leading-relaxed">
                    <span className="font-bold text-white">Alex Rivera</span> started a discussion in <span className="text-[#ff4e00] font-medium italic">The Fantasy Realm</span> about the latest chapter of The Alchemist.
                  </p>
                  <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-white/20">
                    <span className="flex items-center gap-2"><MessageSquare className="w-3 h-3" /> 24 Replies</span>
                    <span>2 hours ago</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-[3.5rem] p-12 space-y-10">
          <h4 className="text-2xl font-display italic tracking-tight">Top Contributors</h4>
          <div className="space-y-8">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-5">
                  <span className="text-lg font-display italic text-white/10 group-hover:text-[#ff4e00] transition-colors">#{i}</span>
                  <img src={`https://picsum.photos/seed/top${i}/100/100`} className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                  <span className="font-medium group-hover:text-white transition-colors">User_{i}42</span>
                </div>
                <span className="text-[10px] font-bold text-[#ff4e00] bg-[#ff4e00]/10 px-3 py-1 rounded-full">1.2k pts</span>
              </div>
            ))}
          </div>
          <button className="w-full py-4 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
            View Leaderboard
          </button>
        </div>
      </section>
    </div>
  );
};
