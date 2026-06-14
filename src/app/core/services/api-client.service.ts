import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Brand } from "../models/brand.model";
import { map, Observable } from "rxjs";
import { VehicleType } from "../models/vehicle.model";
import { Model } from "../models/model.model";

const BASE = 'https://vpic.nhtsa.dot.gov/api/';

@Injectable({providedIn: 'root'})
export class VehiclesService {
  private _http = inject(HttpClient);

  getAllBrands = () : Observable<Brand[]>=> {
    return this._http
      .get<{ Results: Brand[]}>(`${BASE}vehicles/getallmakes?format=json`)
      .pipe(map((response) => response.Results));
  }

  getVehicleTypesForBrand = (brandId: number): Observable<VehicleType[]> => {
    return this._http.get<{ Results: VehicleType[]}>(`${BASE}vehicles/GetVehicleTypesForMakeId/${brandId}?format=json`)
    .pipe(map((response) => response.Results));
  }


  getModelsForBrand = (brandId: number) : Observable<Model[]> =>  {
    return this._http.get<{ Results: Model[]}>(`${BASE}vehicles/GetModelsForMakeId/${brandId}?format=json`)
    .pipe(map((response) => response.Results));
  }
}
