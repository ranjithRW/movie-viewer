export default function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-lg bg-zinc-900">
      <div className="aspect-[2/3] w-full animate-pulse bg-zinc-800" />
      <div className="p-4 space-y-2">
        <div className="h-4 w-3/4 animate-pulse rounded bg-zinc-800" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-zinc-800" />
      </div>
    </div>
  );
}
