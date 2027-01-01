import type { Metadata } from 'next';
import { LegalDoc } from '@/components/pages/LegalDoc';
import { site } from '@/config/site';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta({
  title: 'Terms of Use | Tavnit Technologies',
  description:
    'The terms for using the Tavnit Technologies website. Project work is governed by a separate written agreement.',
  path: '/terms/',
});

// When the company is registered: add the registered legal name. The governing law and wording were cleared by the lawyer.

export default function TermsPage() {
  return (
    <LegalDoc
      path="/terms/"
      name="Terms"
      heading="Terms of Use."
      intro="These terms cover your use of this website. Project work is covered by a separate written agreement between you and us."
      updated="27 December 2026"
      sections={[
        {
          title: 'Using this website',
          body: (
            <p>
              You may browse this site and send us a project request. Please do not misuse it: do
              not try to break or overload it, send false or abusive requests, or use automated
              tools to collect its content.
            </p>
          ),
        },
        {
          title: 'Information on this site',
          body: (
            <p>
              We take care to keep the information here accurate, but it is a general description of
              what {site.name} does. It is not a quote, an offer or professional advice. Any work we
              do for you is agreed in writing before it begins.
            </p>
          ),
        },
        {
          title: 'Project agreements',
          body: (
            <p>
              When we work together, the written agreement sets out the scope, timing, fees,
              ownership of the finished work and how changes are handled. If it differs from these
              terms, the agreement applies to the project.
            </p>
          ),
        },
        {
          title: 'Our content',
          body: (
            <p>
              The text, design, images and code of this website belong to {site.name} or its
              licensors. You may view and share pages for ordinary, non-commercial purposes, but you
              may not copy or reuse them without our written permission.
            </p>
          ),
        },
        {
          title: 'Links to other sites',
          body: (
            <p>
              This site may link to websites run by others, such as WhatsApp. We do not control them
              and are not responsible for their content or privacy practices.
            </p>
          ),
        },
        {
          title: 'Liability',
          body: (
            <p>
              To the extent the law allows, we are not liable for loss arising from your use of this
              website or from relying on its general information. Nothing here limits any right you
              have that cannot be limited by law.
            </p>
          ),
        },
        {
          title: 'Governing law',
          body: (
            <p>
              These terms are governed by the laws of the Federal Republic of Nigeria, and the
              courts of Nigeria can hear any dispute about them.
            </p>
          ),
        },
        {
          title: 'Changes',
          body: (
            <p>
              We may update these terms. The date at the top shows when they last changed, and
              continued use of the site means you accept the current version.
            </p>
          ),
        },
      ]}
    />
  );
}
