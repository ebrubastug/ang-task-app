import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {NewTaskType} from './task/task.model';


@Injectable({ providedIn: 'root' })

export class TaskService{
  private isBrowser = false;
  private tasks = [
    { id: 't1', userId: 'u1', title: 'Design UI', dueDate: '2026-12-31', summary: 'Create wireframes and mockups for the new feature.' },
    { id: 't2', userId: 'u1', title: 'Implement API', dueDate: '2026-12-25', summary: 'Develop RESTful API endpoints for task management.' },
    { id: 't3', userId: 'u2', title: 'Write Tests', dueDate: '2026-07-15', summary: 'Create unit and integration tests for the new components.' },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      const tasks = localStorage.getItem('tasks');
      if (tasks) {
        this.tasks = JSON.parse(tasks);
      }
    }
  }

  getUserTasks(userId: string) {
    return this.tasks.filter(task => task.userId === userId);
  }

  addTask(taskData: NewTaskType, userId: string) {
   this.tasks.unshift({
      id: 't' + Math.random().toString(16).slice(2),
      userId,
      title: taskData.title,
      dueDate: taskData.dueDate,
      summary: taskData.summary
    });
    this.saveTasks();
  }

  removeTask(taskId: string) {
    this.tasks = this.tasks.filter(task => task.id !== taskId);
    this.saveTasks();
    console.log('Task removed:', taskId);
  }

    private saveTasks() {
    if (this.isBrowser) {
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
  }
}