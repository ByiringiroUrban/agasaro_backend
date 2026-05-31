import "dotenv/config";
import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@agasaro.rw";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "AgasaroAdmin2024!";
  const name = process.env.SEED_ADMIN_NAME ?? "Agasaro Admin";

  const password_hash = await bcrypt.hash(password, 12);

  const admin = await prisma.user.upsert({
    where: { email },
    update: { name, role: UserRole.SUPER_ADMIN },
    create: {
      email,
      name,
      password_hash,
      role: UserRole.SUPER_ADMIN
    }
  });

  const categories = [
    { name: "Open Doors", slug: "open-doors", description: "Open Doors section" },
    { name: "Wellbeing", slug: "wellbeing", description: "Wellbeing section" },
    { name: "Journeys", slug: "journeys", description: "Journeys section" },
    { name: "Art Of Living", slug: "art-of-living", description: "Art of Living section" },
    { name: "Women", slug: "women", description: "Women stories" },
    { name: "Business", slug: "business", description: "Business stories" }
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description },
      create: cat
    });
  }

  console.log("Seed complete.");
  console.log(`Admin: ${admin.email} (role: ${admin.role})`);
  console.log(`Default password: ${password}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
