const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const ApiError = require("../utils/apiError");
const prisma = require("../config/prisma");
const supabase = require("../config/supabase");

const LOCAL_ADMIN_EMAIL =
  process.env.ADMIN_EMAIL ||
  process.env.SEED_ADMIN_EMAIL ||
  "atfimaz@gmail.com";
const LOCAL_ADMIN_PASSWORD =
  process.env.ADMIN_PASSWORD || process.env.SEED_ADMIN_PASSWORD || "Aatif#4733";

const createLocalToken = (user) => {
  return `local-admin:${Buffer.from(`${user.id}:${user.email}:${user.role}`).toString("base64")}`;
};

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required.");
  }

  if (email === LOCAL_ADMIN_EMAIL && password === LOCAL_ADMIN_PASSWORD) {
    const dbUser = await prisma.user.upsert({
      where: { email: LOCAL_ADMIN_EMAIL },
      update: {
        role: "ADMIN",
        authId: "local-admin",
      },
      create: {
        authId: "local-admin",
        email: LOCAL_ADMIN_EMAIL,
        role: "ADMIN",
      },
    });

    const token = createLocalToken({
      id: dbUser.id,
      email: dbUser.email,
      role: dbUser.role,
    });

    return res.status(200).json(
      new ApiResponse(200, "Signed in successfully.", {
        user: {
          id: dbUser.id,
          authId: dbUser.authId,
          email: dbUser.email,
          role: dbUser.role,
        },
        token,
      }),
    );
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data?.session || !data?.user) {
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
  res.status(200).json(
    new ApiResponse(200, "User fetched successfully.", {
      id: req.user.id,
      email: req.user.email,
    }),
  );
});

module.exports = {
  login,
  getCurrentUser,
};
