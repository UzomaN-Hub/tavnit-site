// Shared by the browser form and the Cloudflare Worker, so both enforce exactly the same rules.
// Only relative imports in here: the Worker is bundled separately and does not know the "@/" alias.
import { z } from 'zod';
import { allBudgetIds } from '../config/budget';
import { capabilities } from '../config/capabilities';
import { countryNames, heardFromOptions } from '../config/countries';

export const NOT_SURE_CAPABILITY = 'not-sure';
export const capabilityIds = [...capabilities.map((c) => c.slug), NOT_SURE_CAPABILITY] as const;

export const timelines = [
  { value: 'asap', label: 'As soon as possible' },
  { value: '1-3-months', label: 'In 1 to 3 months' },
  { value: '3-6-months', label: 'In 3 to 6 months' },
  { value: 'flexible', label: 'Flexible' },
] as const;

export const DESCRIPTION_MIN = 1;
/** Free text may mention a site or two. More than this is almost always spam or a phishing attempt. */
export const DESCRIPTION_MAX_LINKS = 2;
export const DESCRIPTION_MAX = 3000;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters.`)
    .optional()
    .transform((v) => (v ? v : undefined));

export const utmSchema = z
  .object({
    utm_source: optionalText(120),
    utm_medium: optionalText(120),
    utm_campaign: optionalText(120),
    utm_term: optionalText(120),
    utm_content: optionalText(120),
    landing: optionalText(300),
    referrer: optionalText(300),
  })
  .optional();

export const contactSchema = z.object({
  capabilities: z
    .array(z.enum(capabilityIds))
    .min(1, 'Choose at least one option, or “Not sure yet”.')
    .max(capabilityIds.length),
  description: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ''))
    .pipe(
      z
        .string()
        .min(DESCRIPTION_MIN, 'Tell us a few words about what you need.')
        .max(DESCRIPTION_MAX, `Please keep this under ${DESCRIPTION_MAX} characters.`)
        .refine((v) => (v.match(/(https?:\/\/|www\.)/gi)?.length ?? 0) <= DESCRIPTION_MAX_LINKS, {
          message: 'Please leave out web links for now. We will ask for them when we reply.',
        }),
    ),
  timeline: z.enum(['asap', '1-3-months', '3-6-months', 'flexible'], {
    error: 'Choose a timeline.',
  }),
  currency: z.enum(['NGN', 'USD']),
  budget: z.enum(allBudgetIds as [string, ...string[]], { error: 'Choose a budget range.' }),
  name: z
    .string()
    .trim()
    .min(2, 'Enter your full name.')
    .max(100, 'Please keep this under 100 characters.'),
  email: z
    .string()
    .trim()
    .max(200, 'Please keep this under 200 characters.')
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => v === undefined || z.email().safeParse(v).success, {
      message: 'Enter a valid email address, such as name@company.com.',
    }),
  country: z.enum(countryNames as [string, ...string[]], { error: 'Choose your country.' }),
  phone: z
    .string()
    .trim()
    .min(1, 'Enter a phone or WhatsApp number.')
    .max(25, 'Please keep this under 25 characters.')
    .regex(
      /^\+?[0-9 ()-]{7,20}$/,
      'Enter a number with its country code, for example +234 801 234 5678.',
    ),
  heardFrom: z
    .enum(heardFromOptions.map((o) => o.value) as [string, ...string[]])
    .optional()
    .or(z.literal('').transform(() => undefined)),
  consent: z.literal(true, {
    error: 'Please tick the box so we can contact you about this request.',
  }),
  marketingConsent: z.boolean().optional().default(false),
  /** Lets Meta match the browser event with the server event. */
  eventId: z.string().max(80).optional(),
  /** Honeypot: real people never see or fill this. */
  website: z.string().max(200).optional(),
  turnstileToken: z.string().min(1, 'Verification is missing.').max(2048),
  attribution: utmSchema,
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

/** Flattens a zod error into { fieldName: first message }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
