import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'remote',
    loadComponent: () => loadRemoteModule('poc-remote', './Component').then(m => m.App),
  },
];
