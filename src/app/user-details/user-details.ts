import { Component, inject } from '@angular/core';

import { UserKey, UserStore } from '../user-store';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-details.html',
  styleUrl: './user-details.scss',
})
export class UserDetail {
  private readonly userStore = inject(UserStore);

  protected readonly users = this.userStore.users;
  protected readonly selectedUserKey = this.userStore.selectedUserKey;
  protected readonly user = this.userStore.currentUser;

  protected selectUser(userKey: UserKey): void {
    this.userStore.selectUser(userKey);
  }
}