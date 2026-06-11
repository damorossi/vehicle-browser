import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';

import { BrandsComponent } from './brands.component';

@Component({
  selector: 'app-brands-container',
  standalone: true,
  imports: [BrandsComponent],
  template: `<app-brands />`,
})
export class BrandsContainer implements OnInit {
  private store = inject(Store);

  ngOnInit(): void {
    // dispatch loadBrands
  }
}
