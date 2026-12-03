import { HttpClient, httpResource } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { API_URL } from '../api';
import { Category, Menu, Product, Restaurant } from '../models/restaurant';

// dane z formularza admina (bez id i ratingu — tych admin nie edytuje)
export type RestaurantFormData = Omit<Restaurant, 'id' | 'rating'>;

// odczyt: metody zwracają httpResource — wołamy je w polu komponentu (kontekst wstrzykiwania)
// zapis: HttpClient zwraca Observable — subskrybujemy w obsłudze kliknięcia
@Service()
export class Restaurants {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/restaurants`;

  // GET /restaurants
  list() {
    return httpResource<Restaurant[]>(() => this.url, { defaultValue: [] });
  }

  // GET /restaurants/:id — zmiana id = nowe zapytanie
  details(id: () => number) {
    return httpResource<Restaurant>(() => `${this.url}/${id()}`);
  }

  // GET /restaurants/:id/menus
  menus(restaurantId: () => number) {
    return httpResource<Menu[]>(() => `${this.url}/${restaurantId()}/menus`, { defaultValue: [] });
  }

  // GET /menus/:id/categories — undefined = menu jeszcze nieznane, nie wysyłamy zapytania
  categories(menuId: () => number | undefined) {
    return httpResource<Category[]>(
      () => {
        const id = menuId();
        return id === undefined ? undefined : `${API_URL}/menus/${id}/categories`;
      },
      { defaultValue: [] },
    );
  }

  // GET /categories/:id/products
  products(categoryId: () => number) {
    return httpResource<Product[]>(() => `${API_URL}/categories/${categoryId()}/products`, { defaultValue: [] });
  }

  // GET /products/:id
  product(id: () => number) {
    return httpResource<Product>(() => `${API_URL}/products/${id()}`);
  }

  getOne(id: number) {
    return this.http.get<Restaurant>(`${this.url}/${id}`);
  }

  create(formData: RestaurantFormData) {
    return this.http.post<Restaurant>(this.url, { ...formData, rating: 0 });
  }

  update(id: number, formData: RestaurantFormData) {
    return this.http.patch<Restaurant>(`${this.url}/${id}`, formData);
  }

  // dezaktywacja nie usuwa restauracji, tylko zmienia isActive na false
  deactivate(id: number) {
    return this.http.patch<Restaurant>(`${this.url}/${id}`, { isActive: false });
  }
}
