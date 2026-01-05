import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-detail',
  template: `
    <h2>User Detail</h2>
    <p>Selected user id: {{ id }}</p>
  `,
  standalone: true,
})
export class UserDetailComponent {
  id: string | null;
  constructor(route: ActivatedRoute) {
    this.id = route.snapshot.paramMap.get('id');
  }
}
