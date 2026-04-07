// routes for the task manager
// redirect empty path to tasks page
import { Routes } from '@angular/router';
import { TaskPageComponent } from './components/task-page/task-page';
import { StatsPanel } from './components/stats-panel/stats-panel';

export const routes: Routes = [
 { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TaskPageComponent },
   { path: 'stats', component: StatsPanel }
];
