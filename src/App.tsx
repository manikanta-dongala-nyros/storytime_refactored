import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Play } from 'lucide-react';
import { UserProfile, PlaybackState, ChatMessage } from './types';

// Modular Components
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { MusicGrid } from './components/MusicGrid';
import { Player } from './components/Player';
import { ChatSidebar } from './components/ChatSidebar';

// Views
import { HomeView } from './components/views/HomeView';
import { ExploreView } from './components/views/ExploreView';
import { StoriesView } from './components/views/StoriesView';
import { LibraryView } from './components/views/LibraryView';
import { NarratorsView } from './components/views/NarratorsView';
import { CommunityView } from './components/views/CommunityView';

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
      },
      {
        id: "6",
        name: "Where the Crawdads Sing",
        uri: "spotify:track:6",
        artists: [{ name: "Delia Owens" }],
        album: { images: [{ url: "https://picsum.photos/seed/marsh/400/400" }] }
      }
    ]
  }
};

const MOCK_MESSAGES: ChatMessage[] = [
  { id: "m1", user: "Alice", text: "This chapter is getting intense!", timestamp: Date.now() - 100000 },
  { id: "m2", user: "Bob", text: "I love the narrator's voice in this one.", timestamp: Date.now() - 80000 },
  { id: "m3", user: "Charlie", text: "Wait, did that just happen?", timestamp: Date.now() - 50000 },
];

const MOCK_RECENTLY_PLAYED = [
  { id: "r1", name: "The Great Gatsby", artist: "F. Scott Fitzgerald", image: "https://picsum.photos/seed/gatsby/200/200" },
  { id: "r2", name: "1984", artist: "George Orwell", image: "https://picsum.photos/seed/1984/200/200" },
  { id: "r3", name: "Brave New World", artist: "Aldous Huxley", image: "https://picsum.photos/seed/brave/200/200" },
  { id: "r4", name: "The Hobbit", artist: "J.R.R. Tolkien", image: "https://picsum.photos/seed/hobbit/200/200" },
];

const MOCK_NARRATORS = [
  { id: "n1", name: "Stephen Fry", role: "Master Storyteller", image: "https://picsum.photos/seed/fry/100/100" },
  { id: "n2", name: "Jim Dale", role: "Voice Artist", image: "https://picsum.photos/seed/dale/100/100" },
  { id: "n3", name: "Meryl Streep", role: "Narrator", image: "https://picsum.photos/seed/streep/100/100" },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any>(MOCK_SEARCH_RESULTS);
  const [activeTab, setActiveTab] = useState('dashboard');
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

  const handleConnect = () => {
    setIsLoggedIn(true);
    setProfile(MOCK_PROFILE);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setProfile(null);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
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
      trackUri: track.uri || track.id,
      trackName: track.name,
      artistName: track.artists ? track.artists[0].name : track.artist,
      albumImageUrl: track.album ? track.album.images[0].url : track.image
    });
  };

  const sendMessage = (e: FormEvent) => {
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
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#ff4e00] rounded-full blur-[120px] animate-pulse-glow" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#3a1510] rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center max-w-2xl"
        >
          <Sparkles className="w-16 h-16 mx-auto mb-8 text-[#ff4e00] animate-float" />
          <h1 className="text-8xl md:text-9xl font-display italic tracking-tighter mb-8 leading-none">
            Story<span className="text-[#ff4e00]">Time</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#f5f2ed]/60 mb-12 font-sans font-light leading-relaxed">
            Where every voice tells a journey. Experience collaborative audio storytelling like never before.
          </p>
          <button 
            onClick={handleConnect}
            className="group relative px-16 py-6 bg-transparent border border-[#f5f2ed]/20 rounded-full text-sm uppercase tracking-[0.3em] font-bold hover:border-[#ff4e00] transition-all duration-500 overflow-hidden"
          >
            <span className="relative z-10 group-hover:text-white transition-colors">Begin Your Journey</span>
            <div className="absolute inset-0 bg-[#ff4e00] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0502] text-[#f5f2ed] font-sans flex flex-col md:flex-row overflow-hidden">
      <Sidebar 
        profile={profile} 
        onLogout={handleLogout} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      <main className="flex-1 p-8 md:p-12 overflow-y-auto max-h-screen scroll-smooth">
        <TopBar 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          onSearch={handleSearch} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {activeTab === 'dashboard' && (
                  <HomeView 
                    searchResults={searchResults} 
                    onPlay={playTrack} 
                    recentlyPlayed={MOCK_RECENTLY_PLAYED} 
                    narrators={MOCK_NARRATORS} 
                  />
                )}
                {activeTab === 'explore' && (
                  <ExploreView onPlay={playTrack} />
                )}
                {activeTab === 'music' && (
                  <MusicGrid 
                    results={searchResults} 
                    onPlay={playTrack} 
                    title="Music Collections" 
                  />
                )}
                {activeTab === 'stories' && (
                  <StoriesView onPlay={playTrack} />
                )}
                {activeTab === 'library' && (
                  <LibraryView onPlay={playTrack} />
                )}
                {activeTab === 'favorites' && (
                  <LibraryView onPlay={playTrack} />
                )}
                {activeTab === 'narrators' && (
                  <NarratorsView onPlay={playTrack} />
                )}
                {activeTab === 'community' && (
                  <CommunityView />
                )}
                {activeTab === 'chat' && (
                  <div className="glass rounded-[4rem] p-20 flex flex-col items-center text-center space-y-10">
                    <Sparkles className="w-20 h-20 text-[#ff4e00] animate-float" />
                    <h2 className="text-5xl font-display italic tracking-tight">Community Chat</h2>
                    <p className="text-xl text-white/40 font-light max-w-xl">
                      The full-screen chat experience is coming soon. For now, use the sidebar to stay connected with the community.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Sidebar Area */}
          <div className="lg:col-span-4 space-y-12">
            <Player 
              playback={playback} 
              onTogglePlay={() => setPlayback(prev => prev ? { ...prev, isPlaying: !prev.isPlaying } : null)} 
            />
            
            <ChatSidebar 
              messages={messages} 
              profile={profile} 
              newMessage={newMessage} 
              setNewMessage={setNewMessage} 
              onSendMessage={sendMessage} 
            />
          </div>
        </div>
      </main>
    </div>
  );
}
