import { Component, input } from '@angular/core';
import { HttpResourceRef } from '@angular/common/http';

// wspólne stany pobierania danych: Loading / Error (+ Retry) / Empty / Success (treść z <ng-content>)
@Component({
  selector: 'app-load-state',
  template: `
    @if (resource().isLoading()) {
      <p role="status">Ładowanie danych…</p>
    } @else if (resource().error()) {
      <div role="alert">
        <p>Nie udało się pobrać danych.</p>
        <button type="button" (click)="resource().reload()">Spróbuj ponownie</button>
      </div>
    } @else if (empty()) {
      <p>{{ emptyText() }}</p>
    } @else {
      <ng-content />
    }
  `,
})
export class LoadState {
  readonly resource = input.required<HttpResourceRef<unknown>>();
  readonly empty = input(false);
  readonly emptyText = input('Brak danych.');
}
