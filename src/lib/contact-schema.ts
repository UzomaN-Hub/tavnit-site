// Shared by the browser form and the Cloudflare Worker, so both enforce exactly the same rules.
// Only relative imports in here: the Worker is bundled separately and does not know the "@/" alias.
import { z } from 'zod';
import { allBudgetIds } from '../config/budget';
import { capabilities } from '../config/capabilities';

export const NOT_SURE_CAPABILITY = 'not-sure';
export const capabilityIds = [...capabilities.map((c) => c.slug), NOT_SURE_CAPABILITY] as const;

export const timelines = [
  { value: 'asap', label: 'As soon as possible' },
  { value: '1-3-months', label: 'In 1 to 3 months' },
  { value: '3-6-months', label: 'In 3 to 6 months' },
  { value: 'flexible', label: 'Flexible' },
] as const;

export const DESCRIPTION_MIN = 30;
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
    .min(
      DESCRIPTION_MIN,
      `Please describe what you need in at least ${DESCRIPTION_MIN} characters.`,
    )
    .max(DESCRIPTION_MAX, `Please keep this under ${DESCRIPTION_MAX} characters.`),
  timeline: z.enum(['asap', '1-3-months', '3-6-months', 'flexible'], {
    error: 'Choose a timeline.',
  }),
  link: z
    .string()
    .trim()
    .max(300, 'Please keep this under 300 characters.')
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => v === undefined || /^https?:\/\/\S+\.\S+$/i.test(v), {
      message: 'Enter a full web address, starting with https://',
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
    .pipe(z.email('Enter a valid email address, such as name@company.com.')),
  company: optionalText(120),
  country: z
    .string()
    .trim()
    .min(2, 'Enter your country.')
    .max(80, 'Please keep this under 80 characters.'),
  phone: z
    .string()
    .trim()
    .max(25)
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => v === undefined || /^\+?[0-9 ()-]{7,20}$/.test(v), {
      message: 'Enter a phone number with its country code, for example +234 801 234 5678.',
    }),
  heardFrom: optionalText(120),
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
