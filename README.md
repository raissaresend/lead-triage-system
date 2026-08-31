# Lead Triage System (AI-Powered)

Este projeto é um sistema automatizado de triagem de leads, construído para otimizar operações comerciais. Ele captura leads de uma Landing Page responsiva, processa as informações em um servidor Node.js e envia os dados para uma pipeline no **n8n**.

No n8n, uma Inteligência Artificial (Google Gemini) analisa o texto digitado pelo lead, extrai o sentimento e a intenção, e classifica o lead com base na sua **Categoria** e **Urgência**. O resultado é salvo automaticamente em uma planilha do Google Sheets e um alerta em tempo real é enviado para a equipe de vendas via Telegram e Gmail.

## Arquitetura (Event-Driven)

1. **Frontend:** Landing Page em HTML/CSS/JS puro capturando os dados do lead.
2. **Backend (Proxy):** Servidor em Node.js (Express) que recebe o formulário, aplica validações e faz o encaminhamento via Webhook.
3. **Orquestração (n8n):**
   * **Webhook:** Recebe o payload do Node.js.
   * **AI Agent (Gemini):** Faz o parse da intenção do lead (ex: "Meus leads esfriam pela demora") e devolve um JSON estruturado com classificação de urgência.
   * **Google Sheets API:** Armazena os leads formatados para a equipe comercial.
   * **Telegram API & Gmail:** Envia um push notification imediato via celular e dispara um e-mail de alerta para distribuição eficiente do lead para a equipe de vendas.

## Tecnologias Utilizadas
* **Node.js** & **Express**
* **n8n** (Automação / Low-Code)
* **Google Gemini API** (Processamento de Linguagem Natural)
* **Google Sheets API & Gmail API** (Integração Google Workspace via OAuth2)
* **Telegram Bot API**

## Workflow do n8n
Como a automação roda no n8n, você pode encontrar o fluxo completo exportado no arquivo `My workflow.json` na raiz deste repositório. 

Para testar você mesmo:
1. Instale o n8n (`npx n8n`).
2. Vá em *Workflows* > *Import from File* e selecione o arquivo JSON.
3. Configure as suas próprias credenciais (Google OAuth, Gemini API e Telegram Token).

## Como rodar o projeto localmente

```bash
# Clone o repositório
git clone https://github.com/raissaresend/lead-triage-system.git

# Instale as dependências
npm install

# Configure as variáveis de ambiente
# Copie o arquivo .env.example para .env e preencha sua URL do Webhook
cp .env.example .env

# Inicie o servidor
npm start
```
O servidor estará rodando em `http://localhost:3000`.
