import Link from 'next/link';
export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-32">
      <h1 className="font-display text-5xl" style={{ fontWeight: 750 }}>
        Page not found.
      </h1>
      <p className="mt-4" style={{ color: 'var(--muted)' }}>
        The page you asked for does not exist.
      </p>
      <p className="mt-8">
        <Link
          href="/"
          className="underline underline-offset-4 decoration-[1.5px]"
          style={{ color: 'var(--accent)' }}
        >
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
