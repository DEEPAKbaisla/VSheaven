export default function HallLoading() {
  return (
    <main className="relative min-h-screen bg-background">
      <div className="pt-20" />
      <div className="animate-pulse">
        <div className="h-[70vh] min-h-[500px] bg-white/5" />
      </div>
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="animate-pulse space-y-6">
            <div className="h-6 bg-white/5 rounded w-32" />
            <div className="h-10 bg-white/5 rounded w-72" />
            <div className="h-4 bg-white/5 rounded w-full" />
            <div className="h-4 bg-white/5 rounded w-3/4" />
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[1, 2, 3].map((i) => (
                <div key={i} className="text-center space-y-2">
                  <div className="h-6 bg-white/5 rounded w-20 mx-auto" />
                  <div className="h-3 bg-white/5 rounded w-24 mx-auto" />
                </div>
              ))}
            </div>
          </div>
          <div className="animate-pulse">
            <div className="aspect-[3/2] bg-white/5 rounded-sm" />
          </div>
        </div>
      </div>
    </main>
  );
}
