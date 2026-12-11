import { TodoService } from './todo.service';

describe('TodoService', () => {
  let service: TodoService;

  beforeEach(() => {
    service = new TodoService();
  });

  it('trims new titles and ignores blank entries', () => {
    service.add('  ');
    service.add('  Buy milk  ');

    expect(service.filtered()).toEqual([{ id: 1, title: 'Buy milk', completed: false }]);
    expect(service.remaining()).toBe(1);
  });

  it('filters by completion and counts all remaining todos', () => {
    service.add('Buy milk');
    service.add('Write tests');
    service.toggle(1);

    service.setFilter('done');
    expect(service.filtered().map(({ title }) => title)).toEqual(['Buy milk']);
    expect(service.remaining()).toBe(1);

    service.setFilter('active');
    expect(service.filtered().map(({ title }) => title)).toEqual(['Write tests']);

    service.setFilter('all');
    expect(service.filtered()).toHaveLength(2);
  });

  it('updates a title and removes the todo when the new title is blank', () => {
    service.add('Buy milk');
    service.edit(1, '  Buy oat milk  ');
    expect(service.filtered()[0]?.title).toBe('Buy oat milk');

    service.edit(1, '  ');
    expect(service.filtered()).toEqual([]);
    expect(service.remaining()).toBe(0);
  });

  it('removes only the selected todo', () => {
    service.add('Buy milk');
    service.add('Write tests');

    service.remove(1);

    expect(service.filtered().map(({ title }) => title)).toEqual(['Write tests']);
  });
});
