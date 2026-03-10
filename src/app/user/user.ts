import {
  Component,
  signal,
  computed,
  Input,
  input,
  Output,
  EventEmitter,
  output,
} from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

// type UserType = {
//   id: string;
//   avatar: string;
//   name: string;
// };

interface UserType {
  id: string;
  avatar: string;
  name: string;
}
@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.html',
  styleUrl: './user.scss',
})
export class User {
  @Input({ required: true }) user!: UserType;

  @Output() selectUser = new EventEmitter<string>();

  imagePath = computed(() => 'assets/user/' + this.user.avatar);

  onSelectUser() {
    this.selectUser.emit(this.user.id);
  }
}
