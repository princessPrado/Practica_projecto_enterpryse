import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TaskService } from './task.service';
import { Tarea } from './task.model';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss'
})
export class TasksComponent implements OnInit {
  tareas = signal<Tarea[]>([]);
  editando = signal<Tarea | null>(null);

  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);

  form = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]],
    descripcion: ['', [Validators.required, Validators.minLength(5)]],
    estado: ['pendiente', [Validators.required]]
  });

  constructor() {}

  async ngOnInit(): Promise<void> {
    await this.taskService.init();
    this.tareas.set(this.taskService.getAll());
  }

  seleccionarParaEditar(t: Tarea): void {
    this.editando.set(t);
    this.form.patchValue({
      titulo: t.titulo,
      descripcion: t.descripcion,
      estado: t.estado
    });
  }

  cancelarEdicion(): void {
    this.editando.set(null);
    this.form.reset({ estado: 'pendiente' });
  }

  eliminar(id: number): void {
    const actualizado = this.taskService.remove(id);
    this.tareas.set(actualizado);
    if (this.editando()?.id === id) {
      this.cancelarEdicion();
    }
  }

  guardar(): void {
    if (this.form.invalid) return;
    const { titulo, descripcion, estado } = this.form.value;
    if (!titulo || !descripcion || !estado) return;

    if (this.editando()) {
      const actualizado = this.taskService.update({
        id: this.editando()!.id,
        titulo,
        descripcion,
        estado: estado as Tarea['estado']
      });
      this.tareas.set(actualizado);
      this.cancelarEdicion();
    } else {
      const actualizado = this.taskService.add({
        titulo,
        descripcion,
        estado: estado as Tarea['estado']
      });
      this.tareas.set(actualizado);
      this.form.reset({ estado: 'pendiente' });
    }
  }
}