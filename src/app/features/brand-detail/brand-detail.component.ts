import { ChangeDetectionStrategy, Component, inject, Input, OnInit } from '@angular/core';
import { Location, NgFor } from '@angular/common';
import { BrandDetailState } from '../store/brand-detail/brand-detail.state';
import { ActivatedRoute } from '@angular/router';

export type BrandDetailEntry = BrandDetailState['entities'][number] | null;

@Component({
  selector: 'app-brand-detail',
  standalone: true,
  imports: [NgFor],
  templateUrl: './brand-detail.component.html',
  styleUrl: './brand-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private location = inject(Location);

  @Input() brandDetail: BrandDetailEntry = null;
  @Input() loading: boolean | null = false;
  brandId = Number(this.route.snapshot.paramMap.get('id'));



  ngOnInit(): void {
    console.log('item', this.brandDetail)
  }

  goBack(): void {
    this.location.back();
  }

}
