# Roteiro de Levantamento de Requisitos

> **Projeto:** *Vroom* (codinome provisório)
> **Documento:** Guia de condução da reunião com o despachante (v0.2)
> **Objetivo:** entender a operação real de despacho de motoristas spot da Marfrig em Promissão e validar o protótipo do MVP.
> **Interlocutor:** o contato que hoje gerencia os motoristas por telefone.

---

## 1. Objetivo da conversa

Sair da reunião com clareza sobre **como o trabalho realmente acontece hoje**, **onde estão as maiores dores** e **se o protótipo faz sentido** para quem faz o serviço. O entregável da reunião não é uma decisão técnica — é uma lista de requisitos reais e priorizados.

> **Meta concreta:** transformar suposições do PRD em fatos confirmados, e capturar pelo menos os requisitos que hoje estão marcados como "a confirmar".

---

## 2. Antes da reunião

- Ter o **protótipo clicável** aberto e pronto para mostrar (notebook ou celular).
- Levar este roteiro e uma forma de anotar (a ficha da Seção 11).
- Combinar **30 a 45 minutos** e avisar que será uma conversa, não uma apresentação.
- Pedir, se possível, para a conversa acontecer **enquanto ele trabalha** — ver o telefone tocando e ele despachando vale mais que qualquer descrição.

---

## 3. Princípios de condução

| Princípio | Por quê |
|---|---|
| **Ouvir mais do que falar** | Quem faz o trabalho sabe o que importa; deixe ele guiar |
| **Não vender a solução** | O objetivo é descobrir, não convencer. Se ele discordar do protótipo, isso é ouro |
| **Perguntar sobre o concreto** | "Me conta a última corrida que você despachou" rende mais que "do que você precisa?" |
| **Anotar o vocabulário dele** | Os nomes que ele usa devem virar os rótulos do sistema |
| **Mostrar e calar** | Ao demonstrar o protótipo, mostre uma tela e espere a reação antes de explicar |

---

## 4. Bloco A — Contexto e operação atual

- Me conta como funciona hoje, do começo ao fim, quando a Marfrig precisa de um motorista.
- Quem te aciona? É sempre a mesma pessoa, ou vários setores?
- Por qual canal chega o pedido — telefone, WhatsApp, e-mail?
- Quantas corridas você costuma despachar por dia? E nos dias de pico?
- Esse transporte é de **pessoas** (funcionários, executivos, visitantes) ou de **carga/documentos**? *(confirma a premissa central)*

---

## 5. Bloco B — Fluxo de uma corrida

- Pega a última corrida que você organizou e me conta o passo a passo.
- Que informações você precisa saber para conseguir despachar? (origem, destino, horário, quem vai...)
- O que costuma dar errado nesse processo? Atraso, motorista que não atende, pedido em cima da hora?
- Depois que o motorista aceita, como você acompanha se deu tudo certo?
- Como você sabe que a corrida terminou?

---

## 6. Bloco C — Gestão dos motoristas

- Quantos motoristas você gerencia hoje? *(define busca/filtro no sistema)*
- Eles são fixos ou mudam bastante?
- Como você decide para quem ligar primeiro? (proximidade, confiança, ordem, quem atende...)
- Você sabe de cabeça quem está disponível, ou precisa ligar para descobrir?
- O que você gostaria de saber sobre cada motorista que hoje não tem registrado em lugar nenhum?

---

## 7. Bloco D — Alocação e decisão

- Quando dois motoristas estão livres, o que faz você escolher um?
- Já aconteceu de não achar ninguém? O que você faz nesse caso?
- Você gostaria que o sistema **sugerisse** um motorista, ou prefere escolher sempre você?
- Tem alguma regra que você segue e que um sistema precisaria respeitar?

---

## 8. Bloco E — Dores e exceções

- Qual a parte mais chata ou demorada do seu dia nesse trabalho?
- O que você faz hoje que um sistema poderia fazer por você?
- O que **não** pode mudar, de jeito nenhum, no jeito que você trabalha?
- Conta uma situação recente em que deu tudo errado.

---

## 9. Bloco F — Pagamento e números (exploratório, futuro)

> Tocar de leve — é tema de fase futura, mas vale ouvir agora sem aprofundar.

- Como é definido quanto cada motorista recebe por corrida?
- Quem controla esse pagamento hoje e como?
- A Marfrig recebe algum relatório do que foi gasto?

---

## 10. Bloco G — Demonstração do protótipo

> Só depois de ouvir os blocos anteriores. Mostre uma tela de cada vez e capture a reação.

- Mostrar a **fila de solicitações** → "isso parece com o que você recebe?"
- Mostrar o **painel de motoristas** → "é assim que você pensa na sua lista?"
- Mostrar a **alocação** → "esse seria o jeito de atribuir? O que falta aqui?"
- Mostrar o **acompanhamento** → "você usaria isso durante o dia?"
- Perguntar ao final: "se isso existisse amanhã, o que faltaria para você usar de verdade?"

---

## 11. Ficha de captura (preencher durante/após a reunião)

| Item | Resposta |
|---|---|
| Natureza do transporte | |
| Canal de entrada dos pedidos | |
| Volume diário (normal / pico) | |
| Número de motoristas | |
| Critério de escolha do motorista | |
| Maior dor relatada | |
| Informações essenciais de uma corrida | |
| Vocabulário próprio (termos que ele usa) | |
| Reações ao protótipo (por tela) | |
| Requisitos novos não previstos | |
| O que ele não quer que mude | |

---

## 12. Fechamento e próximos passos

- Agradecer e resumir em voz alta o que entendeu (valida na hora se captou certo).
- Perguntar se pode voltar com uma versão ajustada do protótipo.
- Combinar o próximo contato.
- **Após a reunião:** atualizar o `PRD_Projeto_Completo.md` e o `PRD_MVP_Despacho.md` com o que foi confirmado e descoberto.