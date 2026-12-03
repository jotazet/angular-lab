import { Component, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Restaurants } from '../services/restaurants';
import { Cart } from '../services/cart';
import { LoadState } from '../shared/load-state';

@Component({
  imports: [RouterLink, LoadState],
  selector: 'app-product-details',
  styleUrl: './product-details.scss',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private readonly restaurantsService = inject(Restaurants);
  private readonly cart = inject(Cart);

  // oba parametry z adresu /restaurant/:id/menu/:productId
  readonly id = input.required<string>();
  readonly productId = input.required<string>();

  // GET /products/:id + GET /restaurants/:id (koszyk potrzebuje nazwy i kosztu dostawy)
  readonly product = this.restaurantsService.product(() => Number(this.productId()));
  readonly restaurant = this.restaurantsService.details(() => Number(this.id()));

  readonly added = signal(false);

  addToCart(): void {
    if (this.product.hasValue() && this.restaurant.hasValue()) {
      this.added.set(this.cart.add(this.restaurant.value(), this.product.value()));
    }
  }
}
