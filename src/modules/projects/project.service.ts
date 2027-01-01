import { AppError } from "../../shared/errors/app-error.js";
import { ProjectRepository } from "./project.repository.js";
import { UpdateProjectInput, CreateProjectInput } from "./project.schema.js";

export class ProjectService {
  constructor(private readonly projectRepository: ProjectRepository) {}

  async createProject(input: CreateProjectInput) {
    return this.projectRepository.create({
      ...input,
      rootDirectory: input.rootDirectory ?? ".",
    });
  }

  async getAllProjects() {
    return this.projectRepository.getAllProjects();
  }

  async getProjectById(id: string) {
    const project = await this.projectRepository.getProject(id);
    if (!project) {
      throw new AppError("Project not found.", 404);
    }
    return project;
  }

  async deleteProjectById(id: string) {
    const deleted = await this.projectRepository.deleteProject(id);
    if (!deleted) {
      throw new AppError("Project not found.", 404);
    }
  }

  async updateProject(id: string, data: UpdateProjectInput) {
    const updated = await this.projectRepository.updateProject(id, data);

    if (!updated) {
      throw new AppError("Project not found", 404);
    }
    return updated;
  }
}
