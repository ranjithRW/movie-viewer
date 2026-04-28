import { useState, useEffect } from 'react';
import { searchMovies } from '../services/omdb';
import { useDebounce } from '../hooks/useDebounce';
import type { OmdbSearchResult } from '../services/omdb';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import { Film } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: CURRENT_YEAR - 1887 }, (_, i) => String(CURRENT_YEAR - i));

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('');
  const [movies, setMovies] = useState<OmdbSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searched, setSearched] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setMovies([]);
      setSearched(false);
      setPage(1);
      setTotalResults(0);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setPage(1);

    searchMovies(debouncedQuery, 1, year || undefined).then(({ movies: results, totalResults: total }) => {
      if (cancelled) return;
      setMovies(results);
      setTotalResults(total);
      setLoading(false);
      setSearched(true);
    });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, year]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setLoadingMore(true);
    searchMovies(debouncedQuery, nextPage, year || undefined).then(({ movies: more }) => {
      setMovies((prev) => [...prev, ...more]);
      setPage(nextPage);
      setLoadingMore(false);
    });
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <div className="relative flex flex-col items-center justify-center overflow-hidden px-4 pb-8 pt-24 sm:pt-32">
        {/* Background gradient orbs */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-red-600/10 blur-[120px]" />
        <div className="pointer-events-none absolute -top-20 left-1/4 h-[300px] w-[400px] rounded-full bg-amber-600/8 blur-[100px]" />

        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <Film className="h-10 w-10 text-red-500" />
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Obito<span className="text-red-500">Stream</span>
            </h1>
          </div>
          <p className="max-w-md text-center text-zinc-400">
            Search thousands of movies and start watching instantly
          </p>

          <SearchBar query={query} onChange={setQuery} />

          <div className="flex items-center gap-3">
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="rounded-lg border border-zinc-700/50 bg-zinc-900/80 px-4 py-2.5 text-sm text-white backdrop-blur-sm transition-all focus:border-red-500/50 focus:outline-none focus:ring-2 focus:ring-red-500/20"
            >
              <option value="">All Years</option>
              {YEARS.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            {year && (
              <button
                onClick={() => setYear('')}
                className="text-xs text-zinc-500 transition-colors hover:text-red-400"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {loading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {!loading && movies.length > 0 && (
          <>
            <p className="mb-6 text-sm text-zinc-500">
              Showing {movies.length} of {totalResults} result{totalResults !== 1 ? 's' : ''} for &ldquo;{debouncedQuery}&rdquo;
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
            {movies.length < totalResults && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="rounded-full border border-zinc-700 bg-zinc-900 px-8 py-2.5 text-sm text-zinc-300 transition-all hover:border-red-500/50 hover:text-white disabled:opacity-50"
                >
                  {loadingMore ? 'Loading...' : `Load More (${totalResults - movies.length} remaining)`}
                </button>
              </div>
            )}
          </>
        )}

        {!loading && searched && movies.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <Film className="h-16 w-16 text-zinc-700" />
            <p className="text-xl font-semibold text-zinc-400">No movies found</p>
            <p className="text-sm text-zinc-600">
              Try a different search term or check the spelling
            </p>
          </div>
        )}

        {!searched && !loading && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-900">
              <Film className="h-10 w-10 text-zinc-600" />
            </div>
            <p className="text-lg text-zinc-500">Start by searching for a movie</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Inception', 'The Dark Knight', 'Interstellar', 'Parasite'].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setQuery(suggestion)}
                  className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-400 transition-all hover:border-red-500/30 hover:text-white"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
