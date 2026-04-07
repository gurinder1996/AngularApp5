// pipe that formats due dates and shows overdue warning
// standalone pipe so we can import it directly in components
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dueDateLabel', standalone: true,
})

export class DueDateLabelPipe implements PipeTransform {

  // format the date and check if its overdue
  transform(value?: string,  locale: string = navigator.language): string {

      if (!value) return 'no due date';
      const d = new Date(value);
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const isOverdue = d < today;
      // format like Mar 4, 2026
      const label = d.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' });
      return isOverdue ? `overdue: ${label}` : label;
  }

}
