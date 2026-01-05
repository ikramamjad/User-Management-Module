import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'users',
    loadChildren: () =>
      import('./user-management/user.routes').then((m) => m.userRoutes),
  },
];
