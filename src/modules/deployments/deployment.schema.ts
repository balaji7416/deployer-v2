import { z } from "zod";

export const createDeploymentSchema = z.object({
  projectId: z.uuid(),
});

export type createDeploymentInput = z.infer<typeof createDeploymentSchema>;
