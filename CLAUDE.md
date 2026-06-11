# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Status

This repository is currently in the **planning/requirements phase** — no code exists yet. The project is a dispatcher management platform codenamed *Vroom* (working name, TBD for trademark).

## What This Is

A web-based dispatch board for a third-party fleet dispatcher in Promissão/SP (Marfrig anchor client). The dispatcher currently manages spot drivers entirely by phone; this tool replaces that with a structured interface for requests, driver availability, and trip allocation.

Key design principle: **the dispatcher is the primary user**, not the passenger or the company. Every product decision should be evaluated through "does this make it easier for the person who currently does everything by phone?"

## MVP Scope

The MVP is a **clickable front-end prototype** — no backend, static/in-memory data with plausible fictional data (Promissão, Marfrig, sample drivers). Purpose is dual: usable tool + discovery instrument to elicit real requirements from the dispatcher.

**In scope:**
- Trip request queue with status
- Driver list with availability
- Manual allocation (trip → driver)
- Day-view board grouped by status

**Out of scope (deliberate):**
- Automated offer (WhatsApp/auto-call)
- Automatic driver suggestion/ranking
- Fare calculation
- Financial/billing module
- Login and access control

## Minimal Data Model

Two entities only for the prototype:

- `solicitacao`: id, origem, destino, horario, passageiro_ou_carga, status, motorista_id
- `motorista`: id, nome, veiculo, contato, disponivel

## Planning Documents

- [PRD-MVP.md](PRD-MVP.md) — MVP requirements and acceptance criteria (v0.2)
- [PRD.md](PRD.md) — Full product vision, all phases
- [ROTEIRO-PRD.md](ROTEIRO-PRD.md) — Requirements discovery script for the dispatcher meeting
