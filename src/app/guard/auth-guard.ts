import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLogado()) {
    return true;
  }

  // Manda para o login e lembra para onde a pessoa queria ir.
  return router.createUrlTree(['/login'], { queryParams: { redirect: state.url } });
};