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

  details: z.string().trim().max(10000, "Details are too long").optional(),

  technologies: z
    .array(
      z
        .string()
        .trim()
        .min(1, "Technology cannot be empty")
        .max(40, "Technology name is too long"),
    )
    .max(20, "You can add up to 20 technologies")
    .optional()
    .default([]),

  imageUrl: z.string().url("Invalid image URL").optional().or(z.literal("")),

  images: z
    .array(z.string().url("Invalid image URL"))
    .max(10, "You can add up to 10 images")
    .optional()
    .default([]),

  githubUrl: z.string().url("Invalid GitHub URL").optional().or(z.literal("")),

  liveUrl: z.string().url("Invalid Live URL").optional().or(z.literal("")),
});

module.exports = {
  createProjectSchema,
};
