const challengeMap = [
  {
    keywords: ['lead', 'venda', 'convers', 'atendimento', 'whatsapp', 'comercial'],
    categoria: 'Vendas',
    urgencyBoost: 2
  },
  {
    keywords: ['crm', 'processo', 'automat', 'operac', 'mensagem', 'workflow'],
    categoria: 'Operações',
    urgencyBoost: 1
  },
  {
    keywords: ['estrateg', 'negocio', 'cresc', 'fatur', 'posicion', 'marketing'],
    categoria: 'Estratégia',
    urgencyBoost: 0
  }
];

const deadlineMap = {
  imediato: 'Alta',
  urgencia: 'Alta',
  'próximo 7 dias': 'Alta',
  'nas próximas 2 semanas': 'Alta',
  'dentro de 30 dias': 'Média',
  'ainda estou avaliando': 'Baixa',
  'sem urgência': 'Baixa'
};

export function classifyLead({ desafio = '', prazo = '', mensagem = '' }) {
  const text = `${desafio} ${mensagem}`.toLowerCase();

  let categoria = 'Estratégia';
  let bestMatchScore = -1;

  for (const rule of challengeMap) {
    const score = rule.keywords.reduce((acc, keyword) => acc + (text.includes(keyword) ? 1 : 0), 0);
    if (score > bestMatchScore) {
      bestMatchScore = score;
      categoria = rule.categoria;
    }
  }

  const prazoLower = String(prazo || '').trim().toLowerCase();
  const urgencia = Object.entries(deadlineMap).find(([key]) => prazoLower.includes(key))?.[1] || 'Média';

  const resumo = [
    categoria === 'Vendas' ? 'O lead mostra urgência comercial e foco em conversão.' : null,
    categoria === 'Operações' ? 'O lead está priorizando eficiência operacional e automação.' : null,
    categoria === 'Estratégia' ? 'O lead está avaliando a oportunidade com menor urgência.' : null,
    urgencia === 'Alta' ? 'Há urgência imediata no prazo informado.' : null,
    urgencia === 'Média' ? 'Há necessidade de acompanhamento em curto prazo.' : null,
    urgencia === 'Baixa' ? 'O pedido parece ser exploratório e não urgente.' : null
  ].filter(Boolean).join(' ');

  return {
    categoria,
    urgencia,
    resumo: resumo || 'Lead classificado com base nos dados preenchidos.'
  };
}
