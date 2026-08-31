import test from 'node:test';
import assert from 'node:assert/strict';

import { classifyLead } from '../src/leadClassifier.js';

test('classifica lead urgente com desafio de conversão e prazo imediato', () => {
  const result = classifyLead({
    desafio: 'Quero transformar mais oportunidades em vendas',
    prazo: 'Imediato',
    mensagem: 'Quero conectar com WhatsApp e aumentar conversão.'
  });

  assert.equal(result.categoria, 'Vendas');
  assert.equal(result.urgencia, 'Alta');
  assert.match(result.resumo, /atendimento|convers/i);
});

test('classifica lead com desafio operacional e prazo planejado', () => {
  const result = classifyLead({
    desafio: 'As mensagens não chegam ao lugar certo',
    prazo: 'Dentro de 30 dias',
    mensagem: 'Quero melhorar a organização.'
  });

  assert.equal(result.categoria, 'Operações');
  assert.equal(result.urgencia, 'Média');
});

test('classifica lead sem mensagem com desafio de atendimento', () => {
  const result = classifyLead({
    desafio: 'Quero automatizar parte do atendimento',
    prazo: 'Ainda estou avaliando'
  });

  assert.equal(result.categoria, 'Vendas');
  assert.equal(result.urgencia, 'Baixa');
});
