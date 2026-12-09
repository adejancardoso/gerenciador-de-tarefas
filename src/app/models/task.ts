export type Prioridade = 'alta' | 'media' | 'baixa';
export type Categoria = 'trabalho' | 'estudos' | 'pessoal' | 'outros';

export interface Task {
  id: string;
  titulo: string;
  descricao: string;
  prioridade: Prioridade;
  categoria: Categoria;
  dataLimite: string; // ISO 'YYYY-MM-DD' ou '' quando sem prazo
  concluida: boolean;
  criadaEm: string; // ISO
}

export const PRIORIDADES: { valor: Prioridade; rotulo: string }[] = [
  { valor: 'alta', rotulo: 'Alta' },
  { valor: 'media', rotulo: 'Média' },
  { valor: 'baixa', rotulo: 'Baixa' },
];

export const CATEGORIAS: { valor: Categoria; rotulo: string }[] = [
  { valor: 'trabalho', rotulo: 'Trabalho' },
  { valor: 'estudos', rotulo: 'Estudos' },
  { valor: 'pessoal', rotulo: 'Pessoal' },
  { valor: 'outros', rotulo: 'Outros' },
];

export function isAtrasada(task: Task, hoje: string): boolean {
  return !task.concluida && task.dataLimite !== '' && task.dataLimite < hoje;
}
