import { Injectable } from '@angular/core';
import { Tarea } from './task.model';

const STORAGE_KEY = 'tareas';

@Injectable({ providedIn: 'root' })
export class TaskService {
  async init(): Promise<void> {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
      const resp = await fetch('/data.json');
      const data = await resp.json();
      const tareas: Tarea[] = data?.tareas ?? [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
    }
  }

  private read(): Tarea[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Tarea[]) : [];
    } catch {
      return [];
    }
  }

  private write(tareas: Tarea[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
  }

  getAll(): Tarea[] {
    return this.read();
  }

  add(tarea: Omit<Tarea, 'id'>): Tarea[] {
    const tareas = this.read();
    const nextId = tareas.length ? Math.max(...tareas.map(t => t.id)) + 1 : 1;
    const nueva: Tarea = { id: nextId, ...tarea };
    const updated = [nueva, ...tareas];
    this.write(updated);
    return updated;
  }

  update(tarea: Tarea): Tarea[] {
    const tareas = this.read();
    const updated = tareas.map(t => (t.id === tarea.id ? tarea : t));
    this.write(updated);
    return updated;
  }

  remove(id: number): Tarea[] {
    const tareas = this.read();
    const updated = tareas.filter(t => t.id !== id);
    this.write(updated);
    return updated;
  }
}