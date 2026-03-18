import axios from 'axios';

const TMDB_API_KEY = '4137fa1e7ec785478b6ae1066ca2d224';

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  params: { api_key: TMDB_API_KEY },
});

export const tmdbService = {
  getTrending: async (type: 'movie' | 'tv' | 'person' = 'movie', timeWindow: 'day' | 'week' = 'day') => {
    const response = await api.get(`/trending/${type}/${timeWindow}`);
    return response.data.results;
  },
  
  getPopular: async (type: 'movie' | 'tv' | 'person' = 'movie') => {
    const response = await api.get(`/${type}/popular`);
    return response.data.results;
  },

  getNowPlaying: async (type: 'movie' | 'tv' = 'movie') => {
    const response = await api.get(`/${type}/${type === 'movie' ? 'now_playing' : 'on_the_air'}`);
    return response.data.results;
  },

  getDetails: async (type: 'movie' | 'tv' | 'person', id: number) => {
    const response = await api.get(`/${type}/${id}`);
    return response.data;
  },

  getImages: async (type: 'movie' | 'tv' | 'person', id: number) => {
    const response = await api.get(`/${type}/${id}/images`);
    return response.data;
  },

  getCredits: async (type: 'movie' | 'tv', id: number) => {
    const response = await api.get(`/${type}/${id}/credits`);
    return response.data;
  },

  search: async (type: 'movie' | 'tv' | 'person', query: string) => {
    const response = await api.get(`/search/${type}`, { params: { query } });
    return response.data.results;
  },

  multiSearch: async (query: string) => {
    const response = await api.get('/search/multi', { params: { query } });
    return response.data.results;
  },

  getImageUrl: (path: string | null | undefined, size: 'original' | 'w500' | 'w1280' | 'w342' | 'w92' | 'w780' = 'original') => {
    if (!path) return null;
    return `https://image.tmdb.org/t/p/${size}${path}`;
  }
};
