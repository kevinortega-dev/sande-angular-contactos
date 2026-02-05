import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { ContactosListComponent } from './pages/contactos/contactos-list/contactos-list.component';
import { ContactoFormComponent } from './pages/contactos/contacto-form/contacto-form.component';

import { authGuard } from './core/guards/auth.guard';
import { perfilGuard } from './core/guards/perfil.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },

  // Pública
  { path: 'login', component: LoginComponent },

  // Protegidas
  { path: 'contactos', component: ContactosListComponent, canActivate: [authGuard] },

  // Perfil 1/2
  {
    path: 'contactos/nuevo',
    component: ContactoFormComponent,
    canActivate: [authGuard, perfilGuard],
    data: { allowedProfiles: ['1', '2'] }
  },
  {
    path: 'contactos/:id/editar',
    component: ContactoFormComponent,
    canActivate: [authGuard, perfilGuard],
    data: { allowedProfiles: ['1', '2'] }
  },

  { path: '**', redirectTo: 'login' }
];
