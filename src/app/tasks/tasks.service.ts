import { Injectable } from '@angular/core';
import {NewTaskType} from './task/task.model';


@Injectable({  providedIn: 'root' })

export class TaskService{
     private tasks = [
    { id: 't1', userId: 'u1', title: 'Design UI', dueDate: '2026-12-31', summary: 'Create wireframes and mockups for the new feature.' },
    { id: 't2', userId: 'u1', title: 'Implement API', dueDate: '2026-12-25', summary: 'Develop RESTful API endpoints for task management.' },
    { id: 't3', userId: 'u2', title: 'Write Tests', dueDate: '2026-07-15', summary: 'Create unit and integration tests for the new components.' },
  ];

  getUserTasks(userId: string) {
    return this.tasks.filter(task => task.userId === userId);
  }

  addTask(taskData: NewTaskType, userId: string) {
    const newTask = { ...taskData, id: `t${this.tasks.length + 1}`, userId };
    this.tasks.push(newTask);
    console.log('New task added:', newTask);
  }

  removeTask(taskId: string) {
    this.tasks = this.tasks.filter(task => task.id !== taskId);
    console.log('Task removed:', taskId);
  }
}