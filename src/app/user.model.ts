export interface User {
  name: string;
  email: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  status: 'Healthy' | 'Needs attention' | 'At risk';
  lastLogin: string;
  openTickets: number;
}

export interface AccountSignals {
  paymentFailures: number;
  daysSinceLastLogin: number;
  unresolvedPriorityTickets: number;
  contractValue: number;
}
