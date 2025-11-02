# Dinamiza - Guia do Usuário

**Website:** Seu Dinamiza está disponível em produção após publicação

**Propósito:** Dinamiza é uma plataforma completa de gestão financeira pessoal integrada com Open Finance (Pluggy), permitindo conectar suas contas bancárias e acompanhar todas as suas finanças em um único lugar.

**Acesso:** Login obrigatório via Manus OAuth

---

## Powered by Manus

**Stack Tecnológico:**
- **Frontend:** React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui
- **Backend:** Express 4 + tRPC 11 + Manus OAuth
- **Database:** MySQL com Drizzle ORM
- **Integração:** Pluggy Open Finance API
- **Deployment:** Auto-scaling infrastructure com global CDN

---

## Usando Seu Website

### 1. Conectar Contas Bancárias

Após fazer login, você será direcionado para o **Dashboard (Início)**. Clique no botão **"Conectar Primeira Conta"** ou **"Adicionar Conta"** para iniciar o processo de conexão com o Pluggy.

- O Pluggy Connect Widget abrirá automaticamente
- Selecione sua instituição financeira (Itaú, Bradesco, Caixa, Santander, BB, Nubank, etc.)
- Siga as instruções de autenticação
- Suas contas e transações serão sincronizadas automaticamente

### 2. Dashboard (Início)

Visualize um resumo completo de suas finanças:

- **Saldo Total:** Soma de todas as suas contas conectadas
- **Receitas vs Despesas:** Gráfico comparativo do mês
- **Contas Conectadas:** Lista de instituições financeiras vinculadas
- **Últimas Transações:** Histórico recente de movimentações

### 3. DinamizaBank

Gerencie todas as suas contas em um único lugar:

- **Minhas Contas:** Visualize todas as contas conectadas com status de sincronização
- **Cartões de Crédito:** Acesso centralizado a todos os seus cartões
- **Produtos e Serviços:** Seguros, investimentos e empréstimos disponíveis

### 4. Metas Financeiras

Defina e acompanhe seus objetivos financeiros:

- Clique em **"Nova Meta"** para criar um novo objetivo
- Acompanhe o progresso com barras de progresso visuais
- Veja quanto falta para atingir cada meta
- Receba recomendações baseadas no seu histórico de poupança

### 5. Relatórios

Analise suas finanças em detalhes:

- **Receitas vs Despesas:** Gráfico mensal comparativo
- **Distribuição de Despesas:** Veja em quais categorias você mais gasta
- **Período Personalizável:** Selecione o intervalo de datas desejado
- **Exportar Dados:** Baixe relatórios em PDF (em breve)

### 6. Simulador de Financiamento

Calcule as melhores opções de crédito:

- Ajuste o **Valor do Empréstimo** usando o slider
- Defina o **Período** em meses ou anos
- Configure a **Taxa de Juros Anual**
- Visualize a **Parcela Mensal**, **Valor Total** e **Total de Juros**
- Consulte a **Tabela de Amortização** completa
- Clique em **"Solicitar Financiamento"** para prosseguir

### 7. Marketplace

Compre produtos para sua casa com facilidade:

- Navegue entre categorias: Eletrodomésticos, Eletrônicos, Climatização, Móveis e Decoração
- Use a **Busca** para encontrar produtos específicos
- Veja avaliações e comentários de outros usuários
- Adicione produtos ao **Carrinho** com um clique
- Visualize o **Total da Compra** e finalize a compra

---

## Gerenciando Seu Website

### Painel de Controle (Management UI)

Acesse o painel de controle através dos botões no Chatbox:

**Settings (Configurações)**
- Altere o nome do seu website em **General**
- Gerencie suas credenciais do Pluggy em **Secrets**
- Configure domínios customizados em **Domains**
- Ative notificações em **Notifications**

**Dashboard**
- Monitore a saúde do seu website
- Visualize estatísticas de acesso (UV/PV)
- Acompanhe o desempenho em tempo real

**Database**
- Acesse os dados das suas contas, transações e metas
- Realize operações CRUD diretamente na interface
- Consulte a documentação de conexão SSL em **Settings**

**Preview**
- Visualize seu website em tempo real
- Teste todas as funcionalidades antes de publicar

---

## Próximos Passos

Converse com Manus AI a qualquer momento para:
- Adicionar novas funcionalidades (Chat com IA - DINA, Investimentos, etc.)
- Personalizar o design e cores do Dinamiza
- Integrar com outros serviços financeiros
- Melhorar a experiência do usuário

**Dica:** Comece conectando suas contas bancárias para visualizar seus dados reais no Dashboard. Quanto mais dados você tiver, mais precisas serão as análises e recomendações!

---

### Credenciais do Pluggy

As credenciais do Pluggy (Client ID e Client Secret) já estão configuradas com segurança no painel de **Settings → Secrets**. Não compartilhe essas informações com ninguém.

Se precisar atualizar as credenciais:
1. Acesse **Settings → Secrets**
2. Localize **PLUGGY_CLIENT_ID** e **PLUGGY_CLIENT_SECRET**
3. Clique em editar e atualize os valores
4. O servidor será reiniciado automaticamente
