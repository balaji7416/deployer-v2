import { db } from "../../infrastructure/database/client.js";
import {
  NewProject,
  Project,
  projects,
} from "../../infrastructure/database/schema/projects.js";
import { AppError } from "../../shared/errors/app-error.js";
import { eq } from "drizzle-orm";
import { UpdateProjectInput } from "./project.schema.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function handleDatabaseError(error: unknown): never {
  const dbError =
    isRecord(error) && isRecord(error.cause) ? error.cause : error;

  if (
    isRecord(dbError) &&
    dbError.code === "23505" &&
    dbError.constraint === "projects_slug_unique"
  ) {
    throw new AppError("A project with this slug already exists.", 409);
  }

  console.log("Error: ", error);
  throw error;
}

export class ProjectRepository {
  async create(data: NewProject) {
    try {
      const [project] = await db.insert(projects).values(data).returning();
      return project;
    } catch (error) {
      handleDatabaseError(error);
    }
  }

  async getAllProjects(): Promise<Array<Project>> {
    const result = await db.select().from(projects);
    return result;
  }

  async getProjectById(id: string): Promise<Project | undefined> {
    const [project] = await db
      .select()
      .from(projects)
      .where(eq(projects.id, id));
    return project;
  }

  async deleteProjectById(id: string): Promise<boolean> {
    const deleted = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning({ id: projects.id });

    return deleted.length > 0;
  }

  async updateProjectById(
    id: string,
    data: UpdateProjectInput,
  ): Promise<Project | undefined> {
    try {
      const [updated] = await db
        .update(projects)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(projects.id, id))
        .returning();
      return updated;
    } catch (error) {
      handleDatabaseError(error);
    }
  }
}
