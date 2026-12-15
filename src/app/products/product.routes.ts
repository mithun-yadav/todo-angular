import { Routes } from '@angular/router';
import { ProductList } from './product.list';
import { ProductDetails } from './product.details';
import { ProductForm } from './product.form';
import { productResolver } from './product.resolver';

export const PRODUCTS_ROUTES: Routes = [
  { path: '', component: ProductList },
  { path: 'new', component: ProductForm },
  { path: ':id', component: ProductDetails, resolve: { product: productResolver } },
  { path: ':id/edit', component: ProductForm },
];
