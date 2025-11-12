import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';
import { Tarea } from './task.model';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
    localStorage.removeItem('tareas');
  });

  it('should add a new task', () => {
    const tasks = service.add({ titulo: 'A', descripcion: 'B', estado: 'pendiente' });
    expect(tasks.length).toBe(1);
    expect(tasks[0].id).toBe(1);
  });

  it('should update an existing task', () => {
    const tasks = service.add({ titulo: 'A', descripcion: 'B', estado: 'pendiente' });
    const updated = service.update({ ...tasks[0], estado: 'completada' });
    expect(updated[0].estado).toBe('completada');
  });

  it('should remove a task', () => {
    service.add({ titulo: 'A', descripcion: 'B', estado: 'pendiente' });
    let tasks = service.getAll();
    tasks = service.remove(tasks[0].id);
    expect(tasks.length).toBe(0);
  });
});