import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoList } from './todo-list';

describe('TodoList', () => {
  let fixture: ComponentFixture<TodoList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoList],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoList);
    await fixture.whenStable();
  });

  it('adds and completes a todo from the list', async () => {
    const host = fixture.nativeElement as HTMLElement;
    const input = host.querySelector<HTMLInputElement>('.add input')!;
    input.value = 'Buy milk';
    host.querySelector<HTMLButtonElement>('.add button')!.click();
    await fixture.whenStable();

    expect(input.value).toBe('');
    expect(host.querySelector('li span')?.textContent).toBe('Buy milk');
    expect(host.querySelector('p')?.textContent).toBe('1 item(s) left');

    host.querySelector<HTMLInputElement>('li input[type="checkbox"]')!.click();
    await fixture.whenStable();

    expect(host.querySelector('li')?.classList.contains('done')).toBe(true);
    expect(host.querySelector('p')?.textContent).toBe('0 item(s) left');
  });
});
