import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-vehicle-types-list',
  standalone: true,
  imports: [NgFor],
  templateUrl: './vehicle-types-list.component.html',
  styleUrl: './vehicle-types-list.component.scss'
})
export class VehicleTypesListComponent {
  @Input() vehicleTypes: any[] = [];



}
