const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const { PrismaClient } = require("@prisma/client");
const { createClient } = require("@supabase/supabase-js");

const prisma = new PrismaClient();
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY,
);

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL || "atfimaz@gmail.com";
  const password = process.env.SEED_ADMIN_PASSWORD || "Aatif#4733";

  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
    throw new Error("Supabase environment variables are not configured.");
  }

  let authId = null;

  const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (signUpData?.user?.id) {
    authId = signUpData.user.id;
  } else if (signUpError?.message?.includes("already registered")) {
    const { data: signInData, error: signInError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (signInError || !signInData?.user?.id) {
      throw new Error(
        "Unable to sign in to Supabase with the provided seed credentials.",
      );
    }

    authId = signInData.user.id;
  } else if (signUpError) {
    throw new Error(signUpError.message);
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    await prisma.user.update({
      where: { email },
      data: {
        authId,
        role: "ADMIN",
      },
    });
  } else {
    await prisma.user.create({
      data: {
        authId,
        email,
        role: "ADMIN",
      },
    });
  }

  console.log(`Seeded admin user ${email}`);
}

seedAdmin()
  .catch((error) => {
    console.error("Admin seed failed:", error.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
