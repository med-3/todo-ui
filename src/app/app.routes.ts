import { Routes } from '@angular/router';
import { CallbackComponent } from './auth/callback/callback/callback.component';
import { LoginComponent } from './auth/login/login/login.component';

    export const routes: Routes = [
        {path:'callback', component: CallbackComponent},
        {path:'login', component: LoginComponent},
     {path:'', redirectTo: 'login', pathMatch: 'full' },
     {path:'**', redirectTo: 'login' },
    ];
