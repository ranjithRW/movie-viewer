const OMDB_API_KEY = '4a3b711b';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

export interface OmdbSearchResult {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface OmdbSearchResponse {
  Search?: OmdbSearchResult[];
  totalResults?: string;
  Response: string;
  Error?: string;
}

export interface OmdbMovieDetail {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  imdbRating: string;
  imdbID: string;
  Type: string;
  Response: string;
  Error?: string;
}

export interface SearchMoviesResult {
  movies: OmdbSearchResult[];
  totalResults: number;
}

export async function searchMovies(query: string, page = 1, year?: string): Promise<SearchMoviesResult> {
  if (!query.trim()) return { movies: [], totalResults: 0 };

  const yearParam = year ? `&y=${year}` : '';
  const res = await fetch(
    `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}&type=movie&page=${page}${yearParam}`
  );
  const data: OmdbSearchResponse = await res.json();

  if (data.Response === 'False') return { movies: [], totalResults: 0 };
  return {
    movies: data.Search ?? [],
    totalResults: parseInt(data.totalResults ?? '0', 10),
  };
}

export async function getMovieDetail(imdbId: string): Promise<OmdbMovieDetail | null> {
  const res = await fetch(
    `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&i=${encodeURIComponent(imdbId)}&plot=full`
  );
  const data: OmdbMovieDetail = await res.json();

  if (data.Response === 'False') return null;
  return data;
}

export function buildStreamUrl(imdbId: string): string {
  return `https://www.playimdb.com/title/${imdbId}/`;
}
