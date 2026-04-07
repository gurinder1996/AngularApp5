// custom directive that changes how tasks look based on status
// adds strikethrough for completed and colored border for priority
// uses ElementRef and Renderer2 like louise showed with the highlight directive
import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';
import { Priority } from '../models/task.model';

@Directive({
  selector: '[appTaskStatus]',
  standalone: true
})
export class TaskStatus implements OnChanges {
  // inputs from the template to know if completed and what priority
  @Input() appTaskStatusCompleted: boolean = false;
  @Input() appTaskStatusPriority: Priority = 'Low';

  constructor(private el: ElementRef, private r: Renderer2) {}

  // runs whenever the inputs change
  ngOnChanges(_: SimpleChanges): void {
    // strikethrough text if task is done
    this.r.setStyle(
      this.el.nativeElement,
      'text-decoration',
      this.appTaskStatusCompleted ? 'line-through' : 'none'
    );

    // fade it out a bit when completed
    this.r.setStyle(
      this.el.nativeElement,
      'opacity',
      this.appTaskStatusCompleted ? '0.7' : '1'
    );

    // colored left border based on priority level
    const borderColor = this.priorityColor(this.appTaskStatusPriority);
    this.r.setStyle(this.el.nativeElement, 'border-left', `4px solid ${borderColor}`);
    this.r.setStyle(this.el.nativeElement, 'padding-left', '0.5rem');
  }

  // return a color for each priority
  private priorityColor(p: Priority): string {
    switch (p) {
      case 'High':
        return 'red';
      case 'Medium':
        return 'orange';
      case 'Low':
        return 'green';
      default:
        return 'gray';
    }
  }
}
