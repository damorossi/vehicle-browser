import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { BrandSearchBarComponent } from './brand-search-bar.component';

describe('BrandSearchBarComponent', () => {
  let component: BrandSearchBarComponent;
  let fixture: ComponentFixture<BrandSearchBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandSearchBarComponent, NoopAnimationsModule],
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BrandSearchBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
