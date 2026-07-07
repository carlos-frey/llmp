import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'avaliacao',
    loadComponent: () => import('./benchmark/benchmark.component').then(m => m.BenchmarkComponent)
  }
];
