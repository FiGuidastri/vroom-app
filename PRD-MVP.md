# PRD — MVP

> **Codinome de trabalho:** *Vroom* (provisório)
> **Documento:** Requisitos do MVP — Quadro de Despacho (v0.2)
> **Cliente âncora:** Marfrig — despachante em Promissão/SP
> **Escopo do MVP:** Despacho e alocação, do ponto de vista do despachante.

---

## 1. Objetivo do MVP

O MVP tem **dupla função**, e isso governa como ele deve ser construído:

1. **Ferramenta** — dar ao despachante uma primeira versão concreta do que substituiria o telefone e o papel.
2. **Instrumento de descoberta** — servir de apoio visual para extrair requisitos reais. Mostrar algo concreto faz o despachante reagir (*"não é assim, na verdade é..."*) muito melhor do que perguntar no abstrato.

> **Critério de design:** o MVP não precisa funcionar de verdade nem estar completo. Precisa ser **concreto e reconhecível** o suficiente para o despachante se ver no fluxo e apontar o que falta. Um protótipo até levemente impreciso provoca correções valiosas.

---

## 2. Estratégia de entrega: protótipo clicável

Como o projeto ainda é uma ideia e o objetivo imediato é **apresentar e levantar requisitos**, o MVP é entregue como um **protótipo navegável de front-end**, sem backend e com **dados fictícios plausíveis** (Promissão, Marfrig, motoristas de exemplo).

| Característica | Decisão |
|---|---|
| Backend | **Nenhum** nesta fase (dados em memória/estáticos) |
| Persistência | Não necessária para a demonstração |
| Acesso | Abre em notebook ou celular para mostrar na reunião |
| Fidelidade | Visual e de fluxo alta; lógica simulada |

---

## 3. Escopo

### 3.1 Dentro do MVP

- Quadro de solicitações de corrida com status.
- Cadastro/visualização de motoristas e sua disponibilidade.
- Alocação manual de uma corrida a um motorista.
- Acompanhamento das corridas do dia.

### 3.2 Fora do MVP (deliberadamente)

- Automação de oferta (WhatsApp/ligação automática).
- Sugestão automática de motorista por ranking.
- Taxímetro e cálculo de valor.
- Módulo financeiro e faturamento.
- Login, perfis e controle de acesso.

> Manter o escopo estreito é intencional: o MVP precisa ser construído rápido e focar a conversa no **núcleo da dor** (organizar e alocar), sem dispersar.

---

## 4. Persona central — o Despachante

O único usuário do MVP é o despachante de Promissão. Ele conhece os motoristas pelo nome, hoje decide tudo de cabeça e opera no telefone. O sistema deve respeitar esse modelo mental: nomes reconhecíveis, poucos cliques, informação na tela sem precisar procurar.

---

## 5. Jornada no MVP

1. O despachante abre o quadro e vê as **solicitações** pendentes do dia.
2. Seleciona uma solicitação.
3. Vê os **motoristas disponíveis** e escolhe um.
4. **Aloca** — a corrida passa a "atribuída" e some da fila de pendentes.
5. Acompanha no **quadro** o andamento das corridas atribuídas.

---

## 6. Telas e requisitos

### 6.1 Fila de solicitações

- **MVP-01** — Listar solicitações com origem, destino, horário e status.
- **MVP-02** — Destacar visualmente as pendentes de alocação.
- **MVP-03** — Permitir abrir uma solicitação para alocar.

### 6.2 Painel de motoristas

- **MVP-04** — Listar motoristas com nome, veículo, contato e disponibilidade.
- **MVP-05** — Indicar visualmente disponível / ocupado.
- **MVP-06** — Busca/filtro simples (condicional ao número de motoristas — *a confirmar*).

### 6.3 Alocação

- **MVP-07** — A partir de uma solicitação, escolher um motorista disponível e atribuir.
- **MVP-08** — Ao alocar, atualizar o status da corrida e do motorista.
- **MVP-09** — Permitir desfazer/realocar.

### 6.4 Acompanhamento

- **MVP-10** — Quadro das corridas do dia agrupadas por status (pendente, atribuída, em andamento, concluída).
- **MVP-11** — Atualização manual de status pelo despachante.

---

## 7. Modelo de dados mínimo (para o protótipo)

| Entidade | Campos |
|---|---|
| `solicitacao` | id, origem, destino, horario, passageiro_ou_carga, status, motorista_id |
| `motorista` | id, nome, veiculo, contato, disponivel |

> Apenas duas entidades. Suficiente para simular o fluxo inteiro sem backend.

---

## 8. Critérios de sucesso do MVP

O sucesso **não** é medido por estabilidade ou completude, e sim pela qualidade do aprendizado:

| Sinal | O que indica |
|---|---|
| O despachante se reconhece no fluxo | A modelagem do problema está correta |
| Ele aponta o que está errado ou faltando | O protótipo cumpriu o papel de instrumento de descoberta |
| Ele consegue imaginar usando no dia a dia | Há aderência real à operação |
| Surgem requisitos não previstos | A reunião gerou valor — atualizar o PRD do projeto |

---

## 9. Premissas a confirmar na reunião

- Natureza do transporte (pessoas, executivos, carga).
- Quantidade de motoristas (define a necessidade de busca/filtro).
- Vocabulário correto da operação (como ele chama cada coisa).
- Quais informações de uma corrida são realmente essenciais.

> Essas confirmações são o objeto do **Roteiro de Levantamento de Requisitos**.
> 