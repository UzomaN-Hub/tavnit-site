import Link from 'next/link';
import { capabilities } from '@/config/capabilities';
import { legalLinks, navLinks } from '@/config/nav';
import { emailUrl, site, whatsappUrl } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { BackToTop } from './BackToTop';
import { CookieSettingsButton } from './CookieSettingsButton';
import { Container } from './Container';
import { Logo } from './Logo';
import { NavLink } from './NavLink';

const link =
  'inline-flex min-h-9 items-center text-[0.9375rem] text-d-muted underline-offset-4 transition-colors hover:text-d-text hover:underline';
const heading = 'label-mono mb-4 text-d-text/60';

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-d-text">
      <Container>
        <div className="flex flex-col gap-8 border-b border-d-text/15 py-9 md:flex-row md:items-end md:justify-between md:py-11">
          <div>
            <Logo />
            <p className="mt-5 max-w-md text-d-muted">
              A systems architecture and software engineering company. We work remotely with clients
              anywhere.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/start/" tone="dark">
              Start a project
            </Button>
            <Button href={whatsappUrl()} variant="whatsapp" tone="dark">
              WhatsApp or call
            </Button>
            <Button href={emailUrl()} variant="outline" tone="dark">
              Email us
            </Button>
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-8 py-9 sm:grid-cols-2 md:grid-cols-12 md:py-11">
          <nav aria-label="Capabilities" className="sm:col-span-2 md:col-span-4">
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

          <nav aria-label="Company" className="md:col-span-3 md:col-start-6">
            <h2 className={heading}>Company</h2>
            <ul>
              <li>
                <Link href="/" className={link}>
                  Home
                </Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <NavLink href={l.href} className={link}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <Link href="/nigeria/" className={link}>
                  Nigeria
                </Link>
              </li>
              <li>
                <Link href="/start/" className={link}>
                  Start a project
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3 md:col-start-10">
            <h2 className={heading}>Contact</h2>
            <ul>
              <li>
                <a href={whatsappUrl()} className={link} rel="noopener noreferrer" target="_blank">
                  WhatsApp or call
                </a>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="-mt-1 block pb-2 text-sm text-d-muted hover:text-d-text"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={emailUrl()} className={link}>
                  {site.email}
                </a>
              </li>
              {/* CAC number and registered address render here once supplied. */}
            </ul>
            <p className="mt-4 max-w-[16rem] text-sm text-d-muted">
              Replies within 5 minutes, 6am to 10pm WAT.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-d-text/15 py-6 text-sm text-d-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6">
            <p>
              &copy; {new Date().getFullYear()} {site.name}
            </p>
            <BackToTop className={`${link} gap-2`} />
          </div>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-6">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className={link} />
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
