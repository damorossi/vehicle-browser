import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, exhaustMap, filter, map, mergeMap, withLatestFrom } from 'rxjs/operators';

import * as actions from './brand.actions';
import { VehiclesService } from '../../../core/services/api-client.service';
import { Store } from '@ngrx/store';
import { BrandState } from './brand.state';
import { selectBrandsLoaded } from './brand.selectors';

@Injectable({
  providedIn: 'root',
})
export class BrandEffects {
  constructor(
    private actions$: Actions,
    private api: VehiclesService,
    private store: Store<BrandState>
  ) {}

  $loadBrands$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadBrands),
      withLatestFrom(this.store.select(selectBrandsLoaded)),
      filter(([_, loaded]) => !loaded),
      exhaustMap(() =>          // ← ignora disparos mientras hay una petición activa
      this.api.getAllBrands().pipe(

        map((brands) => actions.loadBrandsSuccess({ brands })),
        catchError((error) => of(actions.loadBrandsFailure({ error: error.message })))
      ))
    )
  );
}
