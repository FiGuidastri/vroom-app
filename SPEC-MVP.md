# SPEC.md — Vroom MVP

> Protótipo clicável do Quadro de Despacho para apresentação ao stakeholder.
> Baseado em [PRD-MVP.md](PRD-MVP.md) v0.2.

---

## 1. Decisões técnicas

| Decisão | Escolha | Motivo |
|---|---|---|
| Stack | HTML + Bootstrap 5 + JavaScript puro | Zero dependências, abre como arquivo no browser, funciona em notebook e celular sem servidor |
| Entrega | Arquivo único `index.html` | Portabilidade máxima — basta abrir; sem build, sem deploy necessário |
| Dados | Array de objetos em memória (JS) | Suficiente para simular o fluxo; estado se perde ao recarregar (aceitável no protótipo) |
| Persistência | Nenhuma | Deliberado conforme PRD |
| Idioma do código | Português | Nomes de variáveis e funções refletem o vocabulário da operação |
| Responsividade | Mobile-first | Pode ser aberto no celular durante a reunião |

---

## 2. Estrutura de arquivos

```
vroom-app/
├── index.html          # Aplicação inteira
├── assets/
│   ├── style.css       # Overrides de Bootstrap + classes específicas do domínio
│   └── app.js          # Estado em memória + toda a lógica de interação
└── dados/
    └── seed.js         # Dados fictícios plausíveis (motoristas e solicitações)
```

> Todos os arquivos são estáticos. `index.html` carrega `seed.js` antes de `app.js`.

---

## 3. Dados fictícios (seed)

### Motoristas (8 registros)

Nomes plausíveis para a região de Promissão/SP, veículos variados (sedan, van, caminhonete).

| id | nome | veiculo | placa | contato | disponivel |
|---|---|---|---|---|---|
| 1 | Carlos Mendes | Fiat Strada | ABC-1234 | (14) 99801-1122 | true |
| 2 | Rogério Souza | VW Kombi | DEF-5678 | (14) 99802-3344 | true |
| 3 | Fábio Lopes | Chevrolet S10 | GHI-9012 | (14) 99803-5566 | false |
| 4 | Marcos Vieira | Fiat Uno | JKL-3456 | (14) 99804-7788 | true |
| 5 | Alessandro Costa | Toyota Hilux | MNO-7890 | (14) 99805-9900 | true |
| 6 | Paulo Nascimento | VW Gol | PQR-1234 | (14) 99806-1122 | false |
| 7 | Eduardo Ferreira | Renault Duster | STU-5678 | (14) 99807-3344 | true |
| 8 | Ricardo Alves | Fiat Toro | VWX-9012 | (14) 99808-5566 | false |

### Solicitações (10 registros)

Origens e destinos reais da região. Status distribuídos entre todos os estados para demonstrar o quadro completo.

| id | origem | destino | horario | passageiro_ou_carga | status | motorista_id |
|---|---|---|---|---|---|---|
| 1 | Marfrig — Portaria Principal | Aeroporto de Bauru | 08:00 | Executivo | pendente | null |
| 2 | Hotel Promissão Inn | Marfrig — RH | 08:30 | Visitante | atribuida | 1 |
| 3 | Marfrig — Portaria Logística | Frigorífico Araçatuba | 09:00 | Documentos | em_andamento | 5 |
| 4 | Estação Rodoviária | Marfrig — Administrativo | 09:30 | Funcionário | pendente | null |
| 5 | Marfrig — Portaria Principal | Hospital Regional Lins | 10:00 | Funcionário | concluida | 3 |
| 6 | Hotel Promissão Inn | Marfrig — Diretoria | 10:30 | Executivo | pendente | null |
| 7 | Marfrig — RH | Posto Gasolina BR (Rod. 394) | 11:00 | Carga leve | atribuida | 7 |
| 8 | Marfrig — Portaria Logística | São Paulo (Marginal) | 13:00 | Documentos | pendente | null |
| 9 | Pousada Beira Rio | Marfrig — Portaria Principal | 14:00 | Visitante | pendente | null |
| 10 | Marfrig — Administrativo | Aeroporto de Bauru | 16:00 | Executivo | concluida | 6 |

---

## 4. Telas e comportamentos

### 4.1 Navegação

Navbar fixa no topo com três seções:
- **Quadro** (visão padrão ao abrir)
- **Solicitações**
- **Motoristas**

Sem roteamento real — troca de seções via `display: none/block` em JavaScript.

---

### 4.2 Tela: Quadro (home)

Kanban horizontal com 4 colunas:

| Coluna | Status | Cor do cabeçalho |
|---|---|---|
| Pendentes | `pendente` | Amarelo/warning |
| Atribuídas | `atribuida` | Azul/primary |
| Em andamento | `em_andamento` | Verde/success |
| Concluídas | `concluida` | Cinza/secondary |

Cada card exibe:
- Origem → Destino (em destaque)
- Horário
- Passageiro/Carga
- Nome do motorista (se atribuído) ou badge "Sem motorista"
- Botão de ação contextual (ver abaixo)

**Botões de ação por status:**

| Status do card | Botão | Ação |
|---|---|---|
| `pendente` | "Alocar" | Abre modal de alocação |
| `atribuida` | "Iniciar" / "Realocar" | Muda status para `em_andamento` / abre modal de alocação |
| `em_andamento` | "Concluir" | Muda status para `concluida` |
| `concluida` | — | Card somente leitura |

**MVP-10, MVP-11** cobertos aqui.

---

### 4.3 Tela: Solicitações

Lista tabular com todas as solicitações do dia, ordenadas por horário.

Colunas: Horário · Origem · Destino · Tipo · Status (badge colorido) · Motorista · Ações

Ações por linha:
- "Alocar" (se pendente)
- "Ver detalhes" (todas)

Badge de status:
- Pendente → `badge bg-warning text-dark`
- Atribuída → `badge bg-primary`
- Em andamento → `badge bg-success`
- Concluída → `badge bg-secondary`

**MVP-01, MVP-02, MVP-03** cobertos aqui.

---

### 4.4 Tela: Motoristas

Grade de cards (3 colunas no desktop, 1 no mobile).

Cada card:
- Nome em destaque
- Veículo e placa
- Contato (clicável como `tel:` no celular)
- Badge "Disponível" (verde) ou "Ocupado" (vermelho)
- Nome da corrida atual (se ocupado)

**MVP-04, MVP-05** cobertos aqui.

Não implementar busca/filtro no MVP — quantidade de motoristas a confirmar com o despachante (conforme PRD).

---

### 4.5 Modal: Alocação

Disparado por "Alocar" em qualquer tela.

Conteúdo:
1. Resumo da solicitação (origem, destino, horário, tipo)
2. Lista dos motoristas **disponíveis** com nome, veículo e contato
3. Botão "Atribuir" por motorista
4. Link "Realocar / Desfazer" se já havia motorista (libera o anterior)

Ao confirmar:
- `solicitacao.status` → `atribuida`
- `solicitacao.motorista_id` → id do motorista escolhido
- `motorista.disponivel` → `false`
- Se havia motorista anterior: `motorista_anterior.disponivel` → `true`
- Modal fecha e a UI re-renderiza

**MVP-07, MVP-08, MVP-09** cobertos aqui.

---

## 5. Estado da aplicação

```js
// seed.js
const motoristas = [ /* array com os 8 registros */ ]
const solicitacoes = [ /* array com os 10 registros */ ]

// app.js — estado mutável em memória
let estado = {
  solicitacoes: [...solicitacoes],
  motoristas: [...motoristas],
  telaAtiva: 'quadro',        // 'quadro' | 'solicitacoes' | 'motoristas'
  modalAberto: null,          // id da solicitação sendo alocada, ou null
}
```

Sem framework reativo — re-renderização manual: cada ação chama `renderizar()` que reconstrói o DOM da seção ativa.

---

## 6. Fluxo principal (happy path para a apresentação)

1. Abrir `index.html` → Quadro com cards distribuídos nos 4 status
2. Clicar em "Alocar" num card pendente → Modal abre com motoristas disponíveis
3. Escolher motorista → Card some da coluna Pendentes, aparece em Atribuídas com o nome
4. Clicar "Iniciar" → Card vai para Em Andamento
5. Clicar "Concluir" → Card vai para Concluídas
6. Navegar para Motoristas → Ver o motorista marcado como Ocupado
7. Navegar para Solicitações → Ver a tabela completa com todos os status

---

## 7. Critérios de pronto

| # | Critério |
|---|---|
| 1 | `index.html` abre sem erros no Chrome sem servidor local |
| 2 | As 4 colunas do Quadro renderizam com os dados do seed |
| 3 | Fluxo principal (item 6) funciona de ponta a ponta sem recarregar |
| 4 | Realocar libera o motorista anterior e atribui o novo corretamente |
| 5 | Layout legível em tela de 375px de largura (celular) |
| 6 | Nenhum erro de console durante o fluxo principal |

---

## 8. Fora de escopo (não implementar)

- Persistência (localStorage, backend)
- Login / autenticação
- Busca e filtro de motoristas
- Notificações ou integração WhatsApp
- Cadastro de novas solicitações ou motoristas pela UI
- Cálculo de valor ou distância

---

## 9. Ordem de implementação sugerida

1. `seed.js` — dados dos motoristas e solicitações
2. Estrutura HTML base + navbar + Bootstrap CDN
3. `style.css` — overrides mínimos
4. Tela Motoristas (mais simples, valida os dados)
5. Tela Solicitações (tabela + badges)
6. Modal de Alocação
7. Tela Quadro (Kanban) + lógica de transição de status
8. Testes do fluxo principal e ajuste mobile
