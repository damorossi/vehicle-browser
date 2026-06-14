import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';

import { BrandDetailComponent } from './brand-detail.component';
import { loadBrandDetail } from '../store/brand-detail/brand-detail.actions';
import { Observable } from 'rxjs';
import { selectBrandDetailEntry, selectBrandDetailLoading } from '../store/brand-detail/brand-detail.selectors';
import { BrandDetailEntry } from './brand-detail.component';

@Component({
  selector: 'app-brand-detail-container',
  standalone: true,
  imports: [BrandDetailComponent, AsyncPipe],
  template: `<app-brand-detail [brandDetail]="(brandDetail$ | async)" [loading]="(loading$ | async)" />`,
})
export class BrandDetailContainer implements OnInit {
  private store = inject(Store);
  private route = inject(ActivatedRoute);

  brandDetail$!: Observable<BrandDetailEntry>;
  loading$!: Observable<boolean>;

  ngOnInit(): void {
    const brandId = Number(this.route.snapshot.paramMap.get('id'));
    this.brandDetail$ = this.store.select(selectBrandDetailEntry(brandId));
    this.loading$ = this.store.select(selectBrandDetailLoading(brandId));
    this.store.dispatch(loadBrandDetail({ brandId }));
  }
}
