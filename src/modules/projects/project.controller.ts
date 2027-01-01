import { Request, Response } from "express";
import { createProjectSchema, updateProjectSchema } from "./project.schema.js";
import { ProjectService } from "./project.service.js";
import { z } from "zod";

export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  createProject = async (req: Request, res: Response) => {
    const result = createProjectSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Invalid project data",
        errors: result.error.issues,
      });
    }

    const project = await this.projectService.createProject(result.data);
    res.status(201).json({
      message: "Project created successfully.",
      data: project,
    });
  };

  getAllProjects = async (_req: Request, res: Response) => {
    const projects = await this.projectService.getAllProjects();
    res.status(200).json({
      message: "Projects fetched successfully.",
      data: projects,
    });
  };

  getProjectById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = z.uuid().safeParse(id);

    if (!result.success) {
      return res.status(400).json({
        message: "Invalid Project ID",
      });
    }

    const project = await this.projectService.getProjectById(result.data);
    res.status(200).json({
      message: "Project fetched successfully.",
      data: project,
    });
  };

  deleteProjectById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = z.uuid().safeParse(id);
    if (!result.success) {
      return res.status(400).json({
        message: "Invalid Project ID",
      });
    }

    await this.projectService.deleteProjectById(result.data);
    res.status(200).json({
      message: "Project deleted successfully.",
    });
  };

  updateProjectById = async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = updateProjectSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Invalid update data.",
        errors: result.error.issues,
      });
    }

    const updated = await this.projectService.updateProjectById(
      id as string,
      result.data,
    );

    res.status(200).json({
      message: "Updated successfully.",
      data: updated,
    });
  };
}
