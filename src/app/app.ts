import { Component } from '@angular/core';

import { UserDetail } from './user-details/user-details';

@Component({
  selector: 'app-root',
  imports: [UserDetail],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}