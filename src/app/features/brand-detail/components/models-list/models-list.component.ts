import { Component, Input } from '@angular/core';
import { Model } from '../../../../core/models/model.model';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-models-list',
  standalone: true,
  imports: [NgFor],
  templateUrl: './models-list.component.html',
  styleUrl: './models-list.component.scss'
})
export class ModelsListComponent {
@Input() models: Model[] = [];
}
