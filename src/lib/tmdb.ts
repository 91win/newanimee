const TMDB_API_KEY = "d4e9f98b09f5614b4ca88fab5e85e395";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export interface Anime {
  id: number;
  name: string;
  title?: string;
  poster_path: string;
  backdrop_path: string;
  overview: string;
  vote_average: number;
  first_air_date?: string;
  release_date?: string;
  genre_ids: number[];
}

export interface Episode {
  id: number;
  name: string;
  episode_number: number;
  season_number: number;
  still_path: string;
  overview: string;
}

export const POPULAR_ANIME_IDS = [
  31911, 1429, 42509, 46298, 57041, 37854, 30991, 13916, 30984, 46260,
  12609, 85937, 120089, 95479, 65930, 890, 63926, 114410, 45790, 30981,
  31724, 88803, 60863, 73223, 86031, 83097, 65942, 82684, 83095, 88046,
  45782, 60808, 42916, 64710, 42410, 50712, 85991, 62104, 65249, 24835
];

export const ANIME_MOVIE_IDS = [
  129, 372058, 128, 378064, 4935, 8392, 12477, 149, 16859, 12429,
  149871, 568160, 110420, 10494, 33320, 4977, 149870, 10515, 81, 28874,
  782054, 1148677, 955666, 163772
];

export const ANIME_GENRES = [
  { id: 16, name: "Animation", tmdbId: 31911 },
  { id: 10759, name: "Action & Adventure", tmdbId: 1429 },
  { id: 10765, name: "Sci-Fi & Fantasy", tmdbId: 42509 },
  { id: 35, name: "Comedy", tmdbId: 46298 },
  { id: 18, name: "Drama", tmdbId: 65249 },
  { id: 10751, name: "Family", tmdbId: 8392 },
  { id: 9648, name: "Mystery", tmdbId: 13916 },
  { id: 10749, name: "Romance", tmdbId: 42916 },
];

export const getImageUrl = (path: string, size: "w500" | "w780" | "original" = "w500") => {
  if (!path) return "/placeholder.svg";
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
};

export const fetchAnimeDetails = async (id: number, type: "tv" | "movie" = "tv") => {
  const response = await fetch(
    `${TMDB_BASE_URL}/${type}/${id}?api_key=${TMDB_API_KEY}&append_to_response=videos,credits`
  );
  return response.json();
};

export const fetchAnimeEpisodes = async (id: number, season: number = 1) => {
  const response = await fetch(
    `${TMDB_BASE_URL}/tv/${id}/season/${season}?api_key=${TMDB_API_KEY}`
  );
  return response.json();
};

export const fetchMultipleAnime = async (ids: number[], type: "tv" | "movie" = "tv") => {
  const promises = ids.map((id) => fetchAnimeDetails(id, type));
  return Promise.all(promises);
};

export const searchAnime = async (query: string) => {
  const response = await fetch(
    `${TMDB_BASE_URL}/search/tv?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query: string) => {
  const response = await fetch(
    `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.results;
};

export const fetchAnimeByGenre = async (genreId: number) => {
  const response = await fetch(
    `${TMDB_BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&with_genres=${genreId}&sort_by=popularity.desc`
  );
  const data = await response.json();
  return data.results;
};
