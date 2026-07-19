const { z } = require("zod");

const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address"),
  password: z.string().trim().min(1, "Password is required"),
});

module.exports = {
  loginSchema,
};
