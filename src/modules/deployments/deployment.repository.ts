import { db } from "../../infrastructure/database/client.js";
import {
  type NewDeployment,
  type Deployment,
  deployments,
} from "../../infrastructure/database/schema/deployments.js";
import { eq, desc } from "drizzle-orm";

export class DeploymentRepository {
  async create(data: NewDeployment): Promise<Deployment> {
    const [deployment] = await db.insert(deployments).values(data).returning();
    return deployment;
  }
  async getDeploymentById(id: string): Promise<Deployment | undefined> {
    const [deployment] = await db
      .select()
      .from(deployments)
      .where(eq(deployments.id, id));
    return deployment;
  }

  async getDeploymentsByProjectId(
    projectId: string,
  ): Promise<Array<Deployment>> {
    return db
      .select()
      .from(deployments)
      .where(eq(deployments.projectId, projectId))
      .orderBy(desc(deployments.createdAt));
  }
}
