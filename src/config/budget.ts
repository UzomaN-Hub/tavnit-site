// Budget ranges for the Start a project form. DRAFT by Claude, for Uzoma to review and correct.
// These are the only place amounts appear on the site, and only inside the contact form.
// Ids are stable: they are sent to the server, so do not rename them once the form is live.

export type BudgetCurrency = 'NGN' | 'USD';

export const NOT_SURE = 'not-sure';

export const budgetRanges: Record<BudgetCurrency, readonly { id: string; label: string }[]> = {
  NGN: [
    { id: 'ngn-1', label: 'Under ₦1,000,000' },
    { id: 'ngn-2', label: '₦1,000,000 to ₦5,000,000' },
    { id: 'ngn-3', label: '₦5,000,000 to ₦15,000,000' },
    { id: 'ngn-4', label: '₦15,000,000 to ₦50,000,000' },
    { id: 'ngn-5', label: 'Above ₦50,000,000' },
  ],
  USD: [
    { id: 'usd-1', label: 'Under $2,000' },
    { id: 'usd-2', label: '$2,000 to $10,000' },
    { id: 'usd-3', label: '$10,000 to $30,000' },
    { id: 'usd-4', label: '$30,000 to $100,000' },
    { id: 'usd-5', label: 'Above $100,000' },
  ],
};

export const allBudgetIds: readonly string[] = [
  NOT_SURE,
  ...budgetRanges.NGN.map((b) => b.id),
  ...budgetRanges.USD.map((b) => b.id),
];

export function budgetLabel(id: string): string {
  if (id === NOT_SURE) return 'Not sure yet';
  return [...budgetRanges.NGN, ...budgetRanges.USD].find((b) => b.id === id)?.label ?? id;
}
