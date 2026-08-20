"use client";

export default function GlobalError() {
  return (
    <html lang="en">
      <body>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px', backgroundColor: '#0a0a0a' }}>
          <h2 style={{ color: '#fff', marginBottom: '16px', fontFamily: 'system-ui' }}>Something went wrong</h2>
          <a href="/" style={{ padding: '12px 24px', backgroundColor: '#c5a028', color: '#fff', border: 'none', borderRadius: '4px', textDecoration: 'none', fontSize: '16px', fontFamily: 'system-ui' }}>
            Go Home
          </a>
        </div>
      </body>
    </html>
  );
}