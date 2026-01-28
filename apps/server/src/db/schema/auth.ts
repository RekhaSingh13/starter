import { pgTable, text, timestamp, jsonb, serial } from "drizzle-orm/pg-core";

export const sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  sid: text("sid").notNull().unique(),
  data: jsonb("data"),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow(),
});
