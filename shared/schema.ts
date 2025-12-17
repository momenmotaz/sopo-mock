import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const gatewayStats = pgTable("gateway_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  totalApis: integer("total_apis").notNull().default(0),
  activeEndpoints: integer("active_endpoints").notNull().default(0),
  requestsPerMinute: integer("requests_per_minute").notNull().default(0),
  systemStatus: text("system_status").notNull().default("Operational"),
});

export const insertGatewayStatsSchema = createInsertSchema(gatewayStats).omit({
  id: true,
});

export type InsertGatewayStats = z.infer<typeof insertGatewayStatsSchema>;
export type GatewayStats = typeof gatewayStats.$inferSelect;

export const activityLog = pgTable("activity_log", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  time: text("time").notNull(),
  action: text("action").notNull(),
  type: text("type").notNull(),
});

export const insertActivityLogSchema = createInsertSchema(activityLog).omit({
  id: true,
});

export type InsertActivityLog = z.infer<typeof insertActivityLogSchema>;
export type ActivityLog = typeof activityLog.$inferSelect;
