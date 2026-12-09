import { Component, computed, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { CATEGORIAS, isAtrasada, PRIORIDADES, Task } from '../../models/task';
import { TaskService } from '../../services/task.service';

export type FiltroStatus = 'todas' | 'pendentes' | 'concluidas' | 'atrasadas';

const ROTULO_PRIORIDADE: Record<Task['prioridade'], string> = {
  alta: 'Alta',
  media: 'Média',
  baixa: 'Baixa',
};

const ROTULO_CATEGORIA: Record<Task['categoria'], string> = {
  trabalho: 'Trabalho',
  estudos: 'Estudos',
  pessoal: 'Pessoal',
  outros: 'Outros',
};

@Component({
  selector: 'app-task-list',
  imports: [FormsModule, DatePipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  readonly editar = output<Task>();

  protected readonly service = inject(TaskService);
  protected readonly prioridades = PRIORIDADES;
  protected readonly categorias = CATEGORIAS;

  protected readonly busca = signal('');
  protected readonly filtroStatus = signal<FiltroStatus>('todas');
  protected readonly filtroPrioridade = signal<Task['prioridade'] | 'todas'>('todas');
  protected readonly filtroCategoria = signal<Task['categoria'] | 'todas'>('todas');

  /** Lista filtrada, recalculada automaticamente quando filtros ou tarefas mudam. */
  protected readonly tarefasFiltradas = computed(() => {
    const termo = this.busca().trim().toLowerCase();
    const hoje = new Date().toISOString().slice(0, 10);
    return this.service.tarefas().filter((t) => {
      if (termo && !`${t.titulo} ${t.descricao}`.toLowerCase().includes(termo)) return false;
      switch (this.filtroStatus()) {
        case 'pendentes':
          if (t.concluida) return false;
          break;
        case 'concluidas':
          if (!t.concluida) return false;
          break;
        case 'atrasadas':
          if (!isAtrasada(t, hoje)) return false;
          break;
      }
      if (this.filtroPrioridade() !== 'todas' && t.prioridade !== this.filtroPrioridade()) return false;
      if (this.filtroCategoria() !== 'todas' && t.categoria !== this.filtroCategoria()) return false;
      return true;
    });
  });

  protected rotuloPrioridade(p: Task['prioridade']): string {
    return ROTULO_PRIORIDADE[p];
  }

  protected rotuloCategoria(c: Task['categoria']): string {
    return ROTULO_CATEGORIA[c];
  }

  protected estaAtrasada(t: Task): boolean {
    return isAtrasada(t, new Date().toISOString().slice(0, 10));
  }

  protected limparFiltros(): void {
    this.busca.set('');
    this.filtroStatus.set('todas');
    this.filtroPrioridade.set('todas');
    this.filtroCategoria.set('todas');
  }
}
