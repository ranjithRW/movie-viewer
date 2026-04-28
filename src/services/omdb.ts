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

export async function searchMovies(query: string): Promise<OmdbSearchResult[]> {
  if (!query.trim()) return [];

  const res = await fetch(
    `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}&type=movie`
  );
  const data: OmdbSearchResponse = await res.json();

  if (data.Response === 'False') return [];
  return data.Search ?? [];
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
