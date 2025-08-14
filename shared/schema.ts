import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, date, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const specialists = pgTable("specialists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  department: text("department").notNull(),
  position: text("position").notNull(),
  hireDate: date("hire_date").notNull(),
  isActive: boolean("is_active").default(true),
});

export const monthlyMetrics = pgTable("monthly_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  specialistId: varchar("specialist_id").references(() => specialists.id).notNull(),
  year: integer("year").notNull(),
  month: integer("month").notNull(),
  revenue: decimal("revenue", { precision: 12, scale: 2 }).notNull(),
  newCases: integer("new_cases").notNull().default(0),
  scheduledConsultations: integer("scheduled_consultations").notNull().default(0),
  completedConsultations: integer("completed_consultations").notNull().default(0),
  attendanceRate: decimal("attendance_rate", { precision: 5, scale: 2 }).notNull().default('0'),
  prospectQualityRate: decimal("prospect_quality_rate", { precision: 5, scale: 2 }).notNull().default('0'),
  clientSatisfactionScore: decimal("client_satisfaction_score", { precision: 3, scale: 1 }).default('0'),
});

export const cases = pgTable("cases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  specialistId: varchar("specialist_id").references(() => specialists.id).notNull(),
  clientName: text("client_name").notNull(),
  caseType: text("case_type").notNull(),
  status: text("status").notNull(),
  prospectQuality: text("prospect_quality").notNull(), // 'Excelente', 'Bueno', 'Regular'
  createdDate: date("created_date").notNull(),
  estimatedValue: decimal("estimated_value", { precision: 10, scale: 2 }),
  actualValue: decimal("actual_value", { precision: 10, scale: 2 }),
});

// Tabla para leads en tiempo real desde CRM
export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  externalId: text("external_id"), // ID del CRM externo
  source: text("source").notNull(), // Facebook, Google Ads, Referidos, etc.
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(), 
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  specialistId: varchar("specialist_id").references(() => specialists.id),
  status: text("status").notNull().default('new'), // new, qualified, consultation_scheduled, consultation_attended, converted, lost
  consultationDate: timestamp("consultation_date"),
  consultationAttended: boolean("consultation_attended").default(false),
  caseType: text("case_type"),
  estimatedValue: decimal("estimated_value", { precision: 10, scale: 2 }),
  actualRevenue: decimal("actual_revenue", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Tabla para agregar métricas por fuente y período  
export const leadMetrics = pgTable("lead_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  source: text("source").notNull(),
  year: integer("year").notNull(),
  month: integer("month").notNull(),
  totalLeads: integer("total_leads").notNull().default(0),
  qualifiedLeads: integer("qualified_leads").notNull().default(0),
  consultations: integer("consultations").notNull().default(0),
  attended: integer("attended").notNull().default(0),
  conversions: integer("conversions").notNull().default(0),
  totalRevenue: decimal("total_revenue", { precision: 12, scale: 2 }).notNull().default('0'),
  totalCosts: decimal("total_costs", { precision: 12, scale: 2 }).notNull().default('0'),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Tabla para sincronización
export const syncLog = pgTable("sync_log", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // 'full', 'incremental', 'webhook'
  source: text("source").notNull(), // 'zoho_crm'
  status: text("status").notNull(), // 'success', 'error', 'partial'
  recordsProcessed: integer("records_processed").notNull().default(0),
  recordsSucceeded: integer("records_succeeded").notNull().default(0),
  recordsFailed: integer("records_failed").notNull().default(0),
  errorMessage: text("error_message"),
  startedAt: timestamp("started_at").notNull(),
  completedAt: timestamp("completed_at"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertSpecialistSchema = createInsertSchema(specialists).omit({
  id: true,
});

export const insertMonthlyMetricsSchema = createInsertSchema(monthlyMetrics).omit({
  id: true,
});

export const insertCaseSchema = createInsertSchema(cases).omit({
  id: true,
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
});

export const insertLeadMetricsSchema = createInsertSchema(leadMetrics).omit({
  id: true,
});

export const insertSyncLogSchema = createInsertSchema(syncLog).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Specialist = typeof specialists.$inferSelect;
export type InsertSpecialist = z.infer<typeof insertSpecialistSchema>;
export type MonthlyMetrics = typeof monthlyMetrics.$inferSelect;
export type InsertMonthlyMetrics = z.infer<typeof insertMonthlyMetricsSchema>;
export type Case = typeof cases.$inferSelect;
export type InsertCase = z.infer<typeof insertCaseSchema>;
export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type LeadMetrics = typeof leadMetrics.$inferSelect;
export type InsertLeadMetrics = z.infer<typeof insertLeadMetricsSchema>;
export type SyncLog = typeof syncLog.$inferSelect;
export type InsertSyncLog = z.infer<typeof insertSyncLogSchema>;
