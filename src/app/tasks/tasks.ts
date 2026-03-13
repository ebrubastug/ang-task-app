import { Component, Input } from '@angular/core';
import { Task } from './task/task'; 
import { NewTask } from './new-task/new-task';
import { NewTaskType } from './task/task.model';
import { TaskService } from './tasks.service';

@Component({
  standalone: true,
  selector: 'app-tasks',
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
})
export class Tasks {
  @Input({ required: true }) name!: string;
  @Input({ required: true }) userId!: string;
  isAddingTask = false;
  //private tasksService: TaskService;

  constructor( private tasksService: TaskService) {
    console.log('Tasks component initialized for user:', this.userId);
  }

  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userId);
  }

  onCompleteTask(id: string) {
    this.tasksService.removeTask(id);
  }

  onStartAddTask() {
    this.isAddingTask = true;
  }

  onCloseAddTask() {
    this.isAddingTask = false;
  }

}

