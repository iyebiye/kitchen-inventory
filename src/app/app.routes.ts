import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';
import { MarketDashboardComponent } from './market/market-dashboard/market-dashboard.component';
import { AddItemComponent } from './market/add-item/add-item.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'market', component: MarketDashboardComponent },
  { path: 'add-item', component: AddItemComponent },
];