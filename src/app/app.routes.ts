import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login'; 
import { DashboardComponent } from './pages/dashboard/dashboard';
import { OrderListComponent } from './pages/order-list/order-list'; 
import { OrderCreateComponent } from './pages/order-create/order-create';
import { OrderDetailComponent } from './pages/order-detail/order-detail'; 
import { TrackingComponent } from './pages/tracking/tracking';
import { MainLayoutComponent } from './layout/main-layout/main-layout';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'orders', component: OrderListComponent },
      { path: 'orders/create', component: OrderCreateComponent },
      { path: 'orders/:id', component: OrderDetailComponent },
      { path: 'tracking', component: TrackingComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
