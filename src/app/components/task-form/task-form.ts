//task-form.component.ts
// form to add new tasks using reactive forms
// uses inject() instead of constructor injection
import { Component , inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task';
import { Priority } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.scss'],
})
export class TaskFormComponent {
  // inject formbuilder and service instead of putting them in constructor
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);

  // setup the form group with validators
  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
    dueDate: [''],
    priority: ['Low' as Priority]
  });

  // runs when form is submitted
  onSubmit() {

    if (this.form.invalid) return;

    const task = this.form.value;

    // add the task to the service
    this.taskService.add({
      title: task.title!,
      description: task.description || undefined,
      dueDate: task.dueDate || undefined,
      priority: task.priority ?? 'Low'
    });

    // reset form back to defaults
    this.form.reset({
      title: '',
      description: '',
      dueDate: '',
      priority: 'Low'
    });
  }
}
