export interface Media {
  id: string;
  tmdb_id: number;
  type: 'movie' | 'tv' | 'person';
  title: string;
  overview: string;
  release_date: string;
  rating: number;
  created_at?: string;
}

export interface Image {
  id: string;
  media_id: string;
  type: 'backdrop' | 'poster' | 'logo';
  url: string;
  width: number;
  height: number;
  created_at?: string;
}

export interface TMDBMedia {
  id: number;
  title?: string;
  name?: string;
  overview?: string;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  poster_path?: string;
  backdrop_path?: string;
  profile_path?: string;
}

export interface TMDBImage {
  file_path: string;
  width: number;
  height: number;
  aspect_ratio: number;
}
