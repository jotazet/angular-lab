import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef, Injector, runInInjectionContext } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Restaurants } from './restaurants';

describe('Restaurants', () => {
  let service: Restaurants;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Restaurants);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  // httpResource trzeba utworzyć w kontekście wstrzykiwania
  const create = <T>(fn: () => T) => runInInjectionContext(TestBed.inject(Injector), fn);

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loads restaurants from the API', async () => {
    const list = create(() => service.list());
    TestBed.tick();
    expect(list.isLoading()).toBe(true);

    httpTesting.expectOne('http://localhost:3000/restaurants').flush([{ id: 1, name: 'Test' }]);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(list.isLoading()).toBe(false);
    expect(list.value()).toEqual([{ id: 1, name: 'Test' }]);
  });

  it('exposes an error when the API fails', async () => {
    const list = create(() => service.list());
    TestBed.tick();

    httpTesting.expectOne('http://localhost:3000/restaurants').flush('x', { status: 500, statusText: 'Error' });
    await TestBed.inject(ApplicationRef).whenStable();

    expect(list.error()).toBeTruthy();
  });
});
