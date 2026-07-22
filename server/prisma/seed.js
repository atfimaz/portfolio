const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const { PrismaClient } = require("@prisma/client");
const { createClient } = require("@supabase/supabase-js");

const prisma = new PrismaClient();

async function ensureConfirmedAuthUser(email, password) {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!process.env.SUPABASE_URL) {
    throw new Error("SUPABASE_URL is not configured.");
  }

  if (!serviceRoleKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY is required to seed a confirmed admin. Add it from Supabase → Project Settings → API.",
    );
  }

  const supabaseAdmin = createClient(process.env.SUPABASE_URL, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data: created, error: createError } =
    await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

  if (created?.user?.id) {
    return created.user.id;
  }

  const alreadyExists =
    createError?.message?.toLowerCase().includes("already") ||
    createError?.status === 422;

  if (!alreadyExists) {
    throw new Error(createError?.message || "Unable to create Supabase user.");
  }

  const { data: listed, error: listError } =
    await supabaseAdmin.auth.admin.listUsers({ perPage: 200 });

  if (listError) {
    throw new Error(listError.message);
  }

  const existing = listed.users.find(
    (user) => user.email?.toLowerCase() === email.toLowerCase(),
  );

  if (!existing) {
    throw new Error(
      "Supabase user already exists but could not be found while seeding.",
    );
  }

  const { data: updated, error: updateError } =
    await supabaseAdmin.auth.admin.updateUserById(existing.id, {
      password,
      email_confirm: true,
    });

  if (updateError || !updated?.user?.id) {
    throw new Error(
      updateError?.message || "Unable to confirm existing Supabase admin user.",
    );
  }

  return updated.user.id;
}

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in server/.env before seeding.",
    );
  }

  if (password.length < 8) {
    throw new Error("SEED_ADMIN_PASSWORD must be at least 8 characters.");
  }

  const authId = await ensureConfirmedAuthUser(email, password);

  await prisma.user.upsert({
    where: { email },
    update: {
      authId,
      role: "ADMIN",
    },
    create: {
      authId,
      email,
      role: "ADMIN",
    },
  });

  console.log(`Seeded confirmed admin user ${email}`);
}

seedAdmin()
  .catch((error) => {
    console.error("Admin seed failed:", error.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
