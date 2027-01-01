import { Router } from "express";

import { DeploymentRepository } from "./deployment.repository.js";
import { DeploymentService } from "./deployment.service.js";
import { DeploymentController } from "./deployment.controller.js";
import { ProjectRepository } from "../projects/project.repository.js";

const deploymentRepository = new DeploymentRepository();
const projectRepository = new ProjectRepository();
const deploymentService = new DeploymentService(
  deploymentRepository,
  projectRepository,
);

const deploymentController = new DeploymentController(deploymentService);

const router = Router();

router.post("/", deploymentController.createDeployment);
router.get("/:id", deploymentController.getDeploymentById);
router.get("/", deploymentController.getDeploymentsByProjectId);

export default router;
