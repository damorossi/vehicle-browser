import { createAction, props } from '@ngrx/store';

import { Brand } from '../../../core/models/brand.model';

export const loadBrands = createAction('[Brand] loadBrands');
export const loadBrandsSuccess = createAction('[Brand] loadBrands Success', props<{ brands: Brand[] }>());
export const loadBrandsFailure = createAction('[Brand] loadBrands Failure', props<{ error: string }>());
export const searchItem = createAction('[Brand] searchItem', props<{ searchTerm: string }>());
