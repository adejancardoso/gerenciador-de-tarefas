# Gerenciador de Tarefas

Aplicação web em Angular para criar, editar e organizar tarefas por prioridade, categoria e prazo — com painel de estatísticas, filtros, busca e salvamento automático no navegador.

Projeto de portfólio de **Adejan Cardoso**, estudante de Desenvolvimento de Sistemas (Senac), desenvolvedor front-end desde 2022, aprendendo Angular. Não há experiência profissional em Angular declarada aqui: este é um projeto de estudo e portfólio.

## Funcionalidades

- Adicionar, editar e excluir tarefas
- Marcar tarefas como concluídas
- Prioridade (alta, média, baixa), categoria (trabalho, estudos, pessoal, outros) e data limite
- Filtros por status (todas, pendentes, concluídas, atrasadas), prioridade e categoria
- Busca por texto (título e descrição)
- Painel de estatísticas: total, concluídas, pendentes, atrasadas e progresso (%)
- Persistência automática no `localStorage` — as tarefas continuam lá ao recarregar a página
- Layout responsivo, em português (pt-BR)

## O que este projeto demonstra (Angular)

- **Componentes standalone** — `App`, `Stats`, `TaskForm` e `TaskList`, sem `NgModule`
- **Signals** — a lista de tarefas é um `signal` no `TaskService`; as estatísticas e a lista filtrada são `computed`, recalculadas automaticamente quando algo muda
- **Service com `providedIn: 'root'`** — `TaskService` centraliza o estado e as regras (CRUD, estatísticas, persistência)
- **Reactive Forms** — o formulário de tarefas usa `FormBuilder` com validadores (título obrigatório, mínimo de 3 caracteres)
- **Nova sintaxe de templates** — `@if` e `@for` no lugar de `*ngIf` / `*ngFor`
- **Inputs e outputs modernos** — `input()` e `output()` para comunicação entre componentes
- **Persistência com `localStorage`** — um `effect` salva a lista sempre que ela muda

## Estrutura

```
src/app/
├── models/task.ts                  # Tipos Task, Prioridade e Categoria
├── services/task.service.ts        # Estado (Signals), CRUD e localStorage
├── components/
│   ├── stats/                      # Painel de estatísticas
│   ├── task-form/                  # Formulário reativo (criar/editar)
│   └── task-list/                  # Lista, filtros e busca
├── app.ts / app.html / app.scss    # Componente raiz
└── app.config.ts                   # Configuração da aplicação
```

## Como rodar

Pré-requisitos: Node.js 20+ e npm.

```bash
npm install
npm start
```

Depois abra http://localhost:4200/ no navegador. O app recarrega automaticamente ao salvar alterações nos arquivos.

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos gerados ficam em `dist/gerenciador-de-tarefas/browser/`.

## Como publicar no GitHub

```bash
cd gerenciador-de-tarefas
git init
git add .
git commit -m "Gerenciador de tarefas em Angular"
```

Depois crie um repositório vazio no GitHub (sem README, sem `.gitignore`) e conecte o seu:

```bash
git remote add origin https://github.com/SEU-USUARIO/gerenciador-de-tarefas.git
git branch -M main
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu usuário do GitHub. A pasta `node_modules/` já está no `.gitignore` e não vai para o repositório.

## Próximos passos possíveis

- Edição em linha e arrastar para reordenar
- Ordenação por data limite ou prioridade
- Modo escuro
- Sincronização com uma API (em vez de só `localStorage`)
