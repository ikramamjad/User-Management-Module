import { Routes } from '@angular/router';

export const userRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/users-list.component').then(
        (m) => m.UsersListComponent
      ),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./components/user-detail.component').then(
        (m) => m.UserDetailComponent
      ),
  },
];

