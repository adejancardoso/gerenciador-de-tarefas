import { Component, inject, signal } from '@angular/core';
import { Task } from './models/task';
import { TaskService } from './services/task.service';
import { Stats } from './components/stats/stats';
import { TaskForm, TaskFormValue } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';

@Component({
  selector: 'app-root',
  imports: [Stats, TaskForm, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly service = inject(TaskService);

  /** Tarefa em edição (null = criando uma nova tarefa). */
  protected readonly tarefaEmEdicao = signal<Task | null>(null);

  protected aoSalvar(dados: TaskFormValue): void {
    const atual = this.tarefaEmEdicao();
    if (atual) {
      this.service.atualizar(atual.id, dados);
      this.tarefaEmEdicao.set(null);
    } else {
      this.service.adicionar(dados);
    }
  }

  protected aoEditar(tarefa: Task): void {
    this.tarefaEmEdicao.set(tarefa);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
