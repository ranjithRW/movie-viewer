import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetail, buildStreamUrl } from '../services/omdb';
import type { OmdbMovieDetail } from '../services/omdb';
import { ArrowLeft, Play, Star, Clock, Calendar, Film, Loader2, ExternalLink } from 'lucide-react';

export default function MovieDetailPage() {
  const { imdbId } = useParams<{ imdbId: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<OmdbMovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(true);

  useEffect(() => {
    if (!imdbId) return;

    setLoading(true);
    getMovieDetail(imdbId).then((data) => {
      setMovie(data);
      setLoading(false);
    });
  }, [imdbId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <Loader2 className="h-10 w-10 animate-spin text-red-500" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black">
        <Film className="h-16 w-16 text-zinc-700" />
        <p className="text-xl text-zinc-400">Movie not found</p>
        <button
          onClick={() => navigate('/')}
          className="rounded-lg bg-red-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Go Home
        </button>
      </div>
    );
  }

  const streamUrl = buildStreamUrl(movie.imdbID);
  const hasPoster = movie.Poster && movie.Poster !== 'N/A';

  if (playing) {
    return (
      <div className="relative flex min-h-screen flex-col bg-black">
        {/* Top bar */}
        <div className="absolute left-0 right-0 top-0 z-20 flex items-center gap-4 bg-gradient-to-b from-black/80 to-transparent px-4 py-4">
          <button
            onClick={() => setPlaying(false)}
            className="flex items-center gap-2 rounded-lg bg-zinc-900/80 px-4 py-2 text-sm text-white backdrop-blur-sm transition hover:bg-zinc-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <span className="text-sm font-medium text-white">{movie.Title}</span>
        </div>

        {/* Player */}
        <div className="relative flex flex-1 items-center justify-center">
          {iframeLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-red-500" />
                <p className="text-sm text-zinc-400">Loading player...</p>
              </div>
            </div>
          )}
          <iframe
            src={streamUrl}
            className="h-full w-full border-0"
            style={{ minHeight: '100vh' }}
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-forms allow-presentation"
            onLoad={() => setIframeLoading(false)}
            title={movie.Title}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Backdrop */}
      <div className="relative">
        {hasPoster && (
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={movie.Poster}
              alt=""
              className="h-full w-full object-cover opacity-20 blur-sm scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
          </div>
        )}

        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-12 pt-8 sm:flex-row sm:items-end sm:px-6 sm:pb-16 lg:px-8">
          {/* Back button */}
          <button
            onClick={() => navigate('/')}
            className="absolute left-4 top-6 flex items-center gap-2 rounded-lg bg-zinc-900/60 px-4 py-2 text-sm text-white backdrop-blur-sm transition hover:bg-zinc-800 sm:left-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          {/* Poster */}
          <div className="mt-12 flex-shrink-0 sm:mt-0">
            {hasPoster ? (
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="w-40 rounded-lg shadow-2xl shadow-black/50 sm:w-56"
              />
            ) : (
              <div className="flex h-56 w-40 items-center justify-center rounded-lg bg-zinc-900 sm:h-80 sm:w-56">
                <Film className="h-12 w-12 text-zinc-700" />
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {movie.Title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-400">
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <span className="flex items-center gap-1 text-amber-400">
                  <Star className="h-4 w-4 fill-amber-400" />
                  {movie.imdbRating}
                </span>
              )}
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {movie.Runtime}
                </span>
              )}
              {movie.Year && movie.Year !== 'N/A' && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {movie.Year}
                </span>
              )}
            </div>

            {movie.Genre && movie.Genre !== 'N/A' && (
              <div className="flex flex-wrap gap-2">
                {movie.Genre.split(', ').map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-300"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}

            {movie.Plot && movie.Plot !== 'N/A' && (
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {movie.Plot}
              </p>
            )}

            {movie.Director && movie.Director !== 'N/A' && (
              <p className="text-sm text-zinc-500">
                <span className="text-zinc-400">Director:</span> {movie.Director}
              </p>
            )}

            {movie.Actors && movie.Actors !== 'N/A' && (
              <p className="text-sm text-zinc-500">
                <span className="text-zinc-400">Cast:</span> {movie.Actors}
              </p>
            )}

            {/* Action buttons */}
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => setPlaying(true)}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition-all hover:bg-red-700 hover:shadow-red-600/40"
              >
                <Play className="h-5 w-5 fill-white" />
                Play Movie
              </button>
              <a
                href={streamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
              >
                <ExternalLink className="h-4 w-4" />
                Open in New Tab
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
