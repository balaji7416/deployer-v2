import express from "express";
import projectRoutes from "../modules/projects/project.routes.js";
import deploymentRoutes from "../modules/deployments/deployment.routes.js";

import { errorMiddleWare } from "./middlewares/error.middleware.js";
const app = express();

app.disable("x-powered-by");

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

app.use("/projects", projectRoutes);
app.use("/deployments", deploymentRoutes);

app.use(errorMiddleWare);

export default app;
