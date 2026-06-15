import { createReducer, on } from '@ngrx/store';

import * as actions from './brand-detail.actions';
import { initialBrandDetailState } from './brand-detail.state';

export const brandDetailReducer = createReducer(
  initialBrandDetailState,

  on(actions.loadBrandDetail, (state, { brandId }) => {
    if (state.entities[brandId]?.loaded) return state;
    return {
      ...state,
      entities: {
        ...state.entities,
        [brandId]: {
          ...state.entities[brandId],
          vehiclesTypes: state.entities[brandId]?.vehiclesTypes ?? [],
          models: state.entities[brandId]?.models ?? [],
          loading: true,
          loaded: false,
          error: null,
        },
      },
    };
  }),
  on(actions.loadBrandDetailSuccess, (state, { brandId, vehicleTypes, models }) => ({
    ...state,
    entities: {
      ...state.entities,
      [brandId]: {
        vehiclesTypes: vehicleTypes,
        models,
        loading: false,
        loaded: true,
        error: null,
      },
    },
  })),
  on(actions.loadBrandDetailFailure, (state, { brandId, error }) => ({
    ...state,
    entities: {
      ...state.entities,
      [brandId]: {
        ...state.entities[brandId],
        loading: false,
        loaded: false,
        error,
      },
    },
  })),
);
