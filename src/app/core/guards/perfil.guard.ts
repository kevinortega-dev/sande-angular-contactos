import { CanActivateFn, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const perfilGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const perfil = auth.getPerfil();
  const allowed = route.data?.['allowedProfiles'] as string[] | undefined;

  if (!perfil) {
    router.navigate(['/login']);
    return false;
  }

  if (!allowed || allowed.includes(perfil)) return true;

  router.navigate(['/contactos']);
  return false;
};
