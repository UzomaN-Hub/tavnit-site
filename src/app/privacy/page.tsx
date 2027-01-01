import type { Metadata } from 'next';
import { LegalDoc } from '@/components/pages/LegalDoc';
import { emailUrl, site, whatsappUrl } from '@/config/site';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta({
  title: 'Privacy Policy | Tavnit Technologies',
  description:
    'How Tavnit Technologies collects, uses and protects the information you share when you contact us or visit this website.',
  path: '/privacy/',
});

// When the company is registered: add the registered legal name, CAC number, registered address and a privacy email
// address to the first section once supplied, and have a lawyer review this policy before launch.

const link = 'link';

export default function PrivacyPage() {
  return (
    <LegalDoc
      path="/privacy/"
      name="Privacy"
      heading="Privacy Policy."
      intro="This policy explains what information Tavnit Technologies collects, why we collect it, who sees it and the choices you have. We keep it short and plain."
      updated="27 December 2026"
      sections={[
        {
          title: 'Who we are',
          body: (
            <>
              <p>
                {site.name} (&ldquo;we&rdquo;) is a systems architecture and software engineering
                company. We decide how the information described here is used, so we are the
                controller of it under the Nigeria Data Protection Act 2023 and, for visitors in the
                United Kingdom and European Union, the GDPR.
              </p>
              <p>
                You can reach us by email at{' '}
                <a className={link} href={emailUrl()}>
                  {site.email}
                </a>
                , by phone on{' '}
                <a className={link} href={`tel:${site.phoneTel}`}>
                  {site.phoneDisplay}
                </a>{' '}
                or on{' '}
                <a className={link} href={whatsappUrl()}>
                  WhatsApp
                </a>
                . Use any of them to ask a privacy question or to use any of your rights below.
              </p>
            </>
          ),
        },
        {
          title: 'What we collect',
          body: (
            <>
              <p>
                When you send a project request we collect the details you type into the form: your
                name, email address, phone number, country, a description of what you need, a
                timeline and a budget range. How you heard about us is optional.
              </p>
              <p>
                We also record where your visit came from: the campaign tags in the link you
                followed, the first page you landed on and the website that referred you. This tells
                us which advertising and pages bring useful enquiries.
              </p>
              <p>
                Our spam check looks at your browser to tell people from automated programs. If you
                accept optional cookies, Google and Meta also receive information about how you use
                the site, as the Cookies page describes.
              </p>
            </>
          ),
        },
        {
          title: 'Why we use it, and our legal basis',
          body: (
            <>
              <p>
                We use your form details to reply to you and to prepare a proposal. This is needed
                to respond to your request and is in our legitimate interest as a business.
              </p>
              <p>
                We use analytics and advertising data only if you agree to those cookies. You can
                withdraw that agreement at any time from Cookie settings in the footer.
              </p>
              <p>
                We do not sell your information, and we do not use it to make automated decisions
                about you.
              </p>
            </>
          ),
        },
        {
          title: 'Who receives your information',
          body: (
            <>
              <p>
                We use a small number of providers to run the site and handle your request. Each
                processes information only to provide its service to us.
              </p>
              <ul className="list-disc pl-5">
                <li>
                  Our hosting, spam protection and email delivery providers, who keep the website
                  running and deliver the messages we receive and send.
                </li>
                <li>
                  Google receives analytics and advertising data if you accept analytics or
                  marketing cookies.
                </li>
                <li>
                  Meta receives advertising data if you accept marketing cookies, including an
                  encrypted form of your email address if you send us a request.
                </li>
              </ul>
              <p>
                Some of these providers process information outside Nigeria. Where that happens we
                rely on their published safeguards for international transfers.
              </p>
            </>
          ),
        },
        {
          title: 'How long we keep it',
          body: (
            <p>
              We keep enquiries in our inbox for up to 24 months, unless a project starts, in which
              case the information becomes part of the project record. If you ask us to delete your
              information we do so within 30 days.
            </p>
          ),
        },
        {
          title: 'Your rights',
          body: (
            <>
              <p>
                You can ask us to show you the information we hold about you, correct it, delete it,
                restrict how we use it, or stop using it for a purpose you object to. You can also
                withdraw consent for cookies at any time.
              </p>
              <p>
                If you are unhappy with how we handled your information, you can complain to us
                first. You also have the right to complain to the Nigeria Data Protection Commission
                or, if you are in the United Kingdom or European Union, to your local data
                protection authority.
              </p>
            </>
          ),
        },
        {
          title: 'Security',
          body: (
            <p>
              The site is served over an encrypted connection, form submissions are checked and
              limited to prevent abuse, and secret keys are never stored in the website code. No
              system is perfectly secure, so we collect only what we need.
            </p>
          ),
        },
        {
          title: 'Changes to this policy',
          body: (
            <p>
              If we change this policy we will update the date at the top of this page. For
              significant changes we will say so on the site.
            </p>
          ),
        },
      ]}
    />
  );
}
