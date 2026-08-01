export default function AddRoomLoading() {
  return (
    <div className="p-6 md:p-8 animate-pulse">
      <div className="mb-8 space-y-4">
        <div className="h-4 bg-white/5 rounded w-32" />
        <div className="h-8 bg-white/5 rounded w-48" />
        <div className="h-4 bg-white/5 rounded w-72" />
      </div>
      <div className="space-y-5 max-w-2xl">
        <div className="h-10 bg-white/5 rounded w-full" />
        <div className="h-10 bg-white/5 rounded w-full" />
        <div className="h-10 bg-white/5 rounded w-full" />
        <div className="h-24 bg-white/5 rounded w-full" />
        <div className="h-10 bg-white/5 rounded w-32" />
      </div>
    </div>
  );
}
