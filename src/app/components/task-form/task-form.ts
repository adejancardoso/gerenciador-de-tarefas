import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CATEGORIAS, PRIORIDADES, Task } from '../../models/task';

export interface TaskFormValue {
  titulo: string;
  descricao: string;
  prioridade: Task['prioridade'];
  categoria: Task['categoria'];
  dataLimite: string;
}

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm {
  /** Tarefa em edição (null = criando uma nova). */
  readonly tarefa = input<Task | null>(null);
  readonly salvar = output<TaskFormValue>();
  readonly cancelar = output<void>();

  protected readonly prioridades = PRIORIDADES;
  protected readonly categorias = CATEGORIAS;

  private readonly fb = inject(FormBuilder);
  protected readonly form = this.fb.nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    descricao: ['', Validators.maxLength(500)],
    prioridade: ['media' as Task['prioridade'], Validators.required],
    categoria: ['pessoal' as Task['categoria'], Validators.required],
    dataLimite: [''],
  });

  constructor() {
    // Quando uma tarefa chega para edição, preenche o formulário com os dados dela.
    effect(() => {
      const t = this.tarefa();
      if (t) {
        this.form.setValue({
          titulo: t.titulo,
          descricao: t.descricao,
          prioridade: t.prioridade,
          categoria: t.categoria,
          dataLimite: t.dataLimite,
        });
      } else {
        this.form.reset({
          titulo: '',
          descricao: '',
          prioridade: 'media',
          categoria: 'pessoal',
          dataLimite: '',
        });
      }
    });
  }

  protected enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.salvar.emit(this.form.getRawValue());
    if (!this.tarefa()) {
      this.form.reset({
        titulo: '',
        descricao: '',
        prioridade: 'media',
        categoria: 'pessoal',
        dataLimite: '',
      });
    }
  }
}
