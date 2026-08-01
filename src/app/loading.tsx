export default function HomeLoading() {
  return (
    <main className="relative min-h-screen bg-background">
      <div className="animate-pulse">
        {/* Hero skeleton */}
        <div className="h-[80vh] bg-white/[0.02] flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="h-6 bg-white/5 rounded-full w-40 mx-auto" />
            <div className="h-16 bg-white/5 rounded w-80 mx-auto" />
            <div className="h-5 bg-white/5 rounded w-64 mx-auto" />
          </div>
        </div>

        {/* Highlights skeleton */}
        <section className="bg-base-950 py-20 md:py-28">
          <div className="container mx-auto px-6">
            <div className="text-center mb-14 space-y-4">
              <div className="h-4 bg-white/5 rounded w-24 mx-auto" />
              <div className="h-10 bg-white/5 rounded w-72 mx-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="p-8 rounded-lg border border-white/5 bg-white/[0.02] space-y-4">
                  <div className="w-14 h-14 rounded-full bg-white/5" />
                  <div className="h-5 bg-white/5 rounded w-2/3" />
                  <div className="h-4 bg-white/5 rounded w-full" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Room carousel skeleton */}
        <section className="bg-background py-20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-sm border border-white/5 bg-white/[0.02] overflow-hidden">
                  <div className="aspect-[4/3] bg-white/5" />
                  <div className="p-4 space-y-2">
                    <div className="h-5 bg-white/5 rounded w-2/3" />
                    <div className="h-4 bg-white/5 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
