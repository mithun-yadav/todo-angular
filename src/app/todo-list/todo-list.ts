import { Component, inject, signal } from '@angular/core';
import { TodoService } from './todo.service';
import { Filter } from '../todo.model';

@Component({
  imports: [],
  selector: 'app-todo-list',
  styleUrl: './todo-list.css',
  templateUrl: './todo-list.html',
})
export class TodoList {
  readonly service = inject(TodoService);
  readonly editingId = signal<number | null>(null);
  readonly filters: Filter[] = ['all', 'active', 'done'];

  add(input: HTMLInputElement): void {
    this.service.add(input.value);
    input.value = '';
  }
  startEdit(id: number): void {
    this.editingId.set(id);
  }
  saveEdit(id: number, value: string) {
    this.service.edit(id, value);
    this.editingId.set(null);
  }
  cancelEdit(): void {
    this.editingId.set(null);
  }
}
