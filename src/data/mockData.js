export const PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    monthlyPrice: 9,
    yearlyPrice: 90,
    color: '#4a9eff',
    description: 'For individuals getting started',
    features: [
      '10 Consultations / mo',
      '5 Reports / mo',
      'Email support',
      'Basic analytics',
      '1 GB storage',
    ],
    limits: {
      consultations: 10,
      reports: 5,
      supportTickets: 3,
    },
  },
  {
    id: 'plus',
    name: 'Plus',
    monthlyPrice: 29,
    yearlyPrice: 290,
    color: '#7c6af7',
    description: 'For growing teams and professionals',
    popular: true,
    features: [
      '50 Consultations / mo',
      '25 Reports / mo',
      'Priority email support',
      'Advanced analytics',
      '10 GB storage',
      'API access',
      'Custom integrations',
    ],
    limits: {
      consultations: 50,
      reports: 25,
      supportTickets: 15,
    },
  },
  {
    id: 'premium',
    name: 'Premium',
    monthlyPrice: 79,
    yearlyPrice: 790,
    color: '#f5a623',
    description: 'For enterprises needing full power',
    features: [
      'Unlimited Consultations',
      'Unlimited Reports',
      '24/7 phone & chat support',
      'Enterprise analytics',
      '100 GB storage',
      'API access',
      'Custom integrations',
      'Dedicated account manager',
      'SLA guarantee',
    ],
    limits: {
      consultations: 999,
      reports: 999,
      supportTickets: 999,
    },
  },
];

export const BILLING_HISTORY = [
  { id: 'INV-2024-012', date: '2024-12-01', plan: 'Plus', amount: 29, status: 'paid' },
  { id: 'INV-2024-011', date: '2024-11-01', plan: 'Plus', amount: 29, status: 'paid' },
  { id: 'INV-2024-010', date: '2024-10-01', plan: 'Plus', amount: 29, status: 'paid' },
  { id: 'INV-2024-009', date: '2024-09-01', plan: 'Basic', amount: 9, status: 'paid' },
  { id: 'INV-2024-008', date: '2024-08-01', plan: 'Basic', amount: 9, status: 'failed' },
  { id: 'INV-2024-007', date: '2024-07-01', plan: 'Basic', amount: 9, status: 'paid' },
  { id: 'INV-2024-006', date: '2024-06-01', plan: 'Basic', amount: 9, status: 'paid' },
  { id: 'INV-2024-005', date: '2024-05-01', plan: 'Basic', amount: 9, status: 'paid' },
  { id: 'INV-2024-004', date: '2024-04-01', plan: 'Basic', amount: 9, status: 'refunded' },
  { id: 'INV-2024-003', date: '2024-03-01', plan: 'Basic', amount: 9, status: 'paid' },
  { id: 'INV-2024-002', date: '2024-02-01', plan: 'Basic', amount: 9, status: 'paid' },
  { id: 'INV-2024-001', date: '2024-01-01', plan: 'Basic', amount: 9, status: 'paid' },
];

export const INITIAL_SUBSCRIPTION = {
  planId: 'plus',
  status: 'active',
  billingCycle: 'monthly',
  currentPeriodStart: '2025-06-09',
  currentPeriodEnd: '2026-06-10',
  nextBillingDate: '2026-06-10',
  trialEndsAt: null,
  pausedUntil: null,
  cancelledAt: null,
  pauseReason: null,
  paymentMethod: {
    brand: 'Visa',
    last4: '4242',
    expMonth: 12,
    expYear: 2026,
  },
  usage: {
    consultations: 38,
    reports: 21,
    supportTickets: 9,
  },
};

export const CANCEL_REASONS = [
  'Too expensive',
  'Not using it enough',
  'Missing features I need',
  'Switching to a competitor',
  'Technical issues',
  'Other',
];

export const PAUSE_REASONS = [
  'Taking a break',
  'Temporary budget constraints',
  'Not using it right now',
  'Other',
];

export const PAUSE_DURATIONS = [
  { label: '7 days', value: 7 },
  { label: '15 days', value: 15 },
  { label: '30 days', value: 30 },
];
