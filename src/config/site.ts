// Single source of company facts. Every TODO_ASK_UZOMA must be resolved before release
// (the release gate test fails while any remain in src/).
export const site = {
  name: 'Tavnit Technologies',
  shortName: 'Tavnit',
  legalName: 'TODO_ASK_UZOMA', // registered name as on the CAC certificate
  cacNumber: 'TODO_ASK_UZOMA', // RC number, pending registration
  address: 'TODO_ASK_UZOMA', // registered address
  email: 'TODO_ASK_UZOMA', // must be on the company domain, domain pending
  privacyEmail: 'TODO_ASK_UZOMA',
  phoneDisplay: '+234 904 522 4918',
  phoneTel: '+2349045224918',
  whatsappNumber: '2349045224918',
  domain: 'TODO_ASK_UZOMA',
  replyTime: '5 minutes', // supplied by Uzoma; confirm wording before publishing
} as const;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
