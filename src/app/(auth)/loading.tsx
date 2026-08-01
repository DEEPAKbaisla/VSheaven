export default function AuthLoading() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-muted p-6">
      <div className="w-full max-w-sm space-y-6 animate-pulse">
        <div className="space-y-2">
          <div className="h-8 bg-white/5 rounded w-40" />
          <div className="h-4 bg-white/5 rounded w-64" />
        </div>
        <div className="space-y-4">
          <div className="h-10 bg-white/5 rounded w-full" />
          <div className="h-10 bg-white/5 rounded w-full" />
          <div className="h-10 bg-white/5 rounded w-full" />
        </div>
        <div className="h-10 bg-white/5 rounded w-full" />
        <div className="h-4 bg-white/5 rounded w-48 mx-auto" />
      </div>
    </div>
  );
}
