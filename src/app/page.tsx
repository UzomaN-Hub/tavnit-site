export default function ComingSoon() {
  return (
    <main
      id="main"
      className="flex min-h-screen flex-col justify-center px-6 py-24"
      style={{ background: '#151517', color: 'var(--d-text)' }}
    >
      <div className="mx-auto w-full max-w-5xl">
        <h1
          className="font-display text-[clamp(44px,9vw,96px)] leading-[0.98] tracking-[-0.03em]"
          style={{ fontWeight: 750 }}
        >
          Tavnit Technologies.
        </h1>
        <p className="mt-6 max-w-xl text-lg" style={{ color: 'var(--d-muted)' }}>
          Our new site is on its way.
        </p>
        <p className="mt-10 text-base">
          {/* TODO_ASK_UZOMA: contact email */}
          <span style={{ color: 'var(--d-muted)' }}>
            Contact details will be published at launch.
          </span>
        </p>
      </div>
    </main>
  );
}
