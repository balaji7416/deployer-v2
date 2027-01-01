import { ProjectRepository } from "../projects/project.repository.js";
import { DeploymentRepository } from "./deployment.repository.js";
import {
  NewDeployment,
  Deployment,
} from "../../infrastructure/database/schema/deployments.js";
import { AppError } from "../../shared/errors/app-error.js";

export class DeploymentService {
  constructor(
    private readonly deploymentRepository: DeploymentRepository,
    private readonly projectRepository: ProjectRepository,
  ) {}

  async createDeployment(projectId: string): Promise<Deployment> {
    const project = await this.projectRepository.getProjectById(projectId);
    if (!project) {
      throw new AppError("Project not found", 404);
    }
    const deploymentData: NewDeployment = {
      projectId: project.id,
      status: "pending",
      sourceType: project.sourceType,
      repositoryUrl: project.repositoryUrl,
      branch: project.branch,
      rootDirectory: project.rootDirectory,
      buildCommand: project.buildCommand,
      startCommand: project.startCommand,
    };

    return this.deploymentRepository.create(deploymentData);
  }

  async getDeploymentById(id: string): Promise<Deployment> {
    const deployment = await this.deploymentRepository.getDeploymentById(id);
    if (!deployment) {
      throw new AppError("Deployment not found.", 404);
    }
    return deployment;
  }

  async getDeploymentsByProjectId(
    projectId: string,
  ): Promise<Array<Deployment>> {
    const project = await this.projectRepository.getProjectById(projectId);
    if (!project) {
      throw new AppError("Project not found.", 404);
    }
    return this.deploymentRepository.getDeploymentsByProjectId(projectId);
  }
}
