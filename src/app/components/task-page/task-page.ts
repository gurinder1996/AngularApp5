// task page - wraps the form and list on the main route
// moved out of app.html so we can use routing
import { Component } from '@angular/core';
import { TaskFormComponent } from '../task-form/task-form';
import { TaskListComponent } from '../task-list/task-list';

@Component({
  selector: 'app-task-page',
  standalone: true,
  imports: [TaskFormComponent, TaskListComponent],
  templateUrl: './task-page.html',
})
export class TaskPageComponent {}
