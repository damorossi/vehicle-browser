import { Model } from '../../../core/models/model.model';
import { VehicleType } from '../../../core/models/vehicle.model';

export interface BrandDetailState {
  entities: Record<
    number,
    {
      vehiclesTypes: VehicleType[];
      models: Model[];
      loading: boolean;
      loaded: boolean;
      error: string | null;
    }
  >;
}

export const initialBrandDetailState: BrandDetailState = {
  entities: {},
};
