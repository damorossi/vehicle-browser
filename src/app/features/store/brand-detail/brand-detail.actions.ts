import { createAction, props } from '@ngrx/store';

export const loadBrandDetail = createAction('[Brand Detail] loadBrandDetail', props<{ brandId: number }>());
export const loadBrandDetailSuccess = createAction(
  '[Brand Detail] loadBrandDetail Success',
  props<{ brandId: number; vehicleTypes: any[]; models: any[] }>(),
);
export const loadBrandDetailFailure = createAction(
  '[Brand Detail Failure] loadBrandDetailFailure Failure',
  props<{ brandId: number; error: string }>(),
);
