import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";

export const sourceTypeEnum = pgEnum("source_type", ["git", "upload"]);

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),

  sourceType: sourceTypeEnum("source_type").notNull(),

  repositoryUrl: text("repository_url"),
  branch: varchar("branch", { length: 255 }),

  rootDirectory: varchar("root_directory", { length: 255 })
    .notNull()
    .default("."),

  buildCommand: text("build_command"),
  startCommand: text("start_command"),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),

  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
