// task item component - displays one task as a card
// presentational only, takes input and emits events back up
import { Component, EventEmitter,Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';
import { TaskStatus } from '../../directives/task-status';
import { DueDateLabelPipe } from '../../pipes/due-date-label-pipe';
import { TruncatePipe } from '../../pipes/truncate-pipe';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule, TaskStatus, DueDateLabelPipe, TruncatePipe],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  // the task data passed in from task-list parent
  @Input({required: true}) task!: Task;
  // events to tell parent when checkbox or remove is clicked
  @Output() toggle= new EventEmitter<string>();
  @Output() remove= new EventEmitter<string>();

}
