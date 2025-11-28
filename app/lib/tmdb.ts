import {
  Movie,
  MovieDetails,
  TMDBResponse,
  Genre,
  CreditsResponse,
  VideosResponse,
} from "../types/tmdb";

const API_KEY = process.env.TMDB_API_KEY;
const BASE_URL =
  process.env.TMDB_API_BASE_URL || "https://api.themoviedb.org/3";
const IMAGE_BASE_URL =
  process.env.TMDB_IMAGE_BASE_URL || "https://image.tmdb.org/t/p";

// Helper function to build fetch options
const getFetchOptions = (): RequestInit => ({
  headers: {
    "Content-Type": "application/json",
  },
  next: {
    revalidate: 3600, // Cache for 1 hour
  },
});

// Helper function to build URL with API key
const buildUrl = (
  endpoint: string,
  params?: Record<string, string | number>
): string => {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append("api_key", API_KEY || "");

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });
  }

  return url.toString();
};

// Generic fetch function with error handling
async function fetchFromTMDB<T>(
  endpoint: string,
  params?: Record<string, string | number>
): Promise<T> {
  try {
    const url = buildUrl(endpoint, params);
    const response = await fetch(url, getFetchOptions());

    if (!response.ok) {
      throw new Error(
        `TMDB API Error: ${response.status} ${response.statusText}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching from TMDB:", error);
    throw error;
  }
}

// ==================== MOVIES ==================== //

// Get all movies (from discover endpoint)
export interface DiscoverMoviesParams {
  page?: number;
  sort_by?: string;
  with_genres?: string;
  primary_release_year?: number;
  "vote_average.gte"?: number;
}

export async function discoverMovies(
  params?: DiscoverMoviesParams
): Promise<TMDBResponse<Movie>> {
  const queryParams: Record<string, string | number> = {};

  if (params) {
    if (params.page) queryParams.page = params.page;
    if (params.sort_by) queryParams.sort_by = params.sort_by;
    if (params.with_genres) queryParams.with_genres = params.with_genres;
    if (params.primary_release_year)
      queryParams.primary_release_year = params.primary_release_year;
    if (params["vote_average.gte"])
      queryParams["vote_average.gte"] = params["vote_average.gte"];
  }

  return fetchFromTMDB<TMDBResponse<Movie>>("/discover/movie", queryParams);
}

// Get trending movies
export async function getTrendingMovies(
  timeWindow: "day" | "week" = "week"
): Promise<TMDBResponse<Movie>> {
  return fetchFromTMDB<TMDBResponse<Movie>>(`/trending/movie/${timeWindow}`);
}

// Get popular movies

export interface PopularMoviesParams {
  page?: number;
}
export async function getPopularMovies(
  params?: PopularMoviesParams
): Promise<TMDBResponse<Movie>> {
  const queryParams: Record<string, string | number> = {};

  if (params) {
    if (params.page) queryParams.page = params.page;
  }
  return fetchFromTMDB<TMDBResponse<Movie>>("/movie/popular", queryParams);
}

// Get top rated movies
export async function getTopRatedMovies(
  page: number = 1
): Promise<TMDBResponse<Movie>> {
  return fetchFromTMDB<TMDBResponse<Movie>>("/movie/top_rated", { page });
}

// Get now playing movies
export async function getNowPlayingMovies(
  page: number = 1
): Promise<TMDBResponse<Movie>> {
  return fetchFromTMDB<TMDBResponse<Movie>>("/movie/now_playing", { page });
}

// Get upcoming movies
export async function getUpcomingMovies(
  page: number = 1
): Promise<TMDBResponse<Movie>> {
  return fetchFromTMDB<TMDBResponse<Movie>>("/movie/upcoming", { page });
}

// Get movie details
export async function getMovieDetails(movieId: number): Promise<MovieDetails> {
  const res = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch movie details");
  }

  return res.json();
}

// Get one featured movie
export async function getFeaturedMovie(): Promise<MovieDetails> {
  const movieId = 803796;
  return getMovieDetails(movieId);
}

// Get multiple featured movies
export async function getFeaturedMovies(): Promise<MovieDetails[]> {
  const movieIds = [329, 157336, 1892, 803796, 945961];

  const movies = await Promise.all(movieIds.map((id) => getMovieDetails(id)));

  return movies;
}

// Get movie credits
export async function getMovieCredits(
  movieId: number
): Promise<CreditsResponse> {
  return fetchFromTMDB<CreditsResponse>(`/movie/${movieId}/credits`);
}

// Get movie videos
export async function getMovieVideos(movieId: number): Promise<VideosResponse> {
  return fetchFromTMDB<VideosResponse>(`/movie/${movieId}/videos`);
}

// Get similar movies
export async function getSimilarMovies(
  movieId: number,
  page: number = 1
): Promise<TMDBResponse<Movie>> {
  return fetchFromTMDB<TMDBResponse<Movie>>(`/movie/${movieId}/similar`, {
    page,
  });
}

// Get movie recommendations
export async function getMovieRecommendations(
  movieId: number,
  page: number = 1
): Promise<TMDBResponse<Movie>> {
  return fetchFromTMDB<TMDBResponse<Movie>>(
    `/movie/${movieId}/recommendations`,
    { page }
  );
}

// Get movies by genre
export async function getMoviesByGenre(
  genreId: number,
  page: number = 1
): Promise<TMDBResponse<Movie>> {
  return fetchFromTMDB<TMDBResponse<Movie>>("/discover/movie", {
    with_genres: genreId,
    page,
    sort_by: "popularity.desc",
  });
}

// ==================== GENRES ==================== //

// Get movie genres
export async function getMovieGenres(): Promise<{ genres: Genre[] }> {
  return fetchFromTMDB<{ genres: Genre[] }>("/genre/movie/list");
}

// Get TV genres
export async function getTVGenres(): Promise<{ genres: Genre[] }> {
  return fetchFromTMDB<{ genres: Genre[] }>("/genre/tv/list");
}

// ==================== SEARCH ==================== //

// Search for movies
export async function searchMovies(query: string, page: number = 1) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}&page=${page}`,
    { next: { revalidate: 3600 } }
  );

  if (!response.ok) {
    throw new Error("Failed to search movies");
  }

  return response.json();
}

// ==================== IMAGE HELPERS ==================== //

export const getImageUrl = (
  path: string | null,
  size: string = "original"
): string => {
  if (!path) return "/placeholder.png";
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const getPosterUrl = (
  path: string | null,
  size: "w92" | "w154" | "w185" | "w342" | "w500" | "w780" | "original" = "w500"
): string => {
  return getImageUrl(path, size);
};

export const getBackdropUrl = (
  path: string | null,
  size: "w300" | "w780" | "w1280" | "original" = "original"
): string => {
  return getImageUrl(path, size);
};

export function getProfileUrl(
  path: string | null,
  size: "w185" | "h632" | "original" = "w185"
): string {
  if (!path) return "/placeholder.png";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
