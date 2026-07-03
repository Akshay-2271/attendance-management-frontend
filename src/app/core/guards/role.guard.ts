import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot
) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const currentUser = authService.getCurrentUser();

  if (!currentUser) {
    router.navigate(['/login']);
    return false;
  }

  const expectedRole = route.data['role'];

  if (currentUser.role === expectedRole) {
    return true;
  }

  // Redirect user based on their role
  if (currentUser.role === 'manager') {
    router.navigate(['/manager']);
  } else {
    router.navigate(['/staff']);
  }

  return false;
};