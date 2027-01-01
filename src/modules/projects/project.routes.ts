import { Router } from "express";

import { ProjectRepository } from "./project.repository.js";
import { ProjectService } from "./project.service.js";
import { ProjectController } from "./project.controller.js";

const router = Router();

const projectRepository = new ProjectRepository();
const projectService = new ProjectService(projectRepository);
const projectController = new ProjectController(projectService);

router.post("/", projectController.createProject);
router.get("/", projectController.getAllProjects);
router.get("/:id", projectController.getProjectById);
router.delete("/:id", projectController.deleteProjectById);
router.patch("/:id", projectController.updateProjectById);

export default router;
