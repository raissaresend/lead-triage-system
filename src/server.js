import express from 'express';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { classifyLead } from './leadClassifier.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);
const n8nWebhookUrl = process.env.MEUN8N_WEBHOOK_URL;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/lead', async (req, res) => {
  const { nome, email, telefone, desafio, prazo, mensagem } = req.body || {};

  if (!nome || !email || !telefone || !desafio || !prazo) {
    return res.status(400).json({
      ok: false,
      error: 'Campos obrigatórios ausentes: nome, email, telefone, desafio e prazo.'
    });
  }

  const result = classifyLead({ desafio, prazo, mensagem });
  const lead = {
    nome,
    email,
    telefone,
    desafio,
    prazo,
    mensagem: mensagem || '',
    categoria: result.categoria,
    urgencia: result.urgencia,
    resumo: result.resumo
  };

  if (n8nWebhookUrl) {
    try {
      const webhookResponse = await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead)
      });

      if (!webhookResponse.ok) {
        throw new Error(`n8n respondeu com HTTP ${webhookResponse.status}.`);
      }
    } catch (error) {
      console.error('Falha ao encaminhar lead para o n8n:', error.message);
      return res.status(502).json({
        ok: false,
        error: 'O lead foi classificado, mas não pôde ser encaminhado para a automação.'
      });
    }
  }

  return res.status(200).json({
    ok: true,
    lead
  });
});

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'lead-triage-system' });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
