import { createReducer, on } from '@ngrx/store';

import * as actions from './brand.actions';
import { initialBrandState } from './brand.state';

export const brandReducer = createReducer(
  initialBrandState,

  on(actions.loadBrands, (state) => {
    if (state.loaded) return state;
    return {
      ...state,
      loading: true,
      loaded: false,
      error: null,
    };
  }),

  on(actions.loadBrandsSuccess, (state, { brands }) => ({
    ...state,
    brands,
    loading: false,
    loaded: true,
    error: null,
  })),

  on(actions.loadBrandsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(actions.searchItem, (state, { searchTerm }) => ({
    ...state,
    searchTerm,
  })),
);
