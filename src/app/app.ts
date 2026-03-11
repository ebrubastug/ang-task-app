import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { User } from './user/user';
import { Tasks } from './tasks/tasks';
import { DUMMY_USERS } from './dummy-users';

@Component({
  selector: 'app-root',
  imports: [Header,User,Tasks],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('first-angular-app');

  users=DUMMY_USERS;
  selectedUserId='u1';


  get selectedUser() {
    return this.users.find(user => user.id === this.selectedUserId);
  }


  onSelectUser(id:string) {
    this.selectedUserId=id;
    console.log('Selected user id:', id);
  }
}
