// stats panel - shows counts for total, active, completed, overdue
// uses manual subscription with takeUntil pattern to avoid memory leaks
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-stats-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-panel.html',
  styleUrl: './stats-panel.scss'
})
export class StatsPanel  implements OnInit, OnDestroy {
  // holds the current stats to display in template
  stats = { total: 0, active: 0, completed: 0, overdue: 0 };
  // subject used to unsubscribe when component is destroyed
  private destroy$ = new Subject<void>();

  constructor(private taskService: TaskService) {}

  // subscribe to the stats observable from service
  ngOnInit(): void {
    this.taskService.stats$
    .pipe(takeUntil(this.destroy$))
    .subscribe(stats => this.stats = stats);
  }

  // clean up subscription when component goes away
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }


}
