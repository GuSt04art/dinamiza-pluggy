import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { getPluggyClient } from "../pluggy";
import {
  createPluggyItem,
  getPluggyItemsByUserId,
  getPluggyAccountsByItemId,
  createPluggyAccount,
  getPluggyTransactionsByAccountId,
  createPluggyTransaction,
} from "../db";

export const pluggyRouter = router({
  /**
   * Obter Connect Token para o frontend
   */
  getConnectToken: protectedProcedure.query(async ({ ctx }) => {
    try {
      const pluggy = getPluggyClient();
      const connectToken = await pluggy.createConnectToken(
        ctx.user.id.toString()
      );

      return {
        connectToken,
        expiresIn: 1800, // 30 minutos
      };
    } catch (error) {
      console.error("[Pluggy Router] Erro ao obter Connect Token:", error);
      throw new Error("Falha ao obter Connect Token");
    }
  }),

  /**
   * Sincronizar Item (conexão bancária) após o usuário conectar
   */
  syncItem: protectedProcedure
    .input(
      z.object({
        itemId: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const pluggy = getPluggyClient();

        // Obter informações do Item do Pluggy
        const item = await pluggy.getItem(input.itemId);

        // Salvar Item no banco de dados
        const dbItem = await createPluggyItem({
          userId: ctx.user.id,
          itemId: input.itemId,
          institutionId: item.connector.id.toString(),
          institutionName: item.connector.name,
          status: item.status,
          syncStatus: "SYNCING",
        });

        // Obter contas do Item
        const accounts = await pluggy.getAccounts(input.itemId);

        // Salvar contas no banco de dados
        for (const account of accounts) {
          await createPluggyAccount({
            itemId: (dbItem as any).insertId || 1, // Usar o ID inserido
            accountId: account.id,
            type: account.type,
            name: account.name,
            number: account.number,
            balance: Math.round(account.balance * 100), // Converter para centavos
            currency: account.currency,
            status: account.status,
          });
        }

        return {
          success: true,
          itemId: input.itemId,
          accountCount: accounts.length,
        };
      } catch (error) {
        console.error("[Pluggy Router] Erro ao sincronizar Item:", error);
        throw new Error("Falha ao sincronizar Item");
      }
    }),

  /**
   * Obter Items (conexões bancárias) do usuário
   */
  getItems: protectedProcedure.query(async ({ ctx }) => {
    try {
      const items = await getPluggyItemsByUserId(ctx.user.id);
      return items;
    } catch (error) {
      console.error("[Pluggy Router] Erro ao obter Items:", error);
      throw new Error("Falha ao obter Items");
    }
  }),

  /**
   * Obter contas de um Item
   */
  getAccounts: protectedProcedure
    .input(
      z.object({
        itemId: z.number(),
      })
    )
    .query(async ({ input }) => {
      try {
        const accounts = await getPluggyAccountsByItemId(input.itemId);
        return accounts;
      } catch (error) {
        console.error("[Pluggy Router] Erro ao obter contas:", error);
        throw new Error("Falha ao obter contas");
      }
    }),

  /**
   * Sincronizar transações de uma conta
   */
  syncTransactions: protectedProcedure
    .input(
      z.object({
        accountId: z.string(),
        pluggyAccountId: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const pluggy = getPluggyClient();

        // Obter transações do Pluggy
        const transactions = await pluggy.getTransactions(input.accountId);

        // Salvar transações no banco de dados
        for (const transaction of transactions) {
          await createPluggyTransaction({
            accountId: input.pluggyAccountId,
            transactionId: transaction.id,
            description: transaction.description,
            amount: Math.round(transaction.amount * 100), // Converter para centavos
            type: transaction.type,
            category: transaction.category,
            date: new Date(transaction.date),
            status: transaction.status,
          });
        }

        return {
          success: true,
          transactionCount: transactions.length,
        };
      } catch (error) {
        console.error("[Pluggy Router] Erro ao sincronizar transações:", error);
        throw new Error("Falha ao sincronizar transações");
      }
    }),

  /**
   * Obter transações de uma conta
   */
  getTransactions: protectedProcedure
    .input(
      z.object({
        accountId: z.number(),
        limit: z.number().optional(),
      })
    )
    .query(async ({ input }) => {
      try {
        const transactions = await getPluggyTransactionsByAccountId(
          input.accountId,
          input.limit || 50
        );
        return transactions;
      } catch (error) {
        console.error("[Pluggy Router] Erro ao obter transações:", error);
        throw new Error("Falha ao obter transações");
      }
    }),
});
