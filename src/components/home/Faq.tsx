import { Section } from '@/components/layout/Section';
import { Drop } from '@/components/ui/Drop';
import { FaqList } from '@/components/ui/FaqList';
import { homeFaq } from '@/config/faq';

export function Faq() {
  return (
    <Section tone="alt" space="md" labelledBy="faq-title" id="faq" className="scroll-mt-14">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <Drop as="h2" id="faq-title" className="h2 md:col-span-4" text="Questions, answered." />
        <div className="md:col-span-8">
          <FaqList items={homeFaq} />
        </div>
      </div>
    </Section>
  );
}
