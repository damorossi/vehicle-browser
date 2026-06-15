import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';

import { of } from 'rxjs';

import { BrandsComponent } from './brands.component';
import { BrandSearchBarComponent } from './components/brand-search-bar/brand-search-bar.component';

import { Brand } from '../../core/models/brand.model';

const mockBrands: Brand[] = [
  { Make_ID: 1, Make_Name: 'Toyota' },
  { Make_ID: 2, Make_Name: 'Ford' },
  { Make_ID: 3, Make_Name: 'Honda' },
];

describe('BrandsComponent', () => {
  let component: BrandsComponent;
  let fixture: ComponentFixture<BrandsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandsComponent, NoopAnimationsModule],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BrandsComponent);
    component = fixture.componentInstance;
    component.brands$ = of(mockBrands);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start with an empty searchTerm', () => {
    expect(component.searchTerm).toBe('');
  });

  describe('search filter', () => {
    it('should update searchTerm when BrandSearchBar emits a search event', () => {
      const searchBar = fixture.debugElement.query(By.directive(BrandSearchBarComponent));
      searchBar.componentInstance.search.emit('ford');
      fixture.detectChanges();

      expect(component.searchTerm).toBe('ford');
    });

    it('should clear searchTerm when an empty string is emitted', () => {
      component.searchTerm = 'ford';
      const searchBar = fixture.debugElement.query(By.directive(BrandSearchBarComponent));
      searchBar.componentInstance.search.emit('');
      fixture.detectChanges();

      expect(component.searchTerm).toBe('');
    });
  });
});
