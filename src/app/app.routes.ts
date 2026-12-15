import { Routes } from '@angular/router';
import { TodoList } from './todo-list/todo-list';

export const routes: Routes = [
  { path: '', redirectTo: 'todos', pathMatch: 'full' },
  { path: 'todos', component: 'TodoList' },
  {
    path: 'products',
    loadChildren: () => import('./products/product.routes.ts').then((m) => m.PRODUCTS_ROUTES),
  },
  { path: '**', redirectTo: 'todos' },
];
