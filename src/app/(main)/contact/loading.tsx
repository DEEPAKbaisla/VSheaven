export default function ContactLoading() {
  return (
    <main className="relative min-h-screen bg-background">
      <div className="pt-20" />
      <section className="relative bg-base-950 py-24 md:py-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="animate-pulse space-y-4 flex flex-col items-center">
            <div className="h-6 bg-white/5 rounded-full w-32" />
            <div className="h-12 bg-white/5 rounded w-64" />
            <div className="h-5 bg-white/5 rounded w-80" />
          </div>
        </div>
      </section>
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="animate-pulse space-y-6">
            <div className="h-6 bg-white/5 rounded w-40" />
            <div className="h-8 bg-white/5 rounded w-56" />
            <div className="h-4 bg-white/5 rounded w-full" />
            <div className="h-4 bg-white/5 rounded w-3/4" />
            <div className="space-y-4 mt-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5" />
                  <div className="space-y-2">
                    <div className="h-4 bg-white/5 rounded w-20" />
                    <div className="h-3 bg-white/5 rounded w-32" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="animate-pulse space-y-5">
            <div className="h-6 bg-white/5 rounded w-32" />
            <div className="h-12 bg-white/5 rounded w-full" />
            <div className="h-12 bg-white/5 rounded w-full" />
            <div className="h-12 bg-white/5 rounded w-full" />
            <div className="h-24 bg-white/5 rounded w-full" />
            <div className="h-12 bg-white/5 rounded w-full" />
          </div>
        </div>
      </div>
    </main>
  );
}
