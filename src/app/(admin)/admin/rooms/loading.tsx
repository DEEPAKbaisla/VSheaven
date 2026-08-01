export default function AdminRoomsLoading() {
  return (
    <div className="p-6 md:p-8 animate-pulse">
      <div className="mb-6 space-y-4">
        <div className="h-6 bg-white/5 rounded-full w-20" />
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-8 bg-white/5 rounded w-28" />
            <div className="h-4 bg-white/5 rounded w-24" />
          </div>
          <div className="h-10 bg-white/5 rounded w-28" />
        </div>
      </div>
      <div className="rounded-sm border border-white/5 overflow-hidden">
        <div className="bg-white/[0.04] p-4 border-b border-white/5">
          <div className="grid grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-4 bg-white/5 rounded" />
            ))}
          </div>
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-4 border-b border-white/5">
            <div className="grid grid-cols-5 gap-4">
              <div className="h-4 bg-white/5 rounded w-16" />
              <div className="h-4 bg-white/5 rounded w-24" />
              <div className="h-4 bg-white/5 rounded w-16" />
              <div className="h-4 bg-white/5 rounded w-16" />
              <div className="h-4 bg-white/5 rounded w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
