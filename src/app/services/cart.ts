import { Service, computed, signal } from '@angular/core';
import { Product, Restaurant } from '../models/restaurant';
import { CartItem } from '../models/order';

const CART_KEY = 'cart';

// kopia danych restauracji z chwili dodania produktu — koszyk nie musi pytać API
interface CartRestaurant {
  id: number;
  name: string;
  deliveryFee: number;
}

interface CartData {
  restaurant: CartRestaurant | null;
  items: CartItem[];
}

const EMPTY_CART: CartData = { restaurant: null, items: [] };

@Service()
export class Cart {
  private readonly data = signal<CartData>(this.load());

  readonly items = computed(() => this.data().items);
  readonly restaurant = computed(() => this.data().restaurant);

  // FR-04: podsumowanie
  readonly itemsTotal = computed(() => this.items().reduce((sum, item) => sum + item.price * item.quantity, 0));
  readonly deliveryFee = computed(() => (this.items().length > 0 ? (this.restaurant()?.deliveryFee ?? 0) : 0));
  readonly total = computed(() => this.itemsTotal() + this.deliveryFee());
  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));

  // FR-01 + FR-05: zwraca false, jeśli użytkownik anulował dodawanie
  add(restaurant: Restaurant, product: Product): boolean {
    const current = this.data();
    if (current.items.length > 0 && current.restaurant?.id !== restaurant.id) {
      const replace = confirm(
        'Koszyk zawiera produkty z innej restauracji.\n\n' +
          'OK — anuluj bieżące zamówienie i dodaj nowy produkt\n' +
          'Anuluj — anuluj dodawanie nowego produktu',
      );
      if (!replace) {
        return false;
      }
      this.clear();
    }

    const existing = this.data().items.find((item) => item.productId === product.id);
    if (existing) {
      this.setQuantity(product.id, existing.quantity + 1);
    } else {
      this.save({
        restaurant: { id: restaurant.id, name: restaurant.name, deliveryFee: restaurant.deliveryFee },
        items: [...this.data().items, { productId: product.id, name: product.name, price: product.price, quantity: 1 }],
      });
    }
    return true;
  }

  // FR-02: ilość (0 lub mniej = usunięcie)
  setQuantity(productId: number, quantity: number): void {
    if (!Number.isInteger(quantity) || quantity < 1) {
      this.remove(productId);
      return;
    }
    this.save({
      ...this.data(),
      items: this.data().items.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
    });
  }

  // FR-03: usuwanie
  remove(productId: number): void {
    const items = this.data().items.filter((item) => item.productId !== productId);
    this.save({ restaurant: items.length > 0 ? this.data().restaurant : null, items });
  }

  clear(): void {
    this.save(EMPTY_CART);
  }

  private save(data: CartData): void {
    this.data.set(data);
    localStorage.setItem(CART_KEY, JSON.stringify(data));
  }

  // koszyk zapisany w starym formacie (sprzed API) traktujemy jak pusty
  private load(): CartData {
    const saved: Partial<CartData> | null = JSON.parse(localStorage.getItem(CART_KEY) ?? 'null');
    return saved?.restaurant && saved.items ? (saved as CartData) : EMPTY_CART;
  }
}
