/**
 * Pluggy API Helper
 * Funções auxiliares para integração com a API do Pluggy (Open Finance)
 */

import axios, { AxiosInstance } from "axios";

const PLUGGY_API_BASE_URL = "https://api.pluggy.ai";

export interface PluggyAuthResponse {
  apiKey: string;
  expiresIn?: number; // Opcional, a API não sempre retorna
}

export interface PluggyConnectTokenResponse {
  connectToken: string;
  expiresIn: number;
}

export interface PluggyItem {
  id: string;
  connector: {
    id: number;
    name: string;
  };
  status: string;
  lastSyncAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface PluggyAccount {
  id: string;
  type: string;
  name: string;
  number: string;
  balance: number;
  currency: string;
  status: string;
}

export interface PluggyTransaction {
  id: string;
  description: string;
  amount: number;
  type: string;
  category: string;
  date: string;
  status: string;
}

class PluggyClient {
  private apiKey: string | null = null;
  private apiKeyExpiry: number | null = null;
  private clientId: string;
  private clientSecret: string;
  private client: AxiosInstance;

  constructor(clientId: string, clientSecret: string) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.client = axios.create({
      baseURL: PLUGGY_API_BASE_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  /**
   * Autenticar com Pluggy usando CLIENT_ID e CLIENT_SECRET
   */
  async authenticate(): Promise<string> {
    try {
      // Verificar se o token ainda é válido
      if (this.apiKey && this.apiKeyExpiry && Date.now() < this.apiKeyExpiry) {
        return this.apiKey;
      }

      console.log("[Pluggy] Tentando autenticar com:", {
        clientId: this.clientId.substring(0, 8) + "...",
        clientSecret: this.clientSecret.substring(0, 8) + "...",
      });

      const response = await this.client.post<PluggyAuthResponse>("/auth", {
        clientId: this.clientId,
        clientSecret: this.clientSecret,
      }, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("[Pluggy] Autenticação bem-sucedida!");
      this.apiKey = response.data.apiKey;
      // API Key expira em 2 horas (7200 segundos)
      const expiresIn = response.data.expiresIn || 7200;
      this.apiKeyExpiry = Date.now() + expiresIn * 1000;

      return this.apiKey;
    } catch (error: any) {
      console.error("[Pluggy] Erro ao autenticar:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
      throw error;
    }
  }

  /**
   * Criar um Connect Token para o frontend
   */
  async createConnectToken(clientUserId?: string): Promise<string> {
    try {
      console.log("[Pluggy] Criando Connect Token para usuário:", clientUserId);
      const apiKey = await this.authenticate();

      const response = await this.client.post<PluggyConnectTokenResponse>(
        "/connect_token",
        {
          clientUserId: clientUserId || undefined,
        },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
          },
        }
      );

      console.log("[Pluggy] Connect Token criado com sucesso!");
      return response.data.connectToken;
    } catch (error: any) {
      console.error("[Pluggy] Erro ao criar Connect Token:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
      throw error;
    }
  }

  /**
   * Obter informações de um Item (conexão bancária)
   */
  async getItem(itemId: string): Promise<PluggyItem> {
    try {
      const apiKey = await this.authenticate();

      const response = await this.client.get<PluggyItem>(`/items/${itemId}`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error("[Pluggy] Erro ao obter Item:", error);
      throw error;
    }
  }

  /**
   * Obter contas de um Item
   */
  async getAccounts(itemId: string): Promise<PluggyAccount[]> {
    try {
      const apiKey = await this.authenticate();

      const response = await this.client.get<{ accounts: PluggyAccount[] }>(
        "/accounts",
        {
          params: {
            itemId,
          },
          headers: {
            Authorization: `Bearer ${apiKey}`,
          },
        }
      );

      return response.data.accounts || [];
    } catch (error) {
      console.error("[Pluggy] Erro ao obter contas:", error);
      throw error;
    }
  }

  /**
   * Obter transações de uma conta
   */
  async getTransactions(
    accountId: string,
    from?: string,
    to?: string
  ): Promise<PluggyTransaction[]> {
    try {
      const apiKey = await this.authenticate();

      const response = await this.client.get<{ transactions: PluggyTransaction[] }>(
        "/transactions",
        {
          params: {
            accountId,
            from,
            to,
          },
          headers: {
            Authorization: `Bearer ${apiKey}`,
          },
        }
      );

      return response.data.transactions || [];
    } catch (error) {
      console.error("[Pluggy] Erro ao obter transações:", error);
      throw error;
    }
  }
}

// Singleton instance
let pluggyClient: PluggyClient | null = null;

export function getPluggyClient(): PluggyClient {
  if (!pluggyClient) {
    // Tentar obter as credenciais de várias fontes
    const clientId = 
      process.env.PLUGGY_CLIENT_ID ||
      process.env.pluggyClientId ||
      "";
    
    const clientSecret = 
      process.env.PLUGGY_CLIENT_SECRET ||
      process.env.pluggyClientSecret ||
      "";

    console.log("[Pluggy] Inicializando cliente com:", {
      clientId: clientId ? `${clientId.substring(0, 8)}...` : "não configurado",
      clientSecret: clientSecret ? "configurado" : "não configurado",
      env: {
        PLUGGY_CLIENT_ID: process.env.PLUGGY_CLIENT_ID ? "sim" : "não",
        PLUGGY_CLIENT_SECRET: process.env.PLUGGY_CLIENT_SECRET ? "sim" : "não",
      },
    });

    if (!clientId || !clientSecret) {
      console.error("[Pluggy] Credenciais não configuradas!");
      console.error("Variáveis de ambiente disponíveis:", Object.keys(process.env).filter(k => k.includes("PLUGGY")));
      throw new Error("PLUGGY_CLIENT_ID e PLUGGY_CLIENT_SECRET não configurados");
    }

    pluggyClient = new PluggyClient(clientId, clientSecret);
  }

  return pluggyClient;
}
