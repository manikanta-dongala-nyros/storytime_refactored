import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  BookOpen, 
  Users, 
  Search, 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  MessageSquare,
  LogOut,
  Sparkles,
  Volume2,
  Heart,
  Share2
} from 'lucide-react';
import { SpotifyTokens, UserProfile, PlaybackState, ChatMessage } from './types';

// --- Static Mock Data ---

const MOCK_PROFILE: UserProfile = {
  display_name: "Story Explorer",
  id: "mock_user_123",
  images: [{ url: "https://picsum.photos/seed/avatar/200/200" }]
};

const MOCK_SEARCH_RESULTS = {
  tracks: {
    items: [
      {
        id: "1",
        name: "The Midnight Library",
        uri: "spotify:track:1",
        artists: [{ name: "Matt Haig" }],
        album: { images: [{ url: "https://picsum.photos/seed/library/400/400" }] }
      },
      {
        id: "2",
        name: "Circe",
        uri: "spotify:track:2",
        artists: [{ name: "Madeline Miller" }],
        album: { images: [{ url: "https://picsum.photos/seed/myth/400/400" }] }
      },
      {
        id: "3",
        name: "Project Hail Mary",
        uri: "spotify:track:3",
        artists: [{ name: "Andy Weir" }],
        album: { images: [{ url: "https://picsum.photos/seed/space/400/400" }] }
      },
      {
        id: "4",
        name: "The Night Circus",
        uri: "spotify:track:4",
        artists: [{ name: "Erin Morgenstern" }],
        album: { images: [{ url: "https://picsum.photos/seed/circus/400/400" }] }
      },
      {
        id: "5",
        name: "Dune",
        uri: "spotify:track:5",
        artists: [{ name: "Frank Herbert" }],
        album: { images: [{ url: "https://picsum.photos/seed/desert/400/400" }] }
      }
    ]
  }
};

const MOCK_MESSAGES: ChatMessage[] = [
  { id: "m1", user: "Alice", text: "This chapter is getting intense!", timestamp: Date.now() - 100000 },
  { id: "m2", user: "Bob", text: "I love the narrator's voice in this one.", timestamp: Date.now() - 80000 },
  { id: "m3", user: "Charlie", text: "Wait, did that just happen?", timestamp: Date.now() - 50000 },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any>(MOCK_SEARCH_RESULTS);
  const [currentRoom, setCurrentRoom] = useState<string>('global');
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES);
  const [newMessage, setNewMessage] = useState('');
  const [playback, setPlayback] = useState<PlaybackState | null>({
    isPlaying: true,
    progressMs: 45000,
    trackUri: "spotify:track:1",
    trackName: "The Midnight Library",
    artistName: "Matt Haig",
    albumImageUrl: "https://picsum.photos/seed/library/400/400"
  });
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleConnect = () => {
    // Mock login
    setIsLoggedIn(true);
    setProfile(MOCK_PROFILE);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setProfile(null);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is mock, just filter existing results or keep them
    if (!searchQuery) {
      setSearchResults(MOCK_SEARCH_RESULTS);
    } else {
      const filtered = MOCK_SEARCH_RESULTS.tracks.items.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.artists[0].name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults({ tracks: { items: filtered } });
    }
  };

  const playTrack = (track: any) => {
    setPlayback({
      isPlaying: true,
      progressMs: 0,
      trackUri: track.uri,
      trackName: track.name,
      artistName: track.artists[0].name,
      albumImageUrl: track.album.images[0].url
    });
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    const msg: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      user: profile?.display_name || "Guest",
      text: newMessage,
      timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, msg]);
    setNewMessage('');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0a0502] text-[#f5f2ed] flex flex-col items-center justify-center p-6 font-serif overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#ff4e00] rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#3a1510] rounded-full blur-[120px]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center max-w-2xl"
        >
          <Sparkles className="w-12 h-12 mx-auto mb-6 text-[#ff4e00]" />
          <h1 className="text-7xl md:text-9xl font-light tracking-tighter mb-8 leading-none">
            Story<span className="italic">Time</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#f5f2ed]/60 mb-12 font-sans font-light leading-relaxed">
            Immerse yourself in collaborative audio journeys. (Mock Mode Active)
          </p>
          <button 
            onClick={handleConnect}
            className="group relative px-12 py-5 bg-transparent border border-[#f5f2ed]/20 rounded-full text-lg uppercase tracking-widest hover:border-[#ff4e00] transition-all duration-500 overflow-hidden"
          >
            <span className="relative z-10 group-hover:text-white transition-colors">Enter Story Room</span>
            <div className="absolute inset-0 bg-[#ff4e00] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0502] text-[#f5f2ed] font-sans flex flex-col md:flex-row">
      {/* Sidebar - Navigation & Profile */}
      <aside className="w-full md:w-24 bg-[#151619]/50 border-r border-[#f5f2ed]/5 flex flex-col items-center py-8 gap-12 z-20">
        <div className="w-12 h-12 bg-[#ff4e00] rounded-xl flex items-center justify-center shadow-lg shadow-[#ff4e00]/20">
          <BookOpen className="text-white w-6 h-6" />
        </div>
        
        <nav className="flex flex-col gap-8 flex-1">
          <button className="p-3 text-[#ff4e00] bg-[#ff4e00]/10 rounded-xl transition-all">
            <Music className="w-6 h-6" />
          </button>
          <button className="p-3 text-[#f5f2ed]/40 hover:text-[#f5f2ed] transition-all">
            <Users className="w-6 h-6" />
          </button>
          <button className="p-3 text-[#f5f2ed]/40 hover:text-[#f5f2ed] transition-all">
            <MessageSquare className="w-6 h-6" />
          </button>
        </nav>

        <div className="flex flex-col gap-6 items-center">
          {profile?.images?.[0] && (
            <img 
              src={profile.images[0].url} 
              alt="Profile" 
              className="w-10 h-10 rounded-full border border-[#f5f2ed]/10"
              referrerPolicy="no-referrer"
            />
          )}
          <button onClick={handleLogout} className="p-3 text-[#f5f2ed]/40 hover:text-red-400 transition-all">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Main Content - Search & Discovery */}
      <main className="flex-1 p-8 overflow-y-auto max-h-screen">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-serif italic mb-2">Welcome, {profile?.display_name}</h2>
            <p className="text-[#f5f2ed]/40">Discover stories and soundtracks for your next session. (Mock Data)</p>
          </div>
          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-[#ff4e00]">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Live Session Active
          </div>
        </header>

        <form onSubmit={handleSearch} className="relative mb-12">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#f5f2ed]/20 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search for audiobooks, music, or stories..."
            className="w-full bg-[#151619] border border-[#f5f2ed]/5 rounded-2xl py-5 pl-16 pr-6 focus:outline-none focus:border-[#ff4e00]/50 transition-all text-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Results List */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between border-b border-[#f5f2ed]/5 pb-4">
              <h3 className="text-xl font-serif italic">Curated for You</h3>
              <div className="flex gap-4 text-xs uppercase tracking-widest text-[#f5f2ed]/40">
                <span className="text-[#ff4e00]">Audiobooks</span>
                <span>Music</span>
                <span>Podcasts</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {searchResults?.tracks?.items.map((track: any) => (
                <motion.div 
                  key={track.id}
                  whileHover={{ scale: 1.02 }}
                  className="group relative bg-[#151619]/30 rounded-3xl p-6 border border-[#f5f2ed]/5 hover:border-[#ff4e00]/20 hover:bg-[#151619]/50 cursor-pointer transition-all overflow-hidden"
                  onClick={() => playTrack(track)}
                >
                  <div className="flex gap-6 items-start">
                    <img src={track.album.images[0].url} className="w-24 h-24 rounded-2xl object-cover shadow-lg" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="text-lg font-medium group-hover:text-[#ff4e00] transition-colors leading-tight mb-1">{track.name}</h4>
                      <p className="text-sm text-[#f5f2ed]/40 mb-4">{track.artists[0].name}</p>
                      <div className="flex gap-3">
                        <button className="p-2 bg-[#ff4e00]/10 text-[#ff4e00] rounded-lg hover:bg-[#ff4e00] hover:text-white transition-all">
                          <Play className="w-4 h-4 fill-current" />
                        </button>
                        <button className="p-2 text-[#f5f2ed]/20 hover:text-red-400 transition-all">
                          <Heart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Player & Chat Sidebar */}
          <div className="space-y-8">
            {/* Player Card */}
            <div className="bg-[#151619] rounded-3xl p-8 border border-[#f5f2ed]/5 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-6 flex gap-4">
                <Share2 className="text-[#f5f2ed]/20 w-5 h-5 cursor-pointer hover:text-[#ff4e00]" />
                <Volume2 className="text-[#ff4e00] w-5 h-5" />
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
                    <div className="relative group mb-8">
                      <img 
                        src={playback.albumImageUrl} 
                        className="w-56 h-56 rounded-2xl shadow-2xl object-cover transition-transform group-hover:scale-105" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center">
                        <Play className="w-12 h-12 text-white fill-current" />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-serif italic mb-2">{playback.trackName}</h3>
                    <p className="text-[#f5f2ed]/40 mb-8">{playback.artistName}</p>
                    
                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-[#f5f2ed]/5 rounded-full mb-8 overflow-hidden">
                      <motion.div 
                        initial={{ width: "0%" }}
                        animate={{ width: "45%" }}
                        className="h-full bg-[#ff4e00]"
                      />
                    </div>

                    <div className="flex items-center gap-10">
                      <button className="text-[#f5f2ed]/40 hover:text-[#f5f2ed]"><SkipBack /></button>
                      <button className="w-16 h-16 bg-[#ff4e00] rounded-full flex items-center justify-center text-white shadow-xl shadow-[#ff4e00]/20 hover:scale-105 transition-all">
                        {playback.isPlaying ? <Pause className="fill-current" /> : <Play className="fill-current" />}
                      </button>
                      <button className="text-[#f5f2ed]/40 hover:text-[#f5f2ed]"><SkipForward /></button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-80 flex flex-col items-center justify-center text-[#f5f2ed]/20">
                    <Music className="w-12 h-12 mb-4 opacity-10" />
                    <p>Select a story to begin.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Chat Section */}
            <div className="bg-[#151619]/50 rounded-3xl border border-[#f5f2ed]/5 flex flex-col h-[450px] shadow-xl">
              <div className="p-6 border-b border-[#f5f2ed]/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#ff4e00]" />
                  <h3 className="font-serif italic">Live Discussion</h3>
                </div>
                <span className="text-[10px] text-[#f5f2ed]/40 uppercase tracking-widest">12 Listening</span>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.user === profile?.display_name ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] uppercase tracking-widest text-[#f5f2ed]/20">{msg.user}</span>
                    </div>
                    <div className={`px-4 py-3 rounded-2xl text-sm max-w-[85%] ${msg.user === profile?.display_name ? 'bg-[#ff4e00] text-white rounded-tr-none' : 'bg-[#151619] text-[#f5f2ed] rounded-tl-none border border-[#f5f2ed]/5'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <form onSubmit={sendMessage} className="p-4 border-t border-[#f5f2ed]/5 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Share a thought..."
                  className="flex-1 bg-[#0a0502] border border-[#f5f2ed]/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ff4e00]/50 transition-all"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <button className="p-3 bg-[#ff4e00] text-white rounded-xl hover:bg-[#ff4e00]/80 transition-all shadow-lg shadow-[#ff4e00]/20">
                  <MessageSquare className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
