import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Restaurants } from '../services/restaurants';
import { LoadState } from '../shared/load-state';

// produkty jednej kategorii — każda kategoria ma własne Loading / Error / Empty
@Component({
  imports: [RouterLink, LoadState],
  selector: 'app-category-products',
  styleUrl: './category-products.scss',
  template: `
    <app-load-state [resource]="products" [empty]="products.hasValue() && products.value().length === 0" emptyText="Brak produktów.">
      <ul class="products">
        @for (product of products.hasValue() ? products.value() : []; track product.id) {
          <li>
            <a
              class="product"
              [class.unavailable]="!product.isAvailable"
              [routerLink]="['/restaurant', restaurantId(), 'menu', product.id]"
            >
              <span class="name">{{ product.name }}</span>
              @if (!product.isAvailable) {
                <span class="badge">Niedostępny</span>
              }
              <span class="price">{{ product.price }} zł</span>
            </a>
          </li>
        }
      </ul>
    </app-load-state>
  `,
})
export class CategoryProducts {
  readonly categoryId = input.required<number>();
  readonly restaurantId = input.required<number>();

  // GET /categories/:id/products
  readonly products = inject(Restaurants).products(() => this.categoryId());
}
