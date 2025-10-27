import { OAuthService } from "angular-oauth2-oidc";
import { environment } from "../../environments/environment";
import { Injectable } from "@angular/core";

//  login logout and token management
@Injectable({ providedIn: 'root' })
export class AuthService {

    constructor(private readonly oauth: OAuthService) {}

    login(): void {
        this.oauth.initLoginFlow(); // implicit flow redirect to Hosted UI
      }

      logout(): void {
        const clientId = this.oauth.clientId ?? environment.cognito.clientId;
        const domain = environment.cognito.domain.replace(/\/$/, '');
        const logoutUri = encodeURIComponent(window.location.origin);
        // Hosted UI logout URL
        const url = `${domain}/logout?client_id=${encodeURIComponent(clientId)}&logout_uri=${logoutUri}`;
        this.oauth.logOut(); // clear local tokens
        window.location.href = url; // redirect to Cognito logout
      }  

      isAuthenticated(): boolean {
        return this.oauth.hasValidIdToken() || this.oauth.hasValidAccessToken();
      }
    
      getUserClaims():
        | { [key: string]: unknown }
        | null {
        const claims = this.oauth.getIdentityClaims();
        return claims ? (claims as Record<string, unknown>) : null;
      }
      

}