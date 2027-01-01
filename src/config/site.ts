// Single source of company facts. Null means not supplied yet; nothing on the site claims it.
export const site = {
  name: 'Tavnit Technologies',
  shortName: 'Tavnit',
  legalName: 'Tavnit Technologies', // update to the name on the CAC certificate once registered
  cacNumber: null, // RC number, add when the company is registered
  address: null, // registered address, add when supplied
  email: 'hello@tavnittech.com',
  privacyEmail: 'hello@tavnittech.com',
  phoneDisplay: '+234 904 522 4918',
  phoneTel: '+2349045224918',
  whatsappNumber: '2349045224918',
  domain: 'tavnittech.com',
  replyTime: '5 minutes', // supplied by Uzoma; confirm wording before publishing
} as const;

export const emailUrl = () => `mailto:${site.email}`;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
