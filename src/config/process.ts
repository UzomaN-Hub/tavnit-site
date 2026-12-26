// The four stages of an engagement. Used by Home, the Approach page and capability pages.
export const processSteps = [
  {
    name: 'Define',
    body: 'We learn the business problem, the constraints and the systems already in place. You receive a written scope that states what will be built and what will not.',
    receive: 'A written scope.',
    detail:
      'Most of the value of this stage is in the questions. We ask who uses the system, what happens when it fails and what has already been tried, then record the answers so everyone works from the same page.',
  },
  {
    name: 'Design',
    body: 'We design the architecture, the data model and the integrations. You receive a system design to review before any build begins.',
    receive: 'A system design to review.',
    detail:
      'The design sets out how data moves, where services meet and which tools we will use, with the reason for each choice. You can review it, question it and have another engineer review it before we write any code.',
  },
  {
    name: 'Build',
    body: 'We build in short increments, with working software at each stage, so you can see and test progress as it happens.',
    receive: 'Working software at each stage.',
    detail:
      'Each increment is deployed to a test environment. You use it, tell us what needs to change and we adjust before the next increment begins, so surprises show up early.',
  },
  {
    name: 'Run',
    body: 'We deploy, monitor and support the system after launch, and plan its next stage of growth with you.',
    receive: 'A live system with monitoring and documentation.',
    detail:
      'Launch is a stage, not the end of the work. We monitor the system, fix faults and plan what comes next, under a support arrangement agreed in advance.',
  },
] as const;
