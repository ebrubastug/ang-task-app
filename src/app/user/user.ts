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
import { UserType } from './user.model';
import { Card } from "../shared/card/card";

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);


@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.html',
  styleUrl: './user.scss',
  imports: [Card],
})
export class User {
@Input({ required: true }) user!: UserType;
@Input({ required: true })  selected!: boolean;
@Output() selectUser = new EventEmitter<string>();

  imagePath = computed(() => 'assets/user/' + this.user.avatar);

  onSelectUser() {
    this.selectUser.emit(this.user.id);
  }
}
