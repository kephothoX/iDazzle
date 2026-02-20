/**
 * Server-side configuration for Angular SSR
 * 
 * This configuration uses the shared environment constants from environment.constants.ts
 * All API keys and configuration are managed in one place for consistency.
 * 
 * During SSR, this configuration is used instead of app.config.ts
 */

import { ApplicationConfig, provideZoneChangeDetection } from "@angular/core";
import { provideRouter } from "@angular/router";
import { provideHttpClient, withFetch } from "@angular/common/http";
import { provideClientHydration } from "@angular/platform-browser";
import { provideAnimations } from "@angular/platform-browser/animations";
import { routes } from "./app.routes";
import { APP_ENVIRONMENT, AppEnvironment } from "./app.config";
import { environmentConfig } from "./environment.constants";

// Server-side uses the same environment constants
// This ensures consistency between client and server configuration
const serverEnvironmentConfig: AppEnvironment = environmentConfig;

export const config: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withFetch()),
    provideClientHydration(),
    provideAnimations(),
    {
      provide: APP_ENVIRONMENT,
      useValue: serverEnvironmentConfig,
    },
  ],
};

// Export environment config for use in server.ts if needed
export { environmentConfig } from "./environment.constants";
