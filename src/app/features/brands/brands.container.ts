import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';

import { BrandsComponent } from './brands.component';
import { Observable } from 'rxjs';
import { Brand } from '../../core/models/brand.model';
import { selectBrandsError, selectBrandsLoading, selectFilteredBrands } from '../store/brands/brand.selectors';
import { loadBrands } from '../store/brands/brand.actions';

@Component({
  selector: 'app-brands-container',
  standalone: true,
  imports: [BrandsComponent, AsyncPipe],
  template: `<app-brands [brands$]="brands$" [loading]="(loading$ | async) ?? false" [error]="(error$ | async) ?? null" />`,
  styles: [`
    :host {
      min-width: 100%;
    }
  `],
})
export class BrandsContainer implements OnInit {
  private store = inject(Store);

  brands$: Observable<Brand[]> = this.store.select(selectFilteredBrands);
  loading$: Observable<boolean> = this.store.select(selectBrandsLoading);
  error$: Observable<string | null> = this.store.select(selectBrandsError);

  ngOnInit(): void {
    this.store.dispatch(loadBrands());
  }
}


