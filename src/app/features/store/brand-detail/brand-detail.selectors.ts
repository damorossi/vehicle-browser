import { createFeatureSelector, createSelector } from '@ngrx/store';

import { BrandDetailState } from './brand-detail.state';

const selectBrandDetailState = createFeatureSelector<BrandDetailState>('brandDetail');

const selectBrandDetailEntities = createSelector(
  selectBrandDetailState,
  (state) => state.entities
);

export const selectBrandDetailEntry = (brandId: number) =>
  createSelector(selectBrandDetailEntities, (entities) => entities[brandId] ?? null);

export const selectBrandDetailLoading = (brandId: number) =>
  createSelector(selectBrandDetailEntry(brandId), (entry) => entry?.loading ?? false);

export const selectBrandDetailLoaded = (brandId: number) =>
  createSelector(selectBrandDetailEntry(brandId), (entry) => entry?.loaded ?? false);
