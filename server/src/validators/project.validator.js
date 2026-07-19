const { z } = require("zod");

const createProjectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters"),

  imageUrl: z.string().url("Invalid image URL").optional().or(z.literal("")),

  githubUrl: z.string().url("Invalid GitHub URL").optional().or(z.literal("")),

  liveUrl: z.string().url("Invalid Live URL").optional().or(z.literal("")),
});

module.exports = {
  createProjectSchema,
};
