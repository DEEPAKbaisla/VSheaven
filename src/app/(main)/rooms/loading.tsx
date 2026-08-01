export default function RoomsLoading() {
  return (
    <main className="relative min-h-screen bg-background">
      <div className="pt-20" />
      <section className="relative bg-base-950 py-24 md:py-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="animate-pulse space-y-4 flex flex-col items-center">
            <div className="h-6 bg-white/5 rounded-full w-40" />
            <div className="h-12 bg-white/5 rounded w-48" />
            <div className="h-5 bg-white/5 rounded w-96" />
          </div>
        </div>
      </section>
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[4/3] bg-white/5 rounded-sm mb-4" />
              <div className="h-6 bg-white/5 rounded w-2/3 mb-2" />
              <div className="h-4 bg-white/5 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
