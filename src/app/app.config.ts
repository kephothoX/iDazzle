import {
  ApplicationConfig,
  InjectionToken,
  provideZoneChangeDetection,
} from "@angular/core";
import { provideRouter } from "@angular/router";
import { provideHttpClient, withFetch } from "@angular/common/http";
import { provideAnimations } from "@angular/platform-browser/animations";
import { routes } from "./app.routes";
import { environmentConfig, EnvironmentConfig } from "./environment.constants";

export interface AppEnvironment extends EnvironmentConfig { }

export const APP_ENVIRONMENT = new InjectionToken<AppEnvironment>(
  "app.environment",
);

// Frontend configuration - uses shared environment constants
// For server-side rendering, app.config.server.ts provides the same config
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withFetch()),
    provideAnimations(),
    {
      provide: APP_ENVIRONMENT,
      useValue: environmentConfig,
    },
  ],
};
