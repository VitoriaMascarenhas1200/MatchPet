import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

// Só o administrador entra: quem não está logado vai ao login, e usuário comum volta à home.
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLogado()) {
    return router.createUrlTree(['/login']);
  }
  return authService.isAdmin() ? true : router.createUrlTree(['/home']);
};