// custom pipe to shorten long text
// works like {{ description | truncate:140 }}
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate', standalone: true
})

export class TruncatePipe implements PipeTransform {

  // cut the string down to the limit and add trail dots
  transform(value: string | undefined, limit = 120, trail = '...'): string {

    if (!value)  return '';
    return value.length > limit ? value.slice(0, limit).trimEnd() + trail : value;
  }

}
