
import { provideOAuthClient, OAuthService } from 'angular-oauth2-oidc';
import { authConfig } from './auth/auth.config';
import { provideHttpClient } from '@angular/common/http';
import { APP_INITIALIZER, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';



export const appConfig = {
  providers: [
    provideOAuthClient(),
    provideRouter(routes),
    provideHttpClient(),
    {
      provide: APP_INITIALIZER,
      useFactory: () => {
        const oauth = inject(OAuthService);
        const platformId = inject(PLATFORM_ID);
        return async () => {
          if (!isPlatformBrowser(platformId)) return; // skip on server
          oauth.configure(authConfig);
          await oauth.loadDiscoveryDocument();
          await oauth.tryLoginImplicitFlow();
        };
      },
      multi: true
    }
  ]
};