import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/brands/brands.container').then((m) => m.BrandsContainer),
  },
  {
    path: 'brand/:id',
    loadComponent: () => import('./features/brand-detail/brand-detail.component').then((m) => m.BrandDetailComponent),
  },
  { path: '**', redirectTo: '' },
];
