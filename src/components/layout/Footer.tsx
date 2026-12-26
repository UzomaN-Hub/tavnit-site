import Link from 'next/link';
import { capabilities } from '@/config/capabilities';
import { legalLinks, navLinks } from '@/config/nav';
import { site, whatsappUrl } from '@/config/site';
import { Container } from './Container';

const link =
  'inline-flex min-h-11 items-center text-d-muted underline-offset-4 hover:text-d-text hover:underline';
const heading = 'label-mono mb-3 text-d-muted';

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-d-text">
      <Container className="py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-bold tracking-tight">{site.name}</p>
            <p className="mt-4 max-w-sm text-d-muted">
              A systems architecture and software engineering company.
            </p>
          </div>

          <nav aria-label="Capabilities" className="md:col-span-3">
            <h2 className={heading}>Capabilities</h2>
            <ul>
              {capabilities.map((c) => (
                <li key={c.slug}>
                  <Link href={`/capabilities/${c.slug}/`} className={link}>
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-10 md:col-span-4">
            <nav aria-label="Company">
              <h2 className={heading}>Company</h2>
              <ul>
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/start/" className={link}>
                    Start a project
                  </Link>
                </li>
              </ul>
            </nav>
            <div>
              <h2 className={heading}>Contact</h2>
              <ul>
                <li>
                  <a href={`tel:${site.phoneTel}`} className={link}>
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl()}
                    className={link}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    WhatsApp
                  </a>
                </li>
                {/* TODO_ASK_UZOMA: email, CAC number and registered address render here once supplied. */}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-d-muted/30 pt-8 text-sm text-d-muted md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-6">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
