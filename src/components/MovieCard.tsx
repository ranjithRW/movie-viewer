import { useNavigate } from 'react-router-dom';
import type { OmdbSearchResult } from '../services/omdb';
import { Play } from 'lucide-react';

interface MovieCardProps {
  movie: OmdbSearchResult;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();
  const hasPoster = movie.Poster && movie.Poster !== 'N/A';

  return (
    <div
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
      className="group relative cursor-pointer overflow-hidden rounded-lg bg-zinc-900 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20"
    >
      <div className="aspect-[2/3] w-full overflow-hidden">
        {hasPoster ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="h-full w-full object-cover transition-all duration-500 group-hover:blur-[2px] group-hover:brightness-50"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-zinc-800">
            <span className="text-center text-sm text-zinc-500 px-4">{movie.Title}</span>
          </div>
        )}
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/0 transition-all duration-300 group-hover:bg-black/40">
        <div className="scale-0 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 shadow-lg shadow-red-600/50">
            <Play className="h-6 w-6 text-white fill-white" />
          </div>
        </div>
        <span className="translate-y-4 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Watch Now
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 pt-10">
        <h3 className="text-sm font-semibold text-white line-clamp-2 leading-tight">{movie.Title}</h3>
        <p className="mt-1 text-xs text-zinc-400">{movie.Year}</p>
      </div>
    </div>
  );
}
