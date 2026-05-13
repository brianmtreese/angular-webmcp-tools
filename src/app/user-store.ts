import { computed, Service, signal } from '@angular/core';
import { USER_ACCOUNTS, type UserKey } from './user.mock-data';

export type { UserKey } from './user.mock-data';

@Service()
export class UserStore {
  private readonly selectedUserKeyState = signal<UserKey>('sarah');

  readonly users = [
    { key: 'sarah', user: USER_ACCOUNTS.sarah.user },
    { key: 'marcus', user: USER_ACCOUNTS.marcus.user },
  ] as const;

  readonly selectedUserKey = this.selectedUserKeyState.asReadonly();
  readonly currentUser = computed(() => USER_ACCOUNTS[this.selectedUserKey()].user);
  readonly account = computed(() => USER_ACCOUNTS[this.selectedUserKey()].account);
  readonly isHighRiskAccount = computed(() => {
    const account = this.account();

    return (
      account.daysSinceLastLogin > 14 ||
      account.paymentFailures > 0 ||
      account.unresolvedPriorityTickets > 0
    );
  });

  selectUser(userKey: UserKey): void {
    this.selectedUserKeyState.set(userKey);
  }
}
