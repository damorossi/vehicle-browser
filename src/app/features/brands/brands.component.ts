import { Component, Input } from '@angular/core';
import { Brand } from '../../core/models/brand.model';
import { Observable } from 'rxjs';
import { AsyncPipe, NgForOf } from '@angular/common';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [NgForOf, AsyncPipe],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent {
  @Input() brands$: Observable<Brand[]> = new Observable<Brand[]>();
  @Input() loading: boolean = false;
  @Input() error: string | null = null;

  trackByBrandId(_index: number, brand: Brand): number {
    return brand.Make_ID;
  }
}
