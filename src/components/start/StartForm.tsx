'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { ChipGroup } from '@/components/ui/ChipGroup';
import { Checkbox } from '@/components/ui/Checkbox';
import { CurrencyToggle, useCurrency } from '@/components/ui/CurrencyToggle';
import type { Currency } from '@/components/ui/CurrencyToggle';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { budgetRanges, NOT_SURE } from '@/config/budget';
import { capabilities } from '@/config/capabilities';
import { countries, countryByCode, heardFromOptions } from '@/config/countries';
import { site, whatsappUrl } from '@/config/site';
import { track } from '@/lib/analytics';
import { readAttribution } from '@/lib/attribution';
import { readConsent } from '@/lib/consent';
import { NOT_SURE_CAPABILITY, contactSchema, fieldErrors, timelines } from '@/lib/contact-schema';

type Data = {
  capabilities: string[];
  description: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  country: string;
  phone: string;
  heardFrom: string;
  consent: boolean;
};

const empty: Data = {
  capabilities: [],
  description: '',
  timeline: '',
  budget: '',
  name: '',
  email: '',
  country: '',
  phone: '',
  heardFrom: '',
  consent: false,
};

const DRAFT_KEY = 'tavnit.draft';
/** The choices on step 1, in the order shown. Cloud infrastructure stays a page but is not a choice here. */
const FORM_CAPABILITIES = [
  'software-platforms',
  'system-architecture',
  'websites',
  'integrations-automation',
  'system-recovery',
] as const;
const STEP_TITLES = [
  'What do you need?',
  'About the project.',
  'Budget.',
  'Your details.',
] as const;
const STEP_FIELDS: readonly (readonly (keyof Data)[])[] = [
  ['capabilities'],
  ['description', 'timeline'],
  ['budget'],
  ['name', 'country', 'phone', 'email', 'heardFrom', 'consent'],
];

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'error'; message: string; fallback: boolean }
  | { kind: 'offline' };

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      callback: (t: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    },
  ) => string;
  reset: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '';
const NO_TURNSTILE = 'no-turnstile-configured';

function loadTurnstile(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.turnstile) return resolve();
    const existing = document.querySelector<HTMLScriptElement>('script[data-turnstile]');
    const s = existing ?? document.createElement('script');
    s.addEventListener('load', () => resolve());
    s.addEventListener('error', () => reject(new Error('turnstile')));
    if (!existing) {
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.dataset.turnstile = '1';
      document.head.appendChild(s);
    }
  });
}

export function StartForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [data, setData] = useState<Data>(empty);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [restored, setRestored] = useState(false);
  const [geoDefault, setGeoDefault] = useState<Currency>('USD');
  const [currency, setCurrency] = useCurrency(geoDefault);
  const [widgetToken, setToken] = useState('');
  const token = SITE_KEY ? widgetToken : NO_TURNSTILE;
  const [honeypot, setHoneypot] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  const hydrated = useRef(false);
  const pendingRetry = useRef(false);
  const submitting = status.kind === 'sending';
  const started = useRef(false);
  const eventId = useRef('');

  // Restore a draft, or start from ?capability=
  useEffect(() => {
    let next = empty;
    let at = 0;
    let didRestore = false;
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { data: Data; step: number };
        next = { ...empty, ...saved.data };
        at = Math.min(Math.max(saved.step, 0), 3);
        didRestore = JSON.stringify(next) !== JSON.stringify(empty);
      }
    } catch {
      /* ignore a damaged draft */
    }
    const wanted = params.get('capability');
    if (
      !didRestore &&
      wanted &&
      [...capabilities.map((c) => c.slug), NOT_SURE_CAPABILITY].includes(wanted)
    ) {
      next = { ...next, capabilities: [wanted] };
    }
    // Reading sessionStorage is only possible in the browser, so this has to happen after mount.
    /* eslint-disable react-hooks/set-state-in-effect */
    setData(next);
    setStep(at);
    setRestored(didRestore);
    /* eslint-enable react-hooks/set-state-in-effect */
    hydrated.current = true;
  }, [params]);

  // Save the draft as the visitor types
  useEffect(() => {
    if (!hydrated.current) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ data, step }));
    } catch {
      /* storage unavailable */
    }
  }, [data, step]);

  // Currency default from the visitor's country, once per session
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const cached = sessionStorage.getItem('tavnit.geo');
        const country =
          cached ??
          ((await (await fetch('/api/geo')).json()) as { country?: string }).country ??
          'XX';
        if (!cached) sessionStorage.setItem('tavnit.geo', country);
        if (cancelled) return;
        setGeoDefault(country === 'NG' ? 'NGN' : 'USD');
        const name = countryByCode(country);
        if (name && country !== 'XX') setData((d) => (d.country ? d : { ...d, country: name }));
      } catch {
        /* default stays USD */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Turnstile loads only when the last step opens
  useEffect(() => {
    if (step !== 3) return;
    if (!SITE_KEY) return;
    let cancelled = false;
    loadTurnstile()
      .then(() => {
        if (cancelled || !widgetRef.current || !window.turnstile || widgetId.current) return;
        widgetId.current = window.turnstile.render(widgetRef.current, {
          sitekey: SITE_KEY,
          callback: (t) => setToken(t),
          'expired-callback': () => setToken(''),
          'error-callback': () => setToken(''),
        });
      })
      .catch(() =>
        setStatus({
          kind: 'error',
          message: 'The spam check could not load. Please reload the page and try again.',
          fallback: true,
        }),
      );
    return () => {
      cancelled = true;
    };
  }, [step]);

  const set = <K extends keyof Data>(key: K, value: Data[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  function validateStep(n: number): Record<string, string> {
    const keys = STEP_FIELDS[n] ?? [];
    const pick = Object.fromEntries(keys.map((k) => [k, true])) as Record<string, true>;
    const probe = {
      ...data,
      email: data.email || undefined,
      heardFrom: data.heardFrom || undefined,
    };
    const res = contactSchema.pick(pick as never).safeParse(probe);
    return res.success ? {} : fieldErrors(res.error);
  }

  // Errors sit under their own fields. Focus moves to the first field that needs attention.
  const focusSummary = () =>
    setTimeout(() => {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"], fieldset[data-invalid] input')
        ?.focus();
    }, 0);

  function next() {
    const found = validateStep(step);
    setErrors(found);
    if (Object.keys(found).length) return focusSummary();
    setStep(step + 1);
    setTimeout(() => headingRef.current?.focus(), 0);
  }

  function back() {
    setErrors({});
    setStep(Math.max(0, step - 1));
    setTimeout(() => headingRef.current?.focus(), 0);
  }

  function startOver() {
    try {
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
    setData(empty);
    setErrors({});
    setStep(0);
    setRestored(false);
  }

  const send = useCallback(async () => {
    setStatus({ kind: 'sending' });
    if (!eventId.current) eventId.current = crypto.randomUUID();
    const payload = {
      capabilities: data.capabilities,
      description: data.description,
      timeline: data.timeline,
      currency,
      budget: data.budget,
      name: data.name,
      email: data.email || undefined,
      country: data.country,
      phone: data.phone,
      heardFrom: data.heardFrom || undefined,
      consent: data.consent,
      marketingConsent: readConsent()?.marketing ?? false,
      eventId: eventId.current,
      website: honeypot,
      turnstileToken: token,
      attribution: readAttribution(),
    };
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        try {
          sessionStorage.removeItem(DRAFT_KEY);
        } catch {
          /* ignore */
        }
        try {
          sessionStorage.setItem('tavnit.lead', eventId.current);
        } catch {
          /* the conversion event is optional */
        }
        router.push('/start/thank-you/');
        return;
      }
      if (res.status === 422) {
        const body = (await res.json()) as { errors?: Record<string, string> };
        const found = body.errors ?? {};
        setErrors(found);
        const first = STEP_FIELDS.findIndex((fields) => fields.some((f) => found[f]));
        if (first >= 0) setStep(first);
        setStatus({ kind: 'idle' });
        return focusSummary();
      }
      if (res.status === 429) {
        setStatus({
          kind: 'error',
          message: 'Too many attempts. Please wait a minute and try again.',
          fallback: false,
        });
      } else if (res.status === 403) {
        window.turnstile?.reset(widgetId.current);
        setToken('');
        setStatus({
          kind: 'error',
          message: 'We couldn’t verify this submission. Please try again.',
          fallback: false,
        });
      } else {
        setStatus({
          kind: 'error',
          message: 'We could not send your request. Your answers are saved.',
          fallback: true,
        });
      }
    } catch {
      if (!navigator.onLine) {
        pendingRetry.current = true;
        setStatus({ kind: 'offline' });
      } else {
        setStatus({
          kind: 'error',
          message: 'We could not reach the server. Your answers are saved.',
          fallback: true,
        });
      }
    }
  }, [data, currency, honeypot, token, router]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    if (step < 3) return next();
    const found = validateStep(3);
    if (!token && !found.form) {
      found.turnstile = 'Please wait for the spam check to finish, then send again.';
    }
    setErrors(found);
    if (Object.keys(found).length) return focusSummary();
    void send();
  }

  // Offline: retry once when the connection returns
  useEffect(() => {
    const online = () => {
      if (pendingRetry.current) {
        pendingRetry.current = false;
        void send();
      }
    };
    window.addEventListener('online', online);
    return () => window.removeEventListener('online', online);
  }, [send]);

  const budgetOptions = [
    ...budgetRanges[currency].map((b) => ({ value: b.id, label: b.label })),
    { value: NOT_SURE, label: 'Not sure yet' },
  ];
  const capabilityOptions = [
    ...FORM_CAPABILITIES.map((slug) => ({
      value: slug,
      label: capabilities.find((c) => c.slug === slug)?.title ?? slug,
    })),
    { value: NOT_SURE_CAPABILITY, label: 'Not sure yet' },
  ];
  const countryOptions = countries.map(([, name]) => ({ value: name, label: name }));

  return (
    <form
      ref={formRef}
      onFocus={() => {
        if (started.current) return;
        started.current = true;
        track('begin_lead_form', readConsent());
      }}
      onSubmit={onSubmit}
      noValidate
      aria-busy={submitting}
      className="flex flex-col gap-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="label-mono text-muted" aria-live="polite">
          Step {step + 1} of 4
        </p>
        {restored ? (
          <p className="text-[0.8125rem] text-muted">
            We restored your answers.{' '}
            <button
              type="button"
              onClick={startOver}
              className="py-1 font-medium text-ink underline underline-offset-4 hover:no-underline"
            >
              Start over
            </button>
          </p>
        ) : null}
      </div>

      <h2 ref={headingRef} tabIndex={-1} className="h3 outline-none">
        {STEP_TITLES[step]}
      </h2>

      <fieldset disabled={submitting} className="flex min-w-0 flex-col gap-4">
        {step === 0 ? (
          <ChipGroup
            legend="Choose everything that applies"
            options={capabilityOptions}
            value={data.capabilities}
            onChange={(v) => set('capabilities', v)}
            error={errors.capabilities}
          />
        ) : null}

        {step === 1 ? (
          <>
            <Textarea
              label="Tell us what you have in mind"
              hint="A few words is enough. We’ll ask for the rest when we talk."
              value={data.description}
              onChange={(e) => set('description', e.target.value)}
              error={errors.description}
            />
            <Select
              label="When do you need it?"
              placeholder="Choose a timeline"
              options={timelines}
              value={data.timeline}
              onChange={(e) => set('timeline', e.target.value)}
              error={errors.timeline}
            />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <CurrencyToggle value={currency} onChange={setCurrency} />
            <ChipGroup
              legend="Budget range"
              mode="single"
              options={budgetOptions}
              value={data.budget ? [data.budget] : []}
              onChange={(v) => set('budget', v[0] ?? '')}
              error={errors.budget}
            />
          </>
        ) : null}

        {step === 3 ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Full name"
                autoComplete="name"
                value={data.name}
                onChange={(e) => set('name', e.target.value)}
                error={errors.name}
              />
              <Select
                label="Country"
                placeholder="Choose your country"
                autoComplete="country-name"
                options={countryOptions}
                value={data.country}
                onChange={(e) => set('country', e.target.value)}
                error={errors.country}
              />
              <Input
                label="Phone or WhatsApp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+234 801 234 5678"
                value={data.phone}
                onChange={(e) => set('phone', e.target.value)}
                error={errors.phone}
              />
              <Input
                label="Email"
                optional
                type="email"
                inputMode="email"
                autoComplete="email"
                value={data.email}
                onChange={(e) => set('email', e.target.value)}
                error={errors.email}
              />
            </div>
            <Select
              label="How did you hear about us?"
              optional
              placeholder="Choose one"
              options={heardFromOptions}
              value={data.heardFrom}
              onChange={(e) => set('heardFrom', e.target.value)}
              error={errors.heardFrom}
            />
            {/* Honeypot: hidden from people, tempting to bots */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </label>
            </div>
            <Checkbox
              checked={data.consent}
              onChange={(e) => set('consent', e.target.checked)}
              error={errors.consent}
              label={
                <>
                  I agree that Tavnit Technologies may contact me about this request. Read the{' '}
                  <a href="/privacy/" className="underline underline-offset-4 hover:no-underline">
                    privacy policy
                  </a>
                  .
                </>
              }
            />
            <div ref={widgetRef} />
          </>
        ) : null}
      </fieldset>

      <div className="flex flex-wrap items-center gap-3">
        {step > 0 ? (
          <Button type="button" variant="outline" onClick={back}>
            Back
          </Button>
        ) : null}
        {step < 3 ? (
          <Button type="submit">Continue</Button>
        ) : (
          <Button type="submit" loading={submitting}>
            {submitting ? 'Sending' : 'Send request'}
          </Button>
        )}
      </div>

      {/* Messages about sending sit right under the button, as plain text. */}
      {errors.turnstile ? (
        <p role="alert" className="text-[0.8125rem] font-medium text-error">
          {errors.turnstile}
        </p>
      ) : null}
      {status.kind === 'offline' ? (
        <p role="status" className="text-[0.8125rem] text-muted">
          <strong className="font-medium text-ink">You’re offline.</strong> Your answers are saved
          and will send when you reconnect.
        </p>
      ) : null}
      {status.kind === 'error' ? (
        <p role="alert" className="text-[0.8125rem] text-muted">
          <strong className="font-medium text-error">{status.message}</strong>{' '}
          {status.fallback ? (
            <>
              Press Send again, or{' '}
              <a
                className="font-medium text-ink underline underline-offset-4 hover:no-underline"
                href={whatsappUrl()}
              >
                message us on WhatsApp
              </a>{' '}
              or call{' '}
              <a
                className="font-medium text-ink underline underline-offset-4 hover:no-underline"
                href={`tel:${site.phoneTel}`}
              >
                {site.phoneDisplay}
              </a>
              .
            </>
          ) : (
            'Nothing you entered has been lost.'
          )}
        </p>
      ) : null}
    </form>
  );
}
