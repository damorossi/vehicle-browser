import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { forkJoin, of } from 'rxjs';
import { catchError, filter, map, switchMap, take } from 'rxjs/operators';

import * as actions from './brand-detail.actions';
import { VehiclesService } from '../../../core/services/api-client.service';
import { Store } from '@ngrx/store';
import { BrandDetailState } from './brand-detail.state';
import { selectBrandDetailEntry } from './brand-detail.selectors';

@Injectable({
  providedIn: 'root',
})
export class BrandDetailEffects {
  constructor(
    private actions$: Actions,
    private api: VehiclesService,
    private store: Store<BrandDetailState>
  ) {}

  loadBrandDetail$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadBrandDetail),
      switchMap(action =>
        this.store.select(selectBrandDetailEntry(action.brandId)).pipe(
          take(1),
          filter(entry => !entry || !entry.loaded),
          switchMap(() =>
            forkJoin({
              vehicleTypes: this.api.getVehicleTypesForBrand(action.brandId),
              models: this.api.getModelsForBrand(action.brandId),
            }).pipe(
              map(({ vehicleTypes, models }) =>
                actions.loadBrandDetailSuccess({ brandId: action.brandId, vehicleTypes, models })
              ),
              catchError(error =>
                of(actions.loadBrandDetailFailure({ brandId: action.brandId, error: error.message }))
              )
            )
          )
        )
      )
    )
  );
}
