export default function AdminLoading() {
  return (
    <div className="p-6 md:p-8 animate-pulse">
      <div className="mb-8 space-y-4">
        <div className="h-6 bg-white/5 rounded-full w-36" />
        <div className="h-8 bg-white/5 rounded w-64" />
        <div className="h-4 bg-white/5 rounded w-48" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="p-6 rounded-sm border border-white/5 bg-white/[0.02] space-y-4">
            <div className="flex items-center justify-between">
              <div className="h-4 bg-white/5 rounded w-20" />
              <div className="w-10 h-10 rounded-full bg-white/5" />
            </div>
            <div className="h-8 bg-white/5 rounded w-16" />
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 rounded-sm border border-white/5 bg-white/[0.02] space-y-3">
        <div className="h-5 bg-white/5 rounded w-28" />
        <div className="h-4 bg-white/5 rounded w-48" />
        <div className="h-4 bg-white/5 rounded w-32" />
      </div>
    </div>
  );
}
