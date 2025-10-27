
import {environment} from '../../environments/environment';
import { AuthConfig } from 'angular-oauth2-oidc';


// src/app/auth/auth.config.ts
const origin = (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:4200');

export const authConfig = {
  issuer: `https://cognito-idp.${environment.cognito.region}.amazonaws.com/${environment.cognito.userPoolId}`,
  clientId: environment.cognito.clientId,
  redirectUri: origin + '/callback',
  responseType: 'token',
  scope: 'openid phone email',
  oidc: true,
  showDebugInformation: !environment.production,
  sessionChecksEnabled: true,
  clearHashAfterLogin: true,
  skipIssuerCheck: false,
  strictDiscoveryDocumentValidation: false,
  logoutUrl: `${environment.cognito.domain}/logout?client_id=${environment.cognito.clientId}&logout_uri=${encodeURIComponent(origin)}`
};