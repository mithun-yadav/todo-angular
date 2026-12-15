import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, debounceTime, of, switchMap, tap } from 'rxjs';
import { Product } from './product.model';
import { ProductService } from './product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './product-list.html',
})
export class ProductList {
  private service = inject(ProductService);
  readonly pageSize = 10;

  readonly query = signal({ q: '', page: 0 });
  readonly products = signal<Product[]>([]);
  readonly total = signal(0);
  readonly error = signal<string | null>(null);

  readonly totalPages = computed(() => Math.ceil(this.total() / this.pageSize));

  constructor() {
    toObservable(this.query)
      .pipe(
        debounceTime(300),
        tap(() => this.error.set(null)),
        switchMap(({ q, page }) =>
          this.service.list(q, this.pageSize, page * this.pageSize).pipe(
            catchError((err) => {
              this.error.set(err.message);
              return of(null);
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((res) => {
        if (!res) return;
        this.products.set(res.products);
        this.total.set(res.total);
      });
  }

  onSearch(q: string) {
    this.query.set({ q, page: 0 }); // reset to first page
  }

  goTo(page: number) {
    this.query.update((s) => ({ ...s, page }));
  }

  remove(id: number) {
    if (!confirm('Delete this product?')) return;
    this.service.delete(id).subscribe({
      next: () => {
        this.products.update((list) => list.filter((p) => p.id !== id));
        this.total.update((t) => t - 1);
      },
      error: (err) => this.error.set(err.message),
    });
  }
}
