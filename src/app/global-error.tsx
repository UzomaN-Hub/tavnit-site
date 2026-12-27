'use client';

/** Last resort if the page shell itself fails. Plain markup so it cannot fail in turn. */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'Arial, sans-serif', padding: '4rem 1.5rem', maxWidth: '40rem' }}>
        <h1>Something went wrong.</h1>
        <p>We are sorry. The page could not load. Please reload, or message us on WhatsApp.</p>
        <button
          type="button"
          onClick={reset}
          style={{ padding: '0.75rem 1.25rem', fontSize: '1rem' }}
        >
          Reload
        </button>
      </body>
    </html>
  );
}
