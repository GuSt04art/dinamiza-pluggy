# Notas de Integração Pluggy

## Visão Geral
Pluggy é uma plataforma de Open Finance que fornece acesso a dados financeiros de múltiplas instituições brasileiras através de uma API unificada.

## Autenticação Pluggy

### 1. Fluxo de Autenticação
- **CLIENT_ID**: `ccf289dc-16c8-4de4-bf05-1d9d4ccd9b9a`
- **CLIENT_SECRET**: `331fa066-7d77-4040-9a47-fe82f945dd37`

### 2. Tokens
- **API Key**: Obtido usando CLIENT_ID e CLIENT_SECRET, válido por 2 horas
- **Connect Token**: Obtido usando API Key, válido por 30 minutos, usado para criar/atualizar Items (conexões bancárias)

### 3. Fluxo Recomendado
1. Backend autentica com CLIENT_ID e CLIENT_SECRET para obter API Key
2. Backend cria Connect Token usando API Key
3. Frontend recebe Connect Token e usa Pluggy Connect Widget para conectar conta bancária
4. Backend recebe Item ID (referência da conexão) via webhook ou callback
5. Backend usa API Key para acessar dados de contas e transações do Item

## Produtos Suportados pelo Open Finance

- ACCOUNTS (Contas)
- CREDIT_CARDS (Cartões de Crédito)
- TRANSACTIONS (Transações)
- IDENTITY (Identidade)
- LOANS (Empréstimos)
- INVESTMENTS (Investimentos)
- EXCHANGE_OPERATIONS (Operações de Câmbio)

## Instituições Suportadas

Principais bancos brasileiros com suporte Open Finance:
- Itaú
- Bradesco
- Caixa
- Santander
- Banco do Brasil
- Nubank
- BTG Pactual
- Sicredi
- Sicoob
- Banrisul
- E muitos outros...

## Endpoints Principais

### Autenticação
- `POST /auth` - Autenticar com CLIENT_ID e CLIENT_SECRET para obter API Key

### Connect Token
- `POST /connect_token` - Criar Connect Token para integração frontend

### Items (Conexões)
- `GET /items/:id` - Obter informações de uma conexão
- `GET /items` - Listar todas as conexões do usuário
- `PATCH /items/:id` - Atualizar uma conexão

### Contas
- `GET /accounts?itemId=:itemId` - Listar contas de uma conexão
- `GET /accounts/:id` - Obter detalhes de uma conta

### Transações
- `GET /transactions?accountId=:accountId` - Listar transações de uma conta
- `GET /transactions/:id` - Obter detalhes de uma transação

## Fluxo de Integração no Dinamiza

### Backend (Node.js/Express)
1. Criar endpoint para autenticar com Pluggy (`/api/pluggy/auth`)
2. Criar endpoint para gerar Connect Token (`/api/pluggy/connect-token`)
3. Criar endpoint para sincronizar contas (`/api/pluggy/sync-accounts`)
4. Criar endpoint para sincronizar transações (`/api/pluggy/sync-transactions`)
5. Implementar webhook para receber eventos do Pluggy

### Frontend (React)
1. Integrar Pluggy Connect Widget
2. Usar Connect Token para permitir usuário conectar conta bancária
3. Armazenar Item ID após conexão bem-sucedida
4. Buscar contas e transações do backend

### Banco de Dados
1. Tabela `pluggy_items` - Armazenar referências de conexões (Item IDs)
2. Tabela `pluggy_accounts` - Armazenar contas sincronizadas
3. Tabela `pluggy_transactions` - Armazenar transações sincronizadas

## Segurança

- **CLIENT_ID e CLIENT_SECRET**: Nunca expor no frontend, usar apenas no backend
- **Connect Token**: Seguro para enviar ao frontend, válido apenas por 30 minutos
- **API Key**: Nunca expor no frontend, usar apenas no backend
- **Webhooks**: Validar assinatura do webhook para garantir que vem do Pluggy

## Referências

- Documentação: https://docs.pluggy.ai/
- API Reference: https://docs.pluggy.ai/reference/
- Open Finance: https://docs.pluggy.ai/docs/open-finance-regulated
