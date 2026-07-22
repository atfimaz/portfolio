const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const ApiError = require("../utils/apiError");
const prisma = require("../config/prisma");
const supabase = require("../config/supabase");

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required.");
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data?.session || !data?.user) {
    if (error?.code === "email_not_confirmed") {
      throw new ApiError(
        401,
        "Please confirm your email before signing in, or re-run npm run seed:admin with SUPABASE_SERVICE_ROLE_KEY set.",
      );
    }

    throw new ApiError(401, "Invalid email or password.");
  }

  const dbUser = await prisma.user.findUnique({
    where: { authId: data.user.id },
  });

  if (!dbUser || dbUser.role !== "ADMIN") {
    throw new ApiError(403, "Admin access required.");
  }

  res.status(200).json(
    new ApiResponse(200, "Signed in successfully.", {
      user: {
        id: dbUser.id,
        authId: dbUser.authId,
        email: dbUser.email,
        role: dbUser.role,
      },
      token: data.session.access_token,
    }),
  );
});

const getCurrentUser = asyncHandler(async (req, res) => {
  const dbUser = await prisma.user.findUnique({
    where: { authId: req.user.id },
  });

  if (!dbUser) {
    throw new ApiError(401, "User not found.");
  }

  res.status(200).json(
    new ApiResponse(200, "User fetched successfully.", {
      id: dbUser.id,
      authId: dbUser.authId,
      email: dbUser.email,
      role: dbUser.role,
    }),
  );
});

module.exports = {
  login,
  getCurrentUser,
};
