'use strict'

// ── Estado ────────────────────────────────────────────────────────────────────
const estado = {
  solicitacoes: solicitacoes.map(s => ({ ...s })),
  motoristas:   motoristas.map(m => ({ ...m })),
  telaAtiva:    'quadro',
  modalAberto:  null,
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function motoristaById(id) {
  return estado.motoristas.find(m => m.id === id) || null
}

function solicitacaoById(id) {
  return estado.solicitacoes.find(s => s.id === id) || null
}

function inicialNome(nome) {
  return nome.split(' ').slice(0, 2).map(p => p[0]).join('').toUpperCase()
}

function badgeStatus(status) {
  const cls = { pendente: 'bs-pendente', atribuida: 'bs-atribuida', em_andamento: 'bs-andamento', concluida: 'bs-concluida' }
  const label = { pendente: 'Pendente', atribuida: 'Atribuída', em_andamento: 'Em andamento', concluida: 'Concluída' }
  return `<span class="badge-status ${cls[status]}">${label[status]}</span>`
}

// ── Kanban ────────────────────────────────────────────────────────────────────
function renderizarQuadro() {
  const colunas = [
    { status: 'pendente',     label: 'Pendentes',    cls: 'col-pendente' },
    { status: 'atribuida',    label: 'Atribuídas',   cls: 'col-atribuida' },
    { status: 'em_andamento', label: 'Em Andamento', cls: 'col-andamento' },
    { status: 'concluida',    label: 'Concluídas',   cls: 'col-concluida' },
  ]

  document.getElementById('kanban-inner').innerHTML = colunas.map(col => {
    const itens = estado.solicitacoes
      .filter(s => s.status === col.status)
      .sort((a, b) => a.horario.localeCompare(b.horario))

    const cards = itens.map(cardKanban).join('')
    const vazio = '<div class="vazio">Nenhuma corrida</div>'

    return `
      <div class="kanban-col">
        <div class="col-header ${cls(col)}">
          <span>${col.label}</span>
          <span class="col-count">${itens.length}</span>
        </div>
        <div class="kanban-body">${cards || vazio}</div>
      </div>`
  }).join('')

  function cls(col) { return col.cls }
}

function cardKanban(s) {
  const mot = s.motorista_id ? motoristaById(s.motorista_id) : null
  const chipMot = mot
    ? `<div class="chip-motorista atribuido">● ${mot.nome}</div>`
    : `<div class="chip-motorista sem-motorista">Sem motorista</div>`

  const obsHtml = s.observacao
    ? `<div class="obs-preview" title="${s.observacao}">💬 ${s.observacao}</div>`
    : ''

  let acoes = ''
  if (s.status === 'pendente') {
    acoes = `<div class="acoes"><button class="btn-alocar w-100" onclick="abrirModal(${s.id})">Alocar motorista</button></div>`
  } else if (s.status === 'atribuida') {
    acoes = `<div class="acoes">
      <button class="btn-realocar w-100" onclick="abrirModal(${s.id})">Realocar motorista</button>
    </div>`
  } else if (s.status === 'em_andamento') {
    acoes = `<div class="acoes"><button class="btn-concluir" onclick="concluirCorrida(${s.id})">Concluir</button></div>`
  }

  return `
    <div class="card-sol">
      <div class="rota">${s.origem}</div>
      <div><span class="cidade-tag">📍 ${s.cidade_origem}</span></div>
      <div class="rota mt-1">→ ${s.destino}</div>
      <div><span class="cidade-tag">📍 ${s.cidade_destino}</span></div>
      <div class="meta">🕐 ${s.horario} &nbsp;·&nbsp; ${s.passageiro_ou_carga}</div>
      ${obsHtml}
      ${chipMot}
      ${acoes}
    </div>`
}

// ── Solicitações ──────────────────────────────────────────────────────────────
function renderizarSolicitacoes() {
  const rows = estado.solicitacoes
    .slice()
    .sort((a, b) => a.horario.localeCompare(b.horario))
    .map(s => {
      const mot = s.motorista_id ? motoristaById(s.motorista_id) : null
      const nomeMot = mot ? mot.nome : '—'
      const acao = s.status === 'pendente'
        ? `<button class="btn-alocar" onclick="abrirModal(${s.id})">Alocar</button>`
        : ''
      const obsCell = s.observacao
        ? `<span class="obs-cell" title="${s.observacao}">${s.observacao}</span>`
        : '<span class="obs-cell">—</span>'

      return `
        <tr>
          <td><strong>${s.horario}</strong></td>
          <td>
            ${s.origem}
            <span class="cidade-pill">📍 ${s.cidade_origem}</span>
          </td>
          <td>
            ${s.destino}
            <span class="cidade-pill">📍 ${s.cidade_destino}</span>
          </td>
          <td>${s.passageiro_ou_carga}</td>
          <td>${badgeStatus(s.status)}</td>
          <td>${nomeMot}</td>
          <td>${obsCell}</td>
          <td>${acao}</td>
        </tr>`
    }).join('')

  document.getElementById('tabela-solicitacoes').innerHTML = rows
}

// ── Motoristas ────────────────────────────────────────────────────────────────
function renderizarMotoristas() {
  document.getElementById('grid-motoristas').innerHTML = estado.motoristas.map(m => {
    const corrida = estado.solicitacoes.find(
      s => s.motorista_id === m.id && (s.status === 'atribuida' || s.status === 'em_andamento')
    )
    const badgeDisp = m.disponivel
      ? '<span class="badge-disp disponivel">Disponível</span>'
      : '<span class="badge-disp ocupado">Ocupado</span>'
    const corridaInfo = corrida
      ? `<div class="sub mt-1" style="color:#6d28d9">↗ ${corrida.origem} → ${corrida.destino}</div>`
      : ''

    return `
      <div class="col">
        <div class="card-motorista">
          <div class="d-flex align-items-center gap-3 mb-2">
            <div class="avatar">${inicialNome(m.nome)}</div>
            <div>
              <div class="nome">${m.nome}</div>
              <div class="sub">${m.veiculo} · ${m.placa}</div>
            </div>
          </div>
          <div class="sub mb-2"><a href="tel:${m.contato}" class="text-decoration-none text-inherit">${m.contato}</a></div>
          ${badgeDisp}
          ${corridaInfo}
        </div>
      </div>`
  }).join('')
}

// ── Render geral ──────────────────────────────────────────────────────────────
function renderizar() {
  renderizarQuadro()
  renderizarSolicitacoes()
  renderizarMotoristas()
}

// ── Navegação ─────────────────────────────────────────────────────────────────
function navegarPara(tela) {
  estado.telaAtiva = tela
  document.querySelectorAll('.tela').forEach(el => el.classList.remove('ativa'))
  document.getElementById('tela-' + tela).classList.add('ativa')
  document.querySelectorAll('.nav-link').forEach(el =>
    el.classList.toggle('active', el.dataset.tela === tela)
  )
}

// ── Ações ─────────────────────────────────────────────────────────────────────
function iniciarCorrida(id) {
  const s = solicitacaoById(id)
  if (s) { s.status = 'em_andamento'; renderizar() }
}

function concluirCorrida(id) {
  const s = solicitacaoById(id)
  if (!s) return
  if (s.motorista_id) {
    const m = motoristaById(s.motorista_id)
    if (m) m.disponivel = true
  }
  s.status = 'concluida'
  renderizar()
}

// ── Modal de Alocação ─────────────────────────────────────────────────────────
function abrirModal(idSolicitacao) {
  estado.modalAberto = idSolicitacao
  const s = solicitacaoById(idSolicitacao)
  if (!s) return

  document.getElementById('modal-resumo').innerHTML =
    '<div style="font-weight:700;font-size:0.9rem;color:#0f172a">' + s.origem + ' → ' + s.destino + '</div>' +
    '<div style="font-size:0.78rem;color:#64748b;margin-top:0.25rem">📍 ' + s.cidade_origem + ' → ' + s.cidade_destino + ' · 🕐 ' + s.horario + ' · ' + s.passageiro_ou_carga + '</div>' +
    (s.observacao ? '<div style="font-size:0.76rem;color:#94a3b8;margin-top:0.3rem;font-style:italic">💬 ' + s.observacao + '</div>' : '')

  const disponiveis = estado.motoristas.filter(function(m) { return m.disponivel })
  const lista = document.getElementById('modal-lista-motoristas')
  if (disponiveis.length === 0) {
    lista.innerHTML = '<p class="vazio">Nenhum motorista disponível no momento.</p>'
  } else {
    lista.innerHTML = disponiveis.map(function(m) {
      return '<div class="motorista-item">' +
        '<div style="display:flex;align-items:center;gap:0.6rem">' +
        '<div class="avatar" style="width:34px;height:34px;font-size:0.8rem">' + inicialNome(m.nome) + '</div>' +
        '<div><div style="font-weight:700;font-size:0.85rem">' + m.nome + '</div>' +
        '<div style="font-size:0.75rem;color:#64748b">' + m.veiculo + ' · ' + m.contato + '</div></div></div>' +
        '<button class="btn-atribuir" onclick="atribuirMotorista(' + m.id + ')">Atribuir</button>' +
        '</div>'
    }).join('')
  }

  const desfazer = document.getElementById('modal-desfazer')
  if (s.motorista_id) {
    const ant = motoristaById(s.motorista_id)
    desfazer.innerHTML = '<a href="#" style="font-size:0.82rem;color:#dc2626" onclick="desfazerAlocacao(' + s.id + '); return false;">Desfazer alocação (liberar ' + (ant ? ant.nome : 'motorista') + ')</a>'
  } else {
    desfazer.innerHTML = ''
  }

  document.getElementById('modalOverlay').classList.add('aberto')
  document.body.style.overflow = 'hidden'
}

function fecharModal() {
  document.getElementById('modalOverlay').classList.remove('aberto')
  document.body.style.overflow = ''
  estado.modalAberto = null
}

function atribuirMotorista(idMotorista) {
  const s = solicitacaoById(estado.modalAberto)
  if (!s) return
  if (s.motorista_id && s.motorista_id !== idMotorista) {
    const ant = motoristaById(s.motorista_id)
    if (ant) ant.disponivel = true
  }
  s.motorista_id = idMotorista
  s.status = 'atribuida'
  const m = motoristaById(idMotorista)
  if (m) m.disponivel = false
  fecharModal()
  renderizar()
}

function desfazerAlocacao(idSolicitacao) {
  const s = solicitacaoById(idSolicitacao)
  if (!s) return
  if (s.motorista_id) {
    const m = motoristaById(s.motorista_id)
    if (m) m.disponivel = true
  }
  s.motorista_id = null
  s.status = 'pendente'
  fecharModal()
  renderizar()
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderizar()
  navegarPara('quadro')
})
