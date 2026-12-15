import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LoadingServices } from './core/loading.service.ts';
import { TodoList } from './todo-list/todo-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav style="display: flex; gap: 1rem; padding: 1rem">
      <a routerLink="/todos" routerLinkActive="active">Todos</a>
      <a routerLink="/products" routerLinkActive="active">Products</a>
    </nav>
    @if (loader.loading()) {
      <div class="loading">Loading...</div>
    }
    <router-outlet />
  `,
  styles: `
    .active {
      font-weight: bold;
    }
    .bar {
      background: #4f46e5;
      color: #fff;
      text-align: center;
      padding: 2px;
    }
  `,
})
export class App {
  readonly loader = inject(LoadingServices);
}
