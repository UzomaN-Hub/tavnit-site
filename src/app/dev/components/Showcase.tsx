'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { ChipGroup } from '@/components/ui/ChipGroup';
import { CurrencyToggle, useCurrency } from '@/components/ui/CurrencyToggle';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { ToastProvider, useToast } from '@/components/ui/Toast';
import { Container } from '@/components/layout/Container';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Section } from '@/components/layout/Section';

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-10">
      <h3 className="h3 mb-6">{title}</h3>
      <div className="grid gap-8 md:grid-cols-2">{children}</div>
    </div>
  );
}

function ToastButtons() {
  const { push } = useToast();
  return (
    <div className="flex flex-wrap gap-6">
      <Button variant="secondary" onClick={() => push('success', 'Your message was sent.')}>
        Show success toast
      </Button>
      <Button variant="secondary" onClick={() => push('error', 'We could not send your message.')}>
        Show error toast
      </Button>
    </div>
  );
}

const capabilityOptions = [
  { value: 'platforms', label: 'Software platforms' },
  { value: 'architecture', label: 'System architecture' },
  { value: 'cloud', label: 'Cloud and DevOps' },
  { value: 'unsure', label: 'Not sure yet' },
];

export function Showcase() {
  const [chips, setChips] = useState<string[]>(['architecture']);
  const [text, setText] = useState('Short sample text');
  const [currency, setCurrency] = useCurrency('USD');

  return (
    <ToastProvider>
      <Header />
      <main id="main" className="pt-24">
        <Container className="pb-24">
          <h1 className="h1 mb-4">Components</h1>
          <p className="lead mb-12 max-w-2xl text-muted">
            Private page. Every component in every state. It is not part of the production build.
          </p>

          <Group title="Button, primary (light)">
            <Button>Default</Button>
            <Button loading>Loading</Button>
            <div>
              <Button disabledReason="Complete the required fields to continue.">Disabled</Button>
            </div>
            <Button href="/">As a link</Button>
          </Group>

          <Group title="Button, secondary">
            <Button variant="secondary">Default</Button>
            <Button variant="secondary" loading>
              Loading
            </Button>
            <div>
              <Button variant="secondary" disabledReason="Not available yet.">
                Disabled
              </Button>
            </div>
          </Group>

          <Group title="Inputs">
            <Input label="Full name" placeholder="Empty" autoComplete="name" />
            <Input label="Filled" defaultValue="Filled value" />
            <Input
              label="Work email"
              type="email"
              error="Enter an email address like name@company.com."
              defaultValue="not-an-email"
            />
            <Input label="Disabled" disabled defaultValue="Disabled value" />
            <Input label="Read only" readOnly defaultValue="Read only value" />
            <Input label="Company" optional hint="Leave blank if you are an individual." />
            <Textarea
              label="Describe what you need"
              hint="Between 30 and 3000 characters."
              max={3000}
              value={text}
              onChange={(e) => setText(e.target.value)}
              error={text.length < 30 ? 'Please write at least 30 characters.' : undefined}
            />
            <Select
              label="Timeline"
              placeholder="Choose a timeline"
              options={[
                { value: 'asap', label: 'As soon as possible' },
                { value: '1-3', label: '1 to 3 months' },
                { value: '3-6', label: '3 to 6 months' },
                { value: 'flex', label: 'Flexible' },
              ]}
            />
          </Group>

          <Group title="Chips and checkbox">
            <ChipGroup
              legend="What do you need?"
              options={capabilityOptions}
              value={chips}
              onChange={setChips}
            />
            <ChipGroup
              legend="With an error"
              options={capabilityOptions}
              value={[]}
              onChange={() => {}}
              error="Choose at least one option."
            />
            <ChipGroup
              legend="Disabled"
              options={capabilityOptions}
              value={['cloud']}
              onChange={() => {}}
              disabled
            />
            <div className="grid gap-6">
              <Checkbox label="I agree to the privacy policy" />
              <Checkbox label="Checked" defaultChecked />
              <Checkbox
                label="You must accept to continue"
                error="Please accept the privacy policy to continue."
              />
              <Checkbox label="Disabled" disabled />
            </div>
          </Group>

          <Group title="Alerts">
            <Alert kind="info">A short piece of information.</Alert>
            <Alert kind="success" dismissible>
              Your enquiry was sent. This one can be dismissed.
            </Alert>
            <Alert kind="warning">
              You are offline. Your answers are saved and will send when you reconnect.
            </Alert>
            <Alert kind="error" action={<Button variant="secondary">Try again</Button>}>
              We could not send your message. Your answers are kept.
            </Alert>
          </Group>

          <Group title="Toast">
            <ToastButtons />
          </Group>

          <Group title="Currency toggle">
            <div className="grid gap-3">
              <CurrencyToggle value={currency} onChange={setCurrency} />
              <p className="label-mono text-muted">Selected: {currency} (remembered on reload)</p>
            </div>
            <CurrencyToggle value="NGN" onChange={() => {}} disabled />
          </Group>
        </Container>

        <Section tone="dark" space="sm">
          <h2 className="h2 mb-8">Dark band</h2>
          <div className="flex flex-wrap items-center gap-8">
            <Button tone="dark">Primary on dark</Button>
            <Button tone="dark" loading>
              Loading
            </Button>
            <Button tone="dark" disabledReason="Disabled on dark.">
              Disabled
            </Button>
            <Button tone="dark" variant="secondary">
              Secondary on dark
            </Button>
          </div>
        </Section>
      </main>
      <Footer />
    </ToastProvider>
  );
}
