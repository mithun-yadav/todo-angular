import { ResolverFn } from '@angular/router';
import { inject } from '@angular/core';

import { ProductService } from './product.service';
import { Product } from './product.model';

export const productResolver: ResolverFn<Product> = (route) =>
  inject(ProductService).getById(Number(route.paramMap.get('id')));
