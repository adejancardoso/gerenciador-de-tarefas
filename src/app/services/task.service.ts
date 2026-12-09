import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { isAtrasada, Task } from '../models/task';

const STORAGE_KEY = 'gerenciador-de-tarefas:v1';

function hojeISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function carregarDoStorage(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Task[]) : [];
  } catch {
    return [];
  }
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  /** Lista de tarefas como Signal — qualquer componente que lê reage às mudanças. */
  readonly tarefas = signal<Task[]>(carregarDoStorage());

  /** Estatísticas derivadas da lista, recalculadas automaticamente. */
  readonly total = computed(() => this.tarefas().length);
  readonly concluidas = computed(() => this.tarefas().filter((t) => t.concluida).length);
  readonly pendentes = computed(() => this.tarefas().filter((t) => !t.concluida).length);
  readonly atrasadas = computed(() =>
    this.tarefas().filter((t) => isAtrasada(t, hojeISO())).length,
  );
  readonly progresso = computed(() =>
    this.total() === 0 ? 0 : Math.round((this.concluidas() / this.total()) * 100),
  );

  constructor() {
    // Persiste a lista no localStorage sempre que ela muda.
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tarefas()));
    });
  }

  adicionar(dados: Omit<Task, 'id' | 'criadaEm' | 'concluida'>): void {
    const nova: Task = {
      ...dados,
      id: crypto.randomUUID(),
      concluida: false,
      criadaEm: new Date().toISOString(),
    };
    this.tarefas.update((lista) => [nova, ...lista]);
  }

  atualizar(id: string, dados: Omit<Task, 'id' | 'criadaEm' | 'concluida'>): void {
    this.tarefas.update((lista) =>
      lista.map((t) => (t.id === id ? { ...t, ...dados } : t)),
    );
  }

  remover(id: string): void {
    this.tarefas.update((lista) => lista.filter((t) => t.id !== id));
  }

  alternarConcluida(id: string): void {
    this.tarefas.update((lista) =>
      lista.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)),
    );
  }
}
