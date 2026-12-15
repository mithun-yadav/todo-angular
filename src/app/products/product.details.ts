import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Product } from './product.model';
import { ProductService } from './product.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './product-details.html',
})
export class ProductDetails {
  product = input.required<Product>();
  private service = inject(ProductService);
  private router = inject(Router);

  remove() {
    if (!confirm('Delete this product?')) return;
    this.service.delete(this.product().id).subscribe(() => this.router.navigate(['/products']));
  }
}
