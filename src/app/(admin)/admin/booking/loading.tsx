export default function BookingLoading() {
  return (
    <div className="p-6 md:p-8 animate-pulse">
      <div className="mb-8 space-y-4">
        <div className="h-6 bg-white/5 rounded-full w-20" />
        <div className="h-8 bg-white/5 rounded w-32" />
        <div className="h-4 bg-white/5 rounded w-48" />
      </div>
      <div className="flex flex-col items-center justify-center py-24 space-y-4">
        <div className="w-20 h-20 rounded-full bg-white/5" />
        <div className="h-5 bg-white/5 rounded w-32" />
        <div className="h-4 bg-white/5 rounded w-64" />
      </div>
    </div>
  );
}
