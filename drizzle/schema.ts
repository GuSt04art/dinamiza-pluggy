import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Pluggy Items - Referências de conexões bancárias
 */
export const pluggyItems = mysqlTable("pluggy_items", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  itemId: varchar("itemId", { length: 255 }).notNull().unique(),
  institutionId: varchar("institutionId", { length: 255 }),
  institutionName: varchar("institutionName", { length: 255 }),
  status: varchar("status", { length: 50 }).default("ACTIVE").notNull(),
  syncStatus: varchar("syncStatus", { length: 50 }).default("PENDING").notNull(),
  lastSyncAt: timestamp("lastSyncAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PluggyItem = typeof pluggyItems.$inferSelect;
export type InsertPluggyItem = typeof pluggyItems.$inferInsert;

/**
 * Pluggy Accounts - Contas bancárias sincronizadas
 */
export const pluggyAccounts = mysqlTable("pluggy_accounts", {
  id: int("id").autoincrement().primaryKey(),
  itemId: int("itemId").notNull().references(() => pluggyItems.id, { onDelete: "cascade" }),
  accountId: varchar("accountId", { length: 255 }).notNull().unique(),
  type: varchar("type", { length: 50 }).notNull(),
  name: varchar("name", { length: 255 }),
  number: varchar("number", { length: 50 }),
  balance: int("balance").default(0).notNull(),
  currency: varchar("currency", { length: 10 }).default("BRL").notNull(),
  status: varchar("status", { length: 50 }).default("ACTIVE").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PluggyAccount = typeof pluggyAccounts.$inferSelect;
export type InsertPluggyAccount = typeof pluggyAccounts.$inferInsert;

/**
 * Pluggy Transactions - Transações sincronizadas
 */
export const pluggyTransactions = mysqlTable("pluggy_transactions", {
  id: int("id").autoincrement().primaryKey(),
  accountId: int("accountId").notNull().references(() => pluggyAccounts.id, { onDelete: "cascade" }),
  transactionId: varchar("transactionId", { length: 255 }).notNull().unique(),
  description: text("description"),
  amount: int("amount").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  category: varchar("category", { length: 100 }),
  date: timestamp("date").notNull(),
  status: varchar("status", { length: 50 }).default("POSTED").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PluggyTransaction = typeof pluggyTransactions.$inferSelect;
export type InsertPluggyTransaction = typeof pluggyTransactions.$inferInsert;