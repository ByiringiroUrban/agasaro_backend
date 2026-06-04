import "dotenv/config";
import {
  PrismaClient,
  UserRole,
  ArticleStatus,
  ArticleContentType
} from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";
import {
  SEED_CATEGORIES,
  SEED_USERS,
  SEED_ARTICLES,
  SEED_COMMENTS,
  SEED_SUBSCRIBERS,
  type SeedAuthorKey
} from "./seed-data";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

const DEFAULT_PASSWORD = process.env.SEED_DEFAULT_PASSWORD ?? "AgasaroTest2024!";

async function seedUsers() {
  const password_hash = await bcrypt.hash(DEFAULT_PASSWORD, 12);
  const byKey = new Map<string, { id: string; email: string }>();

  for (const user of SEED_USERS) {
    const role =
      user.role === "SUPER_ADMIN"
        ? UserRole.SUPER_ADMIN
        : user.role === "EDITOR"
          ? UserRole.EDITOR
          : UserRole.AUTHOR;

    const record = await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        role,
        bio: user.bio,
        profile_picture: user.profile_picture
      },
      create: {
        email: user.email,
        name: user.name,
        password_hash,
        role,
        bio: user.bio,
        profile_picture: user.profile_picture
      }
    });

    byKey.set(user.key, { id: record.id, email: record.email });
  }

  return byKey;
}

async function seedCategories() {
  const bySlug = new Map<string, string>();

  for (const cat of SEED_CATEGORIES) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon_url: "icon_url" in cat ? cat.icon_url : undefined
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        icon_url: "icon_url" in cat ? cat.icon_url : undefined
      }
    });
    bySlug.set(cat.slug, record.id);
  }

  return bySlug;
}

async function seedArticles(
  categoryIds: Map<string, string>,
  userIds: Map<string, { id: string; email: string }>
) {
  const authorId = (key: SeedAuthorKey) => {
    const user = userIds.get(key);
    if (!user) throw new Error(`Missing seed user: ${key}`);
    return user.id;
  };

  const articleIds = new Map<string, string>();

  for (const item of SEED_ARTICLES) {
    const category_id = categoryIds.get(item.categorySlug);
    if (!category_id) {
      throw new Error(`Unknown category slug in seed: ${item.categorySlug}`);
    }

    const status =
      item.status === "DRAFT"
        ? ArticleStatus.DRAFT
        : item.status === "ARCHIVED"
          ? ArticleStatus.ARCHIVED
          : ArticleStatus.PUBLISHED;

    const record = await prisma.article.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        content: item.content,
        summary: item.summary,
        featured_image_url: item.featured_image_url,
        video_url: item.video_url,
        content_type:
          item.content_type === "VIDEO"
            ? ArticleContentType.VIDEO
            : ArticleContentType.ARTICLE,
        is_featured: item.is_featured ?? false,
        author_id: authorId(item.authorKey),
        category_id,
        status,
        published_at: new Date(item.published_at),
        views_count: item.views_count ?? 0
      },
      create: {
        title: item.title,
        slug: item.slug,
        content: item.content,
        summary: item.summary,
        featured_image_url: item.featured_image_url,
        video_url: item.video_url,
        content_type:
          item.content_type === "VIDEO"
            ? ArticleContentType.VIDEO
            : ArticleContentType.ARTICLE,
        is_featured: item.is_featured ?? false,
        author_id: authorId(item.authorKey),
        category_id,
        status,
        published_at: new Date(item.published_at),
        views_count: item.views_count ?? 0
      }
    });

    articleIds.set(item.slug, record.id);
  }

  return articleIds;
}

async function seedComments(articleIds: Map<string, string>) {
  for (const comment of SEED_COMMENTS) {
    const article_id = articleIds.get(comment.articleSlug);
    if (!article_id) continue;

    const existing = await prisma.comment.findFirst({
      where: {
        article_id,
        email: comment.email,
        comment_text: comment.comment_text
      }
    });

    if (existing) {
      await prisma.comment.update({
        where: { id: existing.id },
        data: { is_approved: comment.is_approved, user_name: comment.user_name }
      });
    } else {
      await prisma.comment.create({
        data: {
          article_id,
          user_name: comment.user_name,
          email: comment.email,
          comment_text: comment.comment_text,
          is_approved: comment.is_approved
        }
      });
    }
  }
}

async function seedSubscribers() {
  for (const sub of SEED_SUBSCRIBERS) {
    await prisma.subscriber.upsert({
      where: { email: sub.email },
      update: { is_active: sub.is_active },
      create: { email: sub.email, is_active: sub.is_active }
    });
  }
}

async function maybeReset() {
  if (process.env.SEED_RESET !== "true") return;

  console.log("SEED_RESET=true — clearing articles, comments, subscribers…");
  await prisma.comment.deleteMany();
  await prisma.article.deleteMany();
  await prisma.subscriber.deleteMany();
}

async function main() {
  await maybeReset();

  const userIds = await seedUsers();
  const categoryIds = await seedCategories();
  const articleIds = await seedArticles(categoryIds, userIds);

  await seedComments(articleIds);
  await seedSubscribers();

  const published = SEED_ARTICLES.filter((a) => a.status !== "DRAFT").length;
  const featured = SEED_ARTICLES.filter((a) => a.is_featured).length;

  console.log("\n✅ Agasaro seed complete\n");
  console.log(`   Categories: ${SEED_CATEGORIES.length}`);
  console.log(`   Users:      ${SEED_USERS.length}`);
  console.log(`   Articles:   ${SEED_ARTICLES.length} (${published} published, ${featured} featured)`);
  console.log(`   Comments:   ${SEED_COMMENTS.length}`);
  console.log(`   Subscribers:${SEED_SUBSCRIBERS.length}`);
  console.log("\n   Test logins (same password for all seed users):");
  for (const u of SEED_USERS) {
    console.log(`   • ${u.email} (${u.role})`);
  }
  console.log(`\n   Password: ${DEFAULT_PASSWORD}`);
  console.log("\n   Sample article URLs (with site on :3000):");
  console.log("   • http://localhost:3000/article/bdf-imishinga-miliyari-6");
  console.log("   • http://localhost:3000/article/architecture-tomorrow-open-doors");
  console.log("\n   Re-run with SEED_RESET=true to wipe articles/comments first.\n");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
