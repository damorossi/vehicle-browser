import { createFeatureSelector, createSelector } from '@ngrx/store';

import { BrandState } from './brand.state';

const selectBrandState = createFeatureSelector<BrandState>('brands');

export const selectAllBrands = createSelector(selectBrandState, (s) => s.brands);
export const selectBrandsLoaded = createSelector(selectBrandState, (s) => s.loaded);
export const selectSearchTerm = createSelector(selectBrandState, (s) => s.searchTerm);
export const selectBrandsLoading = createSelector(selectBrandState, (s) => s.loading);
export const selectBrandsError = createSelector(selectBrandState, (s) => s.error);
export const selectFilteredBrands = createSelector(
  selectAllBrands,
  selectSearchTerm,
  (brands, searchTerm) => {
    if (!searchTerm.trim()) return brands;
    const lower = searchTerm.toLowerCase();
    return brands.filter(b => b.Make_Name.toLowerCase().includes(lower));
  }
);
