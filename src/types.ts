export interface SpotifyTokens {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

export interface UserProfile {
  display_name: string;
  images: { url: string }[];
  id: string;
}

export interface PlaybackState {
  isPlaying: boolean;
  progressMs: number;
  trackUri: string;
  trackName: string;
  artistName: string;
  albumImageUrl: string;
}

export interface ChatMessage {
  id: string;
  user: string;
  text: string;
  timestamp: number;
}
