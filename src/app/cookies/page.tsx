import type { Metadata } from 'next';
import { CookieSettingsButton } from '@/components/layout/CookieSettingsButton';
import { LegalDoc } from '@/components/pages/LegalDoc';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta({
  title: 'Cookie Policy | Tavnit Technologies',
  description:
    'The cookies and similar storage used on the Tavnit Technologies website, what each one does and how to change your choice.',
  path: '/cookies/',
});

const rows = [
  [
    'Your cookie choice',
    'Necessary',
    'Remembers what you chose so we do not ask again for a while.',
    '30 days',
  ],
  [
    'Currency choice',
    'Necessary',
    'Remembers NGN or USD in the project form.',
    'Until you clear it',
  ],
  [
    'Form draft and visit details',
    'Necessary',
    'Keeps your answers while you complete the form, and the campaign details of your visit.',
    'This visit only',
  ],
  [
    'Spam check',
    'Necessary',
    'Tells people from automated programs on the project form.',
    'Set by our spam-check provider',
  ],
  [
    '_ga and _ga_ cookies (Google Analytics)',
    'Analytics',
    'Counts visits and shows which pages are useful.',
    'Up to two years',
  ],
  [
    '_gcl_ cookies (Google Ads)',
    'Marketing',
    'Measures whether an advertisement led to an enquiry.',
    'Up to three months',
  ],
  [
    '_fbp cookie (Meta Pixel)',
    'Marketing',
    'Measures whether an advertisement led to an enquiry.',
    'Up to three months',
  ],
] as const;

export default function CookiesPage() {
  return (
    <LegalDoc
      path="/cookies/"
      name="Cookies"
      heading="Cookie Policy."
      intro="Cookies are small pieces of information a website stores in your browser. We use as few as we can, and nothing optional runs until you say yes."
      updated="27 December 2026"
      sections={[
        {
          title: 'Your choice',
          body: (
            <>
              <p>
                The first time you visit, a banner lets you accept all, reject all or manage your
                settings. Rejecting is as easy as accepting. Analytics and marketing cookies stay
                off until you agree.
              </p>
              <p>
                <CookieSettingsButton className="link" />
              </p>
            </>
          ),
        },
        {
          title: 'What we use',
          body: (
            <div
              className="overflow-x-auto"
              role="region"
              aria-label="Cookies and storage table"
              tabIndex={0}
            >
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                <caption className="sr-only">Cookies and storage used on this website</caption>
                <thead>
                  <tr className="border-b border-line-strong text-ink">
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      Name
                    </th>
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      Type
                    </th>
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      What it does
                    </th>
                    <th scope="col" className="py-2 font-semibold">
                      Lasts
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([name, type, what, lasts]) => (
                    <tr key={name} className="border-b border-line align-top">
                      <th scope="row" className="py-3 pr-4 font-medium text-ink">
                        {name}
                      </th>
                      <td className="py-3 pr-4">{type}</td>
                      <td className="py-3 pr-4">{what}</td>
                      <td className="py-3">{lasts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          title: 'Third parties',
          body: (
            <p>
              Google and Meta set their own cookies once you accept marketing or analytics. Their
              policies explain how they use the information. You can also block cookies in your
              browser settings, although the project form needs its spam check to work.
            </p>
          ),
        },
      ]}
    />
  );
}
