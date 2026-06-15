import { Component, inject , Input } from '@angular/core';
import { Router } from '@angular/router';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatListModule } from '@angular/material/list';
import { Brand } from '../../core/models/brand.model';
import { Observable } from 'rxjs';
import { AsyncPipe, NgForOf } from '@angular/common';
import { BrandSearchBarComponent } from './components/brand-search-bar/brand-search-bar.component';
import { FilterPipe } from '../../shared/pipes/filter.pipe';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [AsyncPipe, ScrollingModule, MatListModule, BrandSearchBarComponent, FilterPipe],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent {
  private router = inject (Router);
  @Input() brands$: Observable<Brand[]> = new Observable<Brand[]>();
  @Input() loading: boolean = false;
  @Input() error: string | null = null;

  searchTerm: string = '';

  trackByBrandId(_index: number, brand: Brand): number {
    return brand.Make_ID;
  }

  navigateToDetail = (brand: Brand) => {
       this.router.navigate([`/brand/${brand.Make_ID}`]);
  }
}
