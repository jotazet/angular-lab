import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Restaurants } from '../services/restaurants';
import { LoadState } from '../shared/load-state';

@Component({
  imports: [RouterLink, LoadState],
  selector: 'app-restaurant-details',
  styleUrl: './restaurant-details.scss',
  templateUrl: './restaurant-details.html',
})
export class RestaurantDetails {
  // wartość ":id" z adresu (np. /restaurant/3) — działa dzięki withComponentInputBinding()
  readonly id = input.required<string>();

  // GET /restaurants/:id
  readonly restaurant = inject(Restaurants).details(() => Number(this.id()));
}
