import { Brand } from './../../../core/models/brand.model';

export interface BrandState {
  brands: Brand[];
  searchTerm: string;
  loading: boolean;
  loaded: boolean;
  error: string | null;
}
