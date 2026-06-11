import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';

import { BrandDetailComponent } from './brand-detail.component';

@Component({
  selector: 'app-brand-detail-container',
  standalone: true,
  imports: [BrandDetailComponent],
  template: `<app-brand-detail />`,
})
export class BrandDetailContainer implements OnInit {
  private store = inject(Store);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    const brandId = Number(this.route.snapshot.paramMap.get('id'));
    // dispatch loadBrandDetail({ brandId })
  }
}
