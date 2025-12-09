import { Routes } from '@angular/router';
import { Login } from './vistas/login/login';
import { NuevoComponent } from './vistas/nuevo/nuevo';
import { Editar } from './vistas/editar/editar';
import { Dashboard } from './vistas/dashboard/dashboard';
import { PagoComponent } from './vistas/pago/pago';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'nuevo', component: NuevoComponent},
  { path: 'editar', component: Editar},
  { path: 'dashboard', component: Dashboard},
  { path: 'pago', component: PagoComponent }
];

export const routesComponents = [Login, NuevoComponent, Editar, Dashboard ]
