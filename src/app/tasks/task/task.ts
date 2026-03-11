import { Component, Input } from '@angular/core';


interface TaskType {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string;
}

@Component({
  standalone: true,
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})



export class Task {
@Input({ required: true }) task!: TaskType;
}
