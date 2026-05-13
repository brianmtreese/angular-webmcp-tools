import { AccountSignals, User } from './user.model';

export type UserKey = 'sarah' | 'marcus';

export const USER_ACCOUNTS: Record<UserKey, { user: User; account: AccountSignals; }> = {
  sarah: {
    user: {
      name: 'Sarah Chen',
      email: 'sarah@example.com',
      plan: 'Pro',
      status: 'At risk',
      lastLogin: '19 days ago',
      openTickets: 3,
    },
    account: {
      paymentFailures: 2,
      daysSinceLastLogin: 19,
      unresolvedPriorityTickets: 1,
      contractValue: 2400,
    },
  },
  marcus: {
    user: {
      name: 'Marcus Rivera',
      email: 'marcus@example.com',
      plan: 'Enterprise',
      status: 'Healthy',
      lastLogin: '2 days ago',
      openTickets: 0,
    },
    account: {
      paymentFailures: 0,
      daysSinceLastLogin: 2,
      unresolvedPriorityTickets: 0,
      contractValue: 7200,
    },
  },
};
