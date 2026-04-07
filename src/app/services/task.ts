// task service - handles all task data using rxjs observables
// injectable so we can use dependency injection like louise showed
import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Task, Priority } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // behaviorsubject holds the current tasks in memory
  private readonly tasksSubject = new BehaviorSubject<Task[]>([]);

  // components subscribe to this to get task updates
  readonly tasks$ = this.tasksSubject.asObservable();

  // derived observable for the stats panel counts
  readonly stats$ = this.tasks$.pipe(
     map(tasks => {
      const total = tasks.length;
      const completed = tasks.filter(t => t.completed).length;
      const active = total - completed;
      const overdue = tasks.filter(t => this.isOverdue(t.dueDate || '') && !t.completed).length;
      return { total, completed, active, overdue };
    })
  );

  // add new task to the array
   add(task: { title: string; description?: string; dueDate?: string; priority: Priority; }) {
    const now = new Date().toISOString();
    const newTask: Task = {
      id: this.generateId(),
      title: task.title.trim(),
      description: task.description?.trim(),
      dueDate: task.dueDate?.trim() || undefined,
      priority: task.priority,
      completed: false,
      createdAt: now
    };
    // spread old tasks and add the new one at the end
    const next = [...this.tasksSubject.value, newTask];
    this.tasksSubject.next(next);
  }

  // flip completed true/false
  toggleCompleted(id: string) {
    const next = this.tasksSubject.value.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    this.tasksSubject.next(next);
  }

// update task fields
update(id: string, patch:Partial<Omit<Task, 'id' | 'createdAt'>>) {
  const next = this.tasksSubject.value.map(t =>
    t.id === id ? { ...t, ...patch } : t
  );
  this.tasksSubject.next(next);
}

// remove a task from the list
  remove(id: string) {
    const next = this.tasksSubject.value.filter(t => t.id !== id);
    this.tasksSubject.next(next);
  }

// clear all completed tasks
clearCompleted() {
  const next = this.tasksSubject.value.filter(t => !t.completed);
  this.tasksSubject.next(next);
}

  // check if a date is past today
  private isOverdue(due: string): boolean {
    if (!due) return false;
    const dueDate = new Date(due);
    const today = new Date();
    today.setHours(0,0,0,0);
    return dueDate < today;
  }

// simple unique id using timestamp + random
  private generateId(): string {
    return (Date.now().toString(36)
    + Math.random().toString(36).slice(2,8)
    );
  }
}
