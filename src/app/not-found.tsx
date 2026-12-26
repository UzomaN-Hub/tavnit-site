import Link from 'next/link';
import { SiteShell } from '@/components/layout/SiteShell';
import { Container } from '@/components/layout/Container';

export default function NotFound() {
  return (
    <SiteShell>
      <Container className="py-28 md:py-40">
        <h1 className="h1">Page not found.</h1>
        <p className="lead mt-6 max-w-xl text-muted">
          The page you asked for does not exist or has moved.
        </p>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
          {[
            ['/', 'Home'],
            ['/capabilities/', 'Capabilities'],
            ['/start/', 'Start a project'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link
                href={href as string}
                className="inline-flex min-h-11 items-center underline decoration-[1.5px] underline-offset-4 hover:decoration-[3px]"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </SiteShell>
  );
}
