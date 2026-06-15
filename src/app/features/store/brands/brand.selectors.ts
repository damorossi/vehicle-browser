import { createFeatureSelector, createSelector } from '@ngrx/store';

import { BrandState } from './brand.state';

const selectBrandState = createFeatureSelector<BrandState>('brands');

export const selectAllBrands = createSelector(selectBrandState, (s) => s.brands);
export const selectBrandsLoaded = createSelector(selectBrandState, (s) => s.loaded);
export const selectBrandsLoading = createSelector(selectBrandState, (s) => s.loading);
export const selectBrandsError = createSelector(selectBrandState, (s) => s.error);
