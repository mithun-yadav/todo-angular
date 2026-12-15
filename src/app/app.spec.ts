import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { App } from './app';
import { appConfig } from './app.config';
import { LoadingServices } from './core/loading.service';

const productsUrl = 'https://dummyjson.com/products';
const product = {
  id: 1,
  title: 'Desk lamp',
  description: 'An adjustable lamp',
  price: 25,
  category: 'lighting',
  brand: 'Example',
  stock: 4,
  thumbnail: '/lamp.png',
};

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let host: HTMLElement;
  let http: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [...appConfig.providers, provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    host = fixture.nativeElement;
    http = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('should create the app', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the todo list on startup', async () => {
    await router.navigateByUrl('/');
    await fixture.whenStable();

    expect(router.url).toBe('/todos');
    expect(host.querySelector('app-todo-list h1')?.textContent).toBe('Todos');
  });

  it('shows loading while resolving a product and renders its details', async () => {
    const navigation = router.navigateByUrl('/products/1');
    const loading = TestBed.inject(LoadingServices);
    await vi.waitFor(() => expect(loading.loading()).toBe(true));
    fixture.detectChanges();
    expect(host.querySelector('[role="status"]')?.textContent).toContain('Loading');

    http.expectOne({ method: 'GET', url: `${productsUrl}/1` }).flush(product);
    await navigation;
    await fixture.whenStable();

    expect(host.querySelector('app-product-details h1')?.textContent).toBe(product.title);
    expect(host.querySelector('[role="status"]')).toBeNull();
  });

  it('loads the product from the edit route', async () => {
    await router.navigateByUrl('/products/1/edit');
    fixture.detectChanges();
    http.expectOne({ method: 'GET', url: `${productsUrl}/1` }).flush(product);
    await fixture.whenStable();

    const title = host.querySelector<HTMLInputElement>('input[formControlName="title"]');
    expect(title?.value).toBe(product.title);
  });

  it('submits the new product form to the create endpoint', async () => {
    await router.navigateByUrl('/products/new');
    await fixture.whenStable();

    const fields = { title: 'New lamp', price: '20', category: 'lighting' };
    for (const [field, value] of Object.entries(fields)) {
      const input = host.querySelector<HTMLInputElement>(`input[formControlName="${field}"]`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
    host.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

    const request = http.expectOne({ method: 'POST', url: `${productsUrl}/add` });
    expect(request.request.body).toEqual({
      title: 'New lamp',
      description: '',
      price: 20,
      category: 'lighting',
      stock: 0,
    });
    request.flush({ ...product, ...request.request.body, id: 2 });
    await fixture.whenStable();

    expect(router.url).toBe('/products');
  });
});
