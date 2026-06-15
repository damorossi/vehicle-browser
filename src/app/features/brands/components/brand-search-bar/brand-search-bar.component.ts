import { Component, EventEmitter, Output } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-brand-search-bar',
  standalone: true,
  imports: [MatInputModule],
  templateUrl: './brand-search-bar.component.html',
  styleUrl: './brand-search-bar.component.scss'
})
export class BrandSearchBarComponent {
  @Output() search = new EventEmitter<string>();


  handleChange = (value: string) => {
    this.search.emit(value);
  }
}
