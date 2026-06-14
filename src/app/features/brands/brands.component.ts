import { Component, inject , Input } from '@angular/core';
import { Router } from '@angular/router';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatListModule } from '@angular/material/list'; // 1. Importar el módulo

import { Brand } from '../../core/models/brand.model';
import { Observable } from 'rxjs';
import { AsyncPipe, NgForOf } from '@angular/common';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [ AsyncPipe, ScrollingModule, MatListModule ],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent {
  private router = inject (Router);
  @Input() brands$: Observable<Brand[]> = new Observable<Brand[]>();
  @Input() loading: boolean = false;
  @Input() error: string | null = null;

  trackByBrandId(_index: number, brand: Brand): number {
    return brand.Make_ID;
  }

  navigateToDetail = (brand: Brand) => {
       this.router.navigate([`/brand/${brand.Make_ID}`]);
  }
}
