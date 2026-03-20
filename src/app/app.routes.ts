import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home',     loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent)           },
  { path: 'forms',    loadComponent: () => import('./pages/forms/forms').then(m => m.FormsPageComponent)     },
  { path: 'data',     loadComponent: () => import('./pages/data/data').then(m => m.DataPageComponent)       },
  { path: 'buttons',  loadComponent: () => import('./pages/buttons/buttons').then(m => m.ButtonsPageComponent) },
  { path: 'panels',   loadComponent: () => import('./pages/panels/panels').then(m => m.PanelsPageComponent)   },
  { path: 'overlays', loadComponent: () => import('./pages/overlays/overlays').then(m => m.OverlaysPageComponent) },
  { path: 'menus',    loadComponent: () => import('./pages/menus/menus').then(m => m.MenusPageComponent)     },
  { path: 'messages', loadComponent: () => import('./pages/messages/messages').then(m => m.MessagesPageComponent) },
  { path: 'media',    loadComponent: () => import('./pages/media/media').then(m => m.MediaPageComponent)     },
];
