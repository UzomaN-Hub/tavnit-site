import { budgetLabel } from '../../src/config/budget';
import { capabilities } from '../../src/config/capabilities';
import { timelines, type ContactData } from '../../src/lib/contact-schema';

/** Every piece of user input goes through this before it reaches HTML. */
export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/** Header values must never contain line breaks (header injection). */
export function oneLine(value: string, max = 150): string {
  return value.replace(/[\r\n]+/g, ' ').slice(0, max);
}

function capabilityNames(ids: readonly string[]): string[] {
  return ids.map((id) =>
    id === 'not-sure' ? 'Not sure yet' : (capabilities.find((c) => c.slug === id)?.title ?? id),
  );
}

type Row = [label: string, value: string | undefined];

function rows(d: ContactData): Row[] {
  const a = d.attribution;
  return [
    ['Name', d.name],
    ['Email', d.email],
    ['Company', d.company],
    ['Country', d.country],
    ['Phone or WhatsApp', d.phone],
    ['Needs', capabilityNames(d.capabilities).join(', ')],
    ['Timeline', timelines.find((t) => t.value === d.timeline)?.label ?? d.timeline],
    ['Budget', `${budgetLabel(d.budget)} (${d.currency})`],
    ['Existing site or app', d.link],
    ['Heard about us', d.heardFrom],
    ['Source', a?.utm_source],
    ['Medium', a?.utm_medium],
    ['Campaign', a?.utm_campaign],
    ['Landing page', a?.landing],
    ['Referrer', a?.referrer],
  ];
}

export function notificationEmail(d: ContactData) {
  const present = rows(d).filter((r): r is [string, string] => Boolean(r[1]));
  const text = [
    ...present.map(([k, v]) => `${k}: ${v}`),
    '',
    'Project description:',
    d.description,
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222226">
<h2 style="font-size:18px;margin:0 0 12px">New project enquiry</h2>
<table style="border-collapse:collapse">${present
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#57554f;vertical-align:top">${escapeHtml(k)}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
    )
    .join('')}</table>
<h3 style="font-size:15px;margin:20px 0 6px">Project description</h3>
<p style="white-space:pre-wrap;margin:0">${escapeHtml(d.description)}</p>
</div>`;
  return { subject: oneLine(`New project enquiry from ${d.name}`), text, html };
}

export function confirmationEmail(d: ContactData, replyTime: string) {
  const first = d.name.split(' ')[0] ?? d.name;
  const needs = capabilityNames(d.capabilities).join(', ');
  const text = [
    `Hello ${first},`,
    '',
    'Thank you for getting in touch with Tavnit Technologies. We have your request and a person will read it.',
    '',
    `You asked about: ${needs}`,
    '',
    `What happens next: we reply within ${replyTime}, between 6am and 10pm WAT. Messages sent overnight are answered first thing in the morning. We will ask any questions we need answered and suggest a plan.`,
    '',
    'You can reply to this email at any time to add details.',
    '',
    'Tavnit Technologies',
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222226;max-width:560px">
<p>Hello ${escapeHtml(first)},</p>
<p>Thank you for getting in touch with Tavnit Technologies. We have your request and a person will read it.</p>
<p><strong>You asked about:</strong> ${escapeHtml(needs)}</p>
<p><strong>What happens next:</strong> we reply within ${escapeHtml(replyTime)}, between 6am and 10pm WAT. Messages sent overnight are answered first thing in the morning. We will ask any questions we need answered and suggest a plan.</p>
<p>You can reply to this email at any time to add details.</p>
<p>Tavnit Technologies</p>
</div>`;
  return { subject: 'We have your request | Tavnit Technologies', text, html };
}
