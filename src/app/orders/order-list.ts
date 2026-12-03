import { Component, inject } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Orders } from '../services/orders';
import { Users } from '../services/users';
import { LoadState } from '../shared/load-state';

// FR-01: klient widzi listę SWOICH zamówień
@Component({
  imports: [RouterLink, DatePipe, DecimalPipe, LoadState],
  selector: 'app-order-list',
  styleUrl: '../admin/user-list/user-list.scss',
  template: `
    <h1>Moje zamówienia</h1>
    <app-load-state [resource]="myOrders" [empty]="myOrders.hasValue() && myOrders.value().length === 0" emptyText="Nie masz jeszcze zamówień.">
      <table>
        <thead>
          <tr><th>Nr</th><th>Data</th><th>Restauracja</th><th>Kwota</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          @for (order of myOrders.hasValue() ? myOrders.value() : []; track order.id) {
            <tr>
              <td>{{ order.id }}</td>
              <td>{{ order.createdAt | date: 'dd.MM.yyyy HH:mm' }}</td>
              <td>{{ order.restaurantName }}</td>
              <td>{{ order.total | number: '1.2-2' }} zł</td>
              <td>{{ order.status }}</td>
              <td><a [routerLink]="['/orders', order.id]">Szczegóły</a></td>
            </tr>
          }
        </tbody>
      </table>
    </app-load-state>
  `,
})
export class OrderList {
  private readonly users = inject(Users);

  // GET /orders?userId=… — sortuje serwer (najnowsze pierwsze)
  readonly myOrders = inject(Orders).byUser(() => this.users.currentUser()?.id ?? -1);
}
