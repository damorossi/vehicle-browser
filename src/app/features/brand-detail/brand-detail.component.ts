import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { BrandDetailState } from '../store/brand-detail/brand-detail.state';
import { VehicleTypesListComponent } from './components/vehicle-types-list/vehicle-types-list.component';
import { ModelsListComponent } from './components/models-list/models-list.component';

export type BrandDetailEntry = BrandDetailState['entities'][number] | null;

@Component({
  selector: 'app-brand-detail',
  standalone: true,
  imports: [VehicleTypesListComponent, ModelsListComponent, RouterLink, MatButtonModule],
  templateUrl: './brand-detail.component.html',
  styleUrl: './brand-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandDetailComponent {
  @Input() brandDetail: BrandDetailEntry = null;
  @Input() loading: boolean | null = false;
}
