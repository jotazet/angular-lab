import { HttpClient, httpResource } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { API_URL } from '../api';
import { Order, OrderStatus } from '../models/order';

@Service()
export class Orders {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/orders`;

  // admin: wszystkie zamówienia, najnowsze pierwsze
  all() {
    return httpResource<Order[]>(() => `${this.url}?_sort=createdAt&_order=desc`, { defaultValue: [] });
  }

  // klient: tylko jego zamówienia
  byUser(userId: () => number) {
    return httpResource<Order[]>(() => `${this.url}?userId=${userId()}&_sort=createdAt&_order=desc`, {
      defaultValue: [],
    });
  }

  details(id: () => number) {
    return httpResource<Order>(() => `${this.url}/${id()}`);
  }

  // POST /orders — json-server sam nadaje id
  create(order: Omit<Order, 'id' | 'status' | 'createdAt'>) {
    return this.http.post<Order>(this.url, { ...order, status: 'Nowe', createdAt: Date.now() });
  }

  changeStatus(id: number, status: OrderStatus) {
    return this.http.patch<Order>(`${this.url}/${id}`, { status });
  }
}
