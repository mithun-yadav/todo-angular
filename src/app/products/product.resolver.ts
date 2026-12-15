import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { ProductService } from './product.service';
import { Product } from './product.model';

export const productResolver: ResolveFn<Product> = (route) =>
  inject(ProductService).getById(Number(route.paramMap.get('id')));
