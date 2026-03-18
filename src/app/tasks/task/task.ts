import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { TaskType } from './task.model';
import { Card } from "../../shared/card/card";
import { DatePipe } from '@angular/common';
import { TaskService } from '../tasks.service';

@Component({
  standalone: true,
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})



export class Task {
@Input({ required: true }) task!: TaskType;
@Output() completeTask = new EventEmitter<string>();

private tasksService = inject(TaskService);

onCompleteTask() {
  this.tasksService.removeTask(this.task.id);
}
}
