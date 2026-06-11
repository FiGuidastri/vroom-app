# PRD — Projeto Completo

> **Codinome de trabalho:** *Vroom* (provisório, sujeito a verificação de marca caso o projeto avance)
> **Documento:** Visão de Produto e Requisitos — Projeto Completo (v0.2)
> **Cliente âncora:** Marfrig — despachante terceirizado em Promissão/SP
> **Natureza:** Plataforma de gestão e despacho de motoristas *spot* contratados de forma avulsa, substituindo um processo hoje conduzido inteiramente por ligações telefônicas.

---

## 1. Contexto e problema

A Marfrig conta, na região de Promissão/SP, com um **contato que gerencia um grupo de motoristas *spot*** acionados sob demanda. Hoje toda a operação acontece **por telefone**: o despachante recebe a necessidade de uma corrida, percorre mentalmente (ou em anotações dispersas) a lista de motoristas que conhece, liga um a um até encontrar alguém disponível, combina os detalhes e acompanha o andamento de forma informal.

> **Dor central:** o conhecimento da operação está concentrado na cabeça e no telefone de uma única pessoa. Não há registro estruturado de quem está disponível, qual corrida foi atribuída a quem, nem histórico consolidado. O processo é manual, sequencial e difícil de auditar ou escalar.

> **Definição — Motorista spot:** prestador autônomo acionado pontualmente para uma corrida específica, sem escala fixa, remunerado por execução.

O objetivo do projeto é dar a esse despachante uma **ferramenta de gestão** que organize solicitações, motoristas e alocações em um só lugar — e, ao longo do tempo, automatize as partes mais repetitivas do trabalho.

---

## 2. Visão de produto

O produto evolui de um **quadro digital de gestão de corridas** (substituto direto do telefone e do papel) para uma **plataforma de despacho com automação**, sempre desenhada sob medida para a operação real do despachante, e não como um aplicativo genérico de mobilidade.

> **Princípio de design:** o usuário primário é o **despachante**, não o passageiro nem a empresa. Cada decisão de produto é avaliada pela pergunta *"isso facilita o trabalho de quem hoje faz tudo por ligação?"*.

---

## 3. Atores

| Ator | Papel | Prioridade no projeto |
|---|---|---|
| **Despachante** | Recebe solicitações, gerencia motoristas, faz a alocação | **Primário** — foco de todo o MVP |
| **Motorista spot** | Recebe a corrida, executa, informa andamento | Secundário (entra com a automação) |
| **Marfrig (solicitante)** | Origem das demandas de corrida | Contexto (pode nem ter acesso ao sistema no início) |
| **Gestor/Financeiro** | Conciliação de pagamentos e relatórios | Futuro |

---

## 4. Capacidades do produto (visão completa)

| Capacidade | Descrição | Fase |
|---|---|---|
| **Gestão de solicitações** | Registrar e organizar as corridas pedidas, com status | MVP |
| **Cadastro de motoristas** | Lista estruturada: dados, veículo, contato, disponibilidade | MVP |
| **Alocação** | Atribuir manualmente uma corrida a um motorista disponível | MVP |
| **Acompanhamento** | Quadro de status das corridas do dia | MVP |
| **Automação de oferta** | Notificar o motorista (WhatsApp/ligação) e registrar o aceite | Pós-MVP |
| **Sugestão de motorista** | Ordenar candidatos por proximidade, disponibilidade, histórico | Pós-MVP |
| **Taxímetro / medição** | Início, fim e cálculo do valor da corrida | Futuro |
| **Financeiro** | Repasse a motoristas e faturamento ao cliente | Futuro |
| **Relatórios** | Volume de corridas, motoristas mais acionados, custos | Futuro |

> **Nota:** automação de oferta, taxímetro e financeiro foram discutidos na ideia original, mas **não pertencem ao MVP**. Eles dependem de entender primeiro a operação real (ver Roteiro de Levantamento) e de validar que o despachante adota a ferramenta básica.

---

## 5. Roadmap em fases

| Fase | Escopo | Objetivo |
|---|---|---|
| **Fase 0 — MVP** | Quadro de despacho: solicitações, motoristas, alocação, acompanhamento | Validar com o despachante e levantar requisitos reais |
| **Fase 1 — Operação assistida** | Notificação ao motorista (WhatsApp), registro de aceite, sugestão de candidatos | Tirar parte das ligações do despachante |
| **Fase 2 — Medição** | Início/fim de corrida e cálculo de valor | Padronizar e registrar o que hoje é combinado verbalmente |
| **Fase 3 — Financeiro e relatórios** | Repasse, faturamento, indicadores | Profissionalizar a gestão e dar visibilidade à Marfrig |

---

## 6. Arquitetura alvo (resumida)

Alinhada ao seu stack, mas **propositalmente adiada**: o MVP não exige backend (ver PRD do MVP). Esta é a referência para quando o produto for construído de fato.

| Camada | Tecnologia candidata |
|---|---|
| Backend / API | Flask ou FastAPI |
| Banco de dados | PostgreSQL |
| Painel do despachante | Flask + Bootstrap |
| Notificação ao motorista | Evolution API (WhatsApp) — reaproveitável do AMBI |
| Tarefas assíncronas | Celery + Redis (quando houver automação) |

---

## 7. Premissas e questões em aberto

| Tema | Situação |
|---|---|
| Natureza do transporte (pessoas, executivos ou carga) | **A confirmar** com o despachante |
| Número de motoristas gerenciados | **A confirmar** (muda a necessidade de busca/filtro) |
| Quem origina a demanda na Marfrig e por qual canal | **A confirmar** |
| Como o pagamento ao motorista é definido hoje | **A confirmar** (futuro módulo financeiro) |
| Single-tenant agora, multi-tenant depois | Começar **sob medida** para este despachante |

> Todas as questões acima são deliberadamente endereçadas pelo **Roteiro de Levantamento de Requisitos**, a ser conduzido na reunião com o contato.