import { boolean, pgTable, serial, varchar } from "drizzle-orm/pg-core";

export const todos = pgTable("todos", {
  id: serial("id").primaryKey(),
  task: varchar("task", { length: 255 }).notNull(),
  isCompleted: boolean("is_completed").notNull().default(false),
});
