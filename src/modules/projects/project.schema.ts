import { z } from "zod";

export const projectFieldsSchema = z.object({
  name: z.string().trim().min(1).max(255),

  slug: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  description: z.string().optional(),

  sourceType: z.enum(["git", "upload"]),

  repositoryUrl: z.string().url().optional(),
  branch: z.string().optional(),

  rootDirectory: z.string().optional(),
  buildCommand: z.string().optional(),
  startCommand: z.string().optional(),
});

export const createProjectSchema = projectFieldsSchema.superRefine(
  (data, ctx) => {
    if (data.sourceType === "git" && !data.repositoryUrl) {
      ctx.addIssue({
        code: "custom",
        path: ["repositoryUrl"],
        message: "Repository URL is required for Git projects",
      });
    }
  },
);

export const updateProjectSchema = projectFieldsSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
  });

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
