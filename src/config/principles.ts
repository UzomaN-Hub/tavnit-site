export const principles = [
  {
    title: 'Decisions are written down',
    body: 'Architecture choices and their reasons are documented, so the system can be understood, handed over and changed by someone who was not in the room.',
  },
  {
    title: 'Systems are designed for failure',
    body: 'We plan for what happens when a service is slow, a dependency is down or data arrives wrong, and we build recovery in from the start.',
  },
  {
    title: 'Plain language, always',
    body: 'We explain technical choices in terms of cost, risk and outcome, so the people accountable for the business can make informed decisions.',
  },
  {
    title: 'Familiar tools over fashionable ones',
    body: 'We choose well-understood technology that other engineers can maintain, and we record why each choice was made.',
  },
] as const;
