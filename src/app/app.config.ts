import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { BrandDetailEffects } from './features/store/brand-detail/brand-detail.effects';
import { brandDetailReducer } from './features/store/brand-detail/brand-detail.reducer';
import { BrandEffects } from './features/store/brands/brand.effects';
import { brandReducer } from './features/store/brands/brand.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideStore({
      brands: brandReducer,
      brandDetail: brandDetailReducer,
    }),
    provideEffects([BrandEffects, BrandDetailEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
  ],
};
