import axios from 'axios';

export const spotifyApi = axios.create({
  baseURL: 'https://api.spotify.com/v1',
});

export const setSpotifyToken = (token: string) => {
  spotifyApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

export const getSpotifyProfile = async () => {
  const response = await spotifyApi.get('/me');
  return response.data;
};

export const searchSpotify = async (query: string, type: string = 'track,album') => {
  const response = await spotifyApi.get('/search', {
    params: { q: query, type, limit: 10 },
  });
  return response.data;
};

export const getAudiobooks = async () => {
  // Spotify has a specific endpoint for audiobooks in some markets
  // Fallback to searching for audiobooks or spoken word
  const response = await spotifyApi.get('/search', {
    params: { q: 'audiobook', type: 'show', limit: 10 },
  });
  return response.data;
};
