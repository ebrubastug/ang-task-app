import { Component, Input } from '@angular/core';
import { Task } from './task/task'; 

@Component({
  standalone: true,
  selector: 'app-tasks',
  imports: [Task],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
})
export class Tasks {
  @Input({ required: true }) name!: string;
  @Input({ required: true }) userId!: string;

  tasks = [
    { id: 't1', userId: 'u1', title: 'Design UI', dueDate: '2026-12-31', summary: 'Create wireframes and mockups for the new feature.' },
    { id: 't2', userId: 'u1', title: 'Implement API', dueDate: '2026-12-25', summary: 'Develop RESTful API endpoints for task management.' },
    { id: 't3', userId: 'u2', title: 'Write Tests', dueDate: '2026-07-15', summary: 'Create unit and integration tests for the new components.' },
  ];

  get selectedUserTasks() {
    return this.tasks.filter((task: any) => task.userId === this.userId);
  }
}
