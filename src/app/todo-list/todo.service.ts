import { computed, Injectable, signal } from '@angular/core';
import { Filter, Todo } from '../todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private nextId = 1;

  private readonly _todos = signal<Todo[]>([]);
  readonly filter = signal<Filter>('all');

  readonly filtered = computed(() => {
    const todos = this._todos();
    switch (this.filter()) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'done':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  });

  readonly remaining = computed(() => this._todos().filter((todo) => !todo.completed).length);

  add(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;
    this._todos.update((list) => [
      ...list,
      { id: this.nextId++, title: trimmed, completed: false },
    ]);
  }

  toggle(id: number): void {
    this._todos.update((list) =>
      list.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  edit(id: number, title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return this.remove(id);
    this._todos.update((list) => list.map((t) => (t.id === id ? { ...t, title: trimmed } : t)));
  }

  remove(id: number): void {
    this._todos.update((list) => list.filter((todo) => todo.id !== id));
  }

  setFilter(filter: Filter): void {
    this.filter.set(filter);
  }
}
