# Vroom

> Plataforma de gestão e despacho de motoristas *spot* — substituindo um processo hoje conduzido inteiramente por telefone.
> **Status:** Concepção (apenas documentação; sem código). **Codinome provisório**, sujeito a verificação de marca caso o projeto avance.

---

## Contexto

A Marfrig conta, na região de **Promissão/SP**, com um despachante que gerencia um grupo de **motoristas spot** acionados sob demanda. Hoje toda a operação acontece **por ligação telefônica**: o despachante recebe a necessidade, percorre de cabeça a lista de motoristas que conhece, liga um a um até encontrar alguém disponível e acompanha o andamento de forma informal.

> **Dor central:** o conhecimento da operação está concentrado na cabeça e no telefone de uma única pessoa. Não há registro estruturado de disponibilidade, alocação ou histórico.

O **Vroom** nasce para dar a esse despachante uma ferramenta de gestão que organize solicitações, motoristas e alocações em um só lugar e, ao longo do tempo, automatize as partes mais repetitivas do trabalho.

> **Definição — Motorista spot:** prestador autônomo acionado pontualmente para uma corrida específica, sem escala fixa, remunerado por execução.

---

## Documentação

Este repositório é, por enquanto, um **conjunto de documentos de concepção**. A ordem de leitura recomendada:

| Documento | O que é | Quando usar |
|---|---|---|
| [`Roteiro_Levantamento_Requisitos.md`](./Roteiro_Levantamento_Requisitos.md) | Guia para conduzir a reunião com o despachante e extrair requisitos reais | **Primeiro** — antes de construir qualquer coisa |
| [`PRD_MVP_Despacho.md`](./PRD_MVP_Despacho.md) | Requisitos do MVP: quadro de despacho e alocação, como protótipo de validação | Para montar o protótipo |
| [`PRD_Projeto_Completo.md`](./PRD_Projeto_Completo.md) | Visão de produto de longo prazo e roadmap em fases | Para enxergar onde o MVP se encaixa no todo |

---

## Escopo do MVP

O MVP foca **despacho e alocação**, do ponto de vista do despachante, entregue como **protótipo clicável sem backend** com dados fictícios. Tem dupla função: ser uma primeira ferramenta concreta e servir de instrumento para levantar requisitos reais.

**Dentro:** fila de solicitações, cadastro de motoristas, alocação manual, acompanhamento.
**Fora (por ora):** automação de oferta, sugestão automática, taxímetro, financeiro, login.

---

## Roadmap

| Fase | Escopo | Objetivo |
|---|---|---|
| **0 — MVP** | Quadro de despacho: solicitações, motoristas, alocação, acompanhamento | Validar com o despachante e levantar requisitos |
| **1 — Operação assistida** | Notificação ao motorista (WhatsApp), registro de aceite, sugestão de candidatos | Reduzir as ligações manuais |
| **2 — Medição** | Início/fim de corrida e cálculo de valor | Padronizar o que hoje é combinado verbalmente |
| **3 — Financeiro e relatórios** | Repasse, faturamento, indicadores | Profissionalizar a gestão |

---

## Stack prevista

> Referência para quando houver construção de fato. O **MVP não exige backend**.

| Camada | Tecnologia candidata |
|---|---|
| Backend / API | Flask ou FastAPI |
| Banco de dados | PostgreSQL |
| Painel do despachante | Flask + Bootstrap |
| Notificação ao motorista | Evolution API (WhatsApp) |
| Tarefas assíncronas | Celery + Redis (quando houver automação) |

---

## Próximos passos

1. Conduzir a reunião com o despachante usando o **roteiro**.
2. Preencher a ficha de captura e atualizar os PRDs com o que for confirmado.
3. Se houver interesse real, montar o **protótipo clicável** do MVP.
4. Reapresentar a versão ajustada e decidir sobre a construção da Fase 1.

---

## Nota sobre o nome

**Vroom** é um **codinome de trabalho provisório**. Há usos relevantes do nome no exterior (e-commerce automotivo, aluguel de carros, entre outros), o que recomenda verificação de marca no INPI por classe de atividade **caso o projeto evolua para produto comercial**. Para a fase atual de validação, o codinome é suficiente.
