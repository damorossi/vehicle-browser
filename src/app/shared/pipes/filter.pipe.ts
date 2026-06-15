import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'filter', standalone: true, pure: false })
export class FilterPipe implements PipeTransform {

  transform(items: any[], searchTerm: string, key: string): any[] {
    if (!searchTerm || !items) return items;
    const term = searchTerm.toLowerCase();
    return items.filter(item => item.Make_name?.toLowerCase().includes(term));
  }
}
