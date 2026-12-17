import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth, UserRole } from '../auth/auth';

// Blocks every protected route when the user is not logged in.
export const authGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()) return true;
  return router.createUrlTree(['/login']);
};

// Checks the logged-in user's role against the roles allowed by a route.
export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(Auth);
  const router = inject(Router);
  const allowedRoles = route.data['roles'] as UserRole[] | undefined;
  const currentRole = auth.getRole();

  if (!currentRole) return router.createUrlTree(['/login']);
  if (allowedRoles?.includes(currentRole)) return true;

  // A logged-in user who tries another role's URL is sent to their own dashboard.
  return router.createUrlTree([auth.getDashboardRoute()]);
};

// Sends the generic /dashboard URL to the correct dashboard for the current role.
export const dashboardRedirectGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);
  return auth.isLoggedIn()
    ? router.parseUrl(auth.getDashboardRoute())
    : router.parseUrl('/login');
};
