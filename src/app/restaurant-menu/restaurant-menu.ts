import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Restaurants } from '../services/restaurants';
import { LoadState } from '../shared/load-state';
import { CategoryProducts } from './category-products';

@Component({
  imports: [RouterLink, LoadState, CategoryProducts],
  selector: 'app-restaurant-menu',
  styleUrl: './restaurant-menu.scss',
  templateUrl: './restaurant-menu.html',
})
export class RestaurantMenu {
  private readonly restaurantsService = inject(Restaurants);

  readonly id = input.required<string>();

  // restauracja → jej menu → kategorie menu (produkty pobiera każda kategoria osobno)
  readonly restaurant = this.restaurantsService.details(() => Number(this.id()));
  readonly menus = this.restaurantsService.menus(() => Number(this.id()));
  readonly categories = this.restaurantsService.categories(() =>
    this.menus.hasValue() ? this.menus.value()[0]?.id : undefined,
  );
}
