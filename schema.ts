import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const visitors = pgTable("visitors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  company: text("company"),
  licensePlate: text("license_plate"),
  entryTime: timestamp("entry_time").notNull(),
  exitTime: timestamp("exit_time"),
  isActive: boolean("is_active").notNull().default(true),
});

export const insertVisitorSchema = createInsertSchema(visitors).omit({
  id: true,
  isActive: true,
}).extend({
  firstName: z.string().min(1, "İsim gereklidir"),
  lastName: z.string().min(1, "Soyisim gereklidir"),
  company: z.string().optional(),
  licensePlate: z.string().optional(),
  entryTime: z.date().optional(),
  exitTime: z.date().optional(),
});

export type InsertVisitor = z.infer<typeof insertVisitorSchema>;
export type Visitor = typeof visitors.$inferSelect;
