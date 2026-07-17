import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'sensors',
    pathMatch: 'full'
  },
  {
    path: 'sensors',
    loadComponent: () => import('./features/sensors/pages/sensors-dashboard/sensors-dashboard.page').then(m => m.SensorsDashboardPage)
  }
];
