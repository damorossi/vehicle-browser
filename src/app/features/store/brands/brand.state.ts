import { Brand } from './../../../core/models/brand.model';

export interface BrandState {
  brands: Brand[];
  loading: boolean;
  loaded: boolean;
  error: string | null;
}

export const initialBrandState: BrandState = {
  brands: [],
  loading: false,
  loaded: false,
  error: null,
};
