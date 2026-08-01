"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{"margin":"0","minHeight":"100vh","display":"flex","alignItems":"center","justifyContent":"center","background":"#121212","color":"#fff","fontFamily":"Inter, sans-serif"}}>
        <div style={{"textAlign":"center","padding":"2rem"}}>
          <h2 style={{"fontSize":"1.5rem","marginBottom":"1rem","fontFamily":"serif"}}>Something went wrong</h2>
          <button onClick={() => reset()} style={{"padding":"0.75rem 2rem","background":"#C5A028","color":"#fff","border":"none","borderRadius":"4px","cursor":"pointer","fontSize":"0.875rem","letterSpacing":"0.1em","textTransform":"uppercase"}}>
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}

