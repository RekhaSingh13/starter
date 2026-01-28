import { pgTable, serial, text, timestamp, numeric } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  userId: text("userId").notNull().unique(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password"),
  mobileNumber: numeric("mobileNumber").unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
