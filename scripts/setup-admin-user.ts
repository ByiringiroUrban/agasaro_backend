import "dotenv/config";
import bcrypt from "bcryptjs";
import { Pool } from "pg";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { UserRole } from "@prisma/client";

const ADMIN_EMAIL = "byiringirourban20@gmail.com";
const ADMIN_PASSWORD = "12345678";
const ADMIN_NAME = "Urban Byiringiro";

async function ensureDatabase(adminUrl: string, dbName: string) {
  const pool = new Pool({ connectionString: adminUrl });
  try {
    const result = await pool.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [dbName]
    );
    if (result.rowCount === 0) {
      await pool.query(`CREATE DATABASE ${dbName}`);
      console.log(`Created database "${dbName}"`);
    } else {
      console.log(`Database "${dbName}" already exists`);
    }
  } finally {
    await pool.end();
  }
}

async function upsertAdmin(databaseUrl: string) {
  const pool = new Pool({ connectionString: databaseUrl });
  const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

  try {
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
    const user = await prisma.user.upsert({
      where: { email: ADMIN_EMAIL },
      update: {
        name: ADMIN_NAME,
        password_hash: passwordHash,
        role: UserRole.SUPER_ADMIN
      },
      create: {
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password_hash: passwordHash,
        role: UserRole.SUPER_ADMIN
      },
      select: { id: true, email: true, name: true, role: true }
    });

    console.log("Admin user ready:");
    console.log(JSON.stringify(user, null, 2));
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

async function main() {
  const adminUrl =
    process.env.PG_ADMIN_URL ??
    "postgresql://postgres:urban@localhost:5432/postgres";
  const databaseUrl =
    process.env.DATABASE_URL ??
    "postgresql://postgres:urban@localhost:5432/agasaro_magasin?schema=public";

  await ensureDatabase(adminUrl, "agasaro_magasin");
  await upsertAdmin(databaseUrl);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
