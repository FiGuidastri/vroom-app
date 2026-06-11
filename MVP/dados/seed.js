const motoristas = [
  { id: 1, nome: 'Carlos Mendes',     veiculo: 'Fiat Strada',     placa: 'ABC-1234', contato: '(14) 99801-1122', disponivel: true  },
  { id: 2, nome: 'Rogério Souza',     veiculo: 'VW Kombi',        placa: 'DEF-5678', contato: '(14) 99802-3344', disponivel: true  },
  { id: 3, nome: 'Fábio Lopes',       veiculo: 'Chevrolet S10',   placa: 'GHI-9012', contato: '(14) 99803-5566', disponivel: false },
  { id: 4, nome: 'Marcos Vieira',     veiculo: 'Fiat Uno',        placa: 'JKL-3456', contato: '(14) 99804-7788', disponivel: true  },
  { id: 5, nome: 'Alessandro Costa',  veiculo: 'Toyota Hilux',    placa: 'MNO-7890', contato: '(14) 99805-9900', disponivel: true  },
  { id: 6, nome: 'Paulo Nascimento',  veiculo: 'VW Gol',          placa: 'PQR-1234', contato: '(14) 99806-1122', disponivel: false },
  { id: 7, nome: 'Eduardo Ferreira',  veiculo: 'Renault Duster',  placa: 'STU-5678', contato: '(14) 99807-3344', disponivel: true  },
  { id: 8, nome: 'Ricardo Alves',     veiculo: 'Fiat Toro',       placa: 'VWX-9012', contato: '(14) 99808-5566', disponivel: false },
]

const solicitacoes = [
  { id: 1,  origem: 'Marfrig — Portaria Principal',   cidade_origem: 'Promissão',   destino: 'Aeroporto de Bauru',           cidade_destino: 'Bauru',        horario: '08:00', passageiro_ou_carga: 'Executivo',   status: 'pendente',     motorista_id: null, observacao: 'Voo às 10h. Confirmar horário de saída.' },
  { id: 2,  origem: 'Hotel Promissão Inn',             cidade_origem: 'Promissão',   destino: 'Marfrig — RH',                 cidade_destino: 'Promissão',    horario: '08:30', passageiro_ou_carga: 'Visitante',    status: 'atribuida',    motorista_id: 1,    observacao: '' },
  { id: 3,  origem: 'Marfrig — Portaria Logística',   cidade_origem: 'Promissão',   destino: 'Frigorífico Araçatuba',        cidade_destino: 'Araçatuba',    horario: '09:00', passageiro_ou_carga: 'Documentos',   status: 'em_andamento', motorista_id: 5,    observacao: 'Documentos fiscais. Entregar direto na portaria.' },
  { id: 4,  origem: 'Estação Rodoviária',              cidade_origem: 'Promissão',   destino: 'Marfrig — Administrativo',     cidade_destino: 'Promissão',    horario: '09:30', passageiro_ou_carga: 'Funcionário',  status: 'pendente',     motorista_id: null, observacao: '' },
  { id: 5,  origem: 'Marfrig — Portaria Principal',   cidade_origem: 'Promissão',   destino: 'Hospital Regional Lins',       cidade_destino: 'Lins',         horario: '10:00', passageiro_ou_carga: 'Funcionário',  status: 'concluida',    motorista_id: 3,    observacao: 'Consulta médica ocupacional.' },
  { id: 6,  origem: 'Hotel Promissão Inn',             cidade_origem: 'Promissão',   destino: 'Marfrig — Diretoria',          cidade_destino: 'Promissão',    horario: '10:30', passageiro_ou_carga: 'Executivo',    status: 'pendente',     motorista_id: null, observacao: 'Reunião com diretoria às 11h. Pontualidade essencial.' },
  { id: 7,  origem: 'Marfrig — RH',                   cidade_origem: 'Promissão',   destino: 'Posto Gasolina BR (Rod. 394)', cidade_destino: 'Promissão',    horario: '11:00', passageiro_ou_carga: 'Carga leve',   status: 'atribuida',    motorista_id: 7,    observacao: '' },
  { id: 8,  origem: 'Marfrig — Portaria Logística',   cidade_origem: 'Promissão',   destino: 'São Paulo (Marginal)',          cidade_destino: 'São Paulo',    horario: '13:00', passageiro_ou_carga: 'Documentos',   status: 'pendente',     motorista_id: null, observacao: 'Entrega urgente. Verificar trânsito antes de sair.' },
  { id: 9,  origem: 'Pousada Beira Rio',               cidade_origem: 'Promissão',   destino: 'Marfrig — Portaria Principal', cidade_destino: 'Promissão',    horario: '14:00', passageiro_ou_carga: 'Visitante',    status: 'pendente',     motorista_id: null, observacao: '' },
  { id: 10, origem: 'Marfrig — Administrativo',        cidade_origem: 'Promissão',   destino: 'Aeroporto de Bauru',           cidade_destino: 'Bauru',        horario: '16:00', passageiro_ou_carga: 'Executivo',    status: 'concluida',    motorista_id: 6,    observacao: '' },
]
