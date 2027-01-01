import { DeploymentService } from "./deployment.service.js";
import { Request, Response } from "express";
import {
  createDeploymentSchema,
  createDeploymentInput,
} from "./deployment.schema.js";
import { z } from "zod";

export class DeploymentController {
  constructor(private readonly deploymentService: DeploymentService) {}

  createDeployment = async (req: Request, res: Response) => {
    const result = createDeploymentSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Invalid request data.",
        errors: result.error.issues,
      });
    }

    const deployment = await this.deploymentService.createDeployment(
      result.data.projectId,
    );
    res.status(201).json({
      message: "Deployment created successfully.",
      data: deployment,
    });
  };

  getDeploymentById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = z.uuid().safeParse(id);

    if (!result.success) {
      return res.status(400).json({
        message: "Invalid Deployment ID.",
      });
    }

    const deployment = await this.deploymentService.getDeploymentById(
      result.data,
    );
    return res.status(200).json({
      message: "Deployment fetched successfully.",
      data: deployment,
    });
  };

  getDeploymentsByProjectId = async (req: Request, res: Response) => {
    const { projectId } = req.query;
    const result = z.uuid().safeParse(projectId);

    if (!result.success) {
      return res.status(400).json({
        message: "Invalid Project ID",
      });
    }

    const deployments = await this.deploymentService.getDeploymentsByProjectId(
      result.data,
    );
    res.status(200).json({
      message: "Project Deployments fetched successfully.",
      data: deployments,
    });
  };
}
