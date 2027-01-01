import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";

import { projects, sourceTypeEnum } from "./projects.js";

export const deploymentStatusEnum = pgEnum("deployment_status", [
  "pending",
  "building",
  "deploying",
  "running",
  "failed",
  "stopped",
]);

export const deployments = pgTable("deployments", {
  id: uuid("id").defaultRandom().primaryKey(),

  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, { onDelete: "cascade" }),

  status: deploymentStatusEnum("status").notNull().default("pending"),

  // Configuration snapshot
  sourceType: sourceTypeEnum("source_type").notNull(),
  repositoryUrl: text("repository_url"),
  branch: varchar("branch", { length: 255 }),
  commitSha: varchar("commit_sha", { length: 40 }),

  rootDirectory: varchar("root_directory", { length: 255 }).notNull(),

  buildCommand: text("build_command"),
  startCommand: text("start_command"),

  startedAt: timestamp("started_at", { withTimezone: true }),
  finishedAt: timestamp("finished_at", { withTimezone: true }),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Deployment = typeof deployments.$inferSelect;
export type NewDeployment = typeof deployments.$inferInsert;
