import { prisma } from "../../../db/prisma";

function startOfMonth(date = new Date()): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function startOfLastMonth(date = new Date()): Date {
  return new Date(date.getFullYear(), date.getMonth() - 1, 1);
}

export async function getOverviewStats() {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const lastMonthStart = startOfLastMonth(now);

  const [
    totalArticles,
    publishedArticles,
    totalCategories,
    viewsAll,
    viewsThisMonth,
    donationsAll,
    donationsThisMonth,
    donationsLastMonth,
    recentArticles
  ] = await Promise.all([
    prisma.article.count(),
    prisma.article.count({ where: { status: "PUBLISHED" } }),
    prisma.category.count(),
    prisma.article.aggregate({ _sum: { views_count: true } }),
    prisma.article.aggregate({
      _sum: { views_count: true },
      where: { published_at: { gte: monthStart } }
    }),
    prisma.donation.aggregate({
      _sum: { amount: true },
      where: { status: "COMPLETED" }
    }),
    prisma.donation.aggregate({
      _sum: { amount: true },
      where: { status: "COMPLETED", created_at: { gte: monthStart } }
    }),
    prisma.donation.aggregate({
      _sum: { amount: true },
      where: {
        status: "COMPLETED",
        created_at: { gte: lastMonthStart, lt: monthStart }
      }
    }),
    prisma.article.findMany({
      take: 5,
      orderBy: { created_at: "desc" },
      include: {
        author: { select: { name: true } },
        category: { select: { name: true } }
      }
    })
  ]);

  const categoriesWithCounts = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { articles: true } } }
  });

  const totalViews = viewsAll._sum.views_count ?? 0;
  const monthlyViews = viewsThisMonth._sum.views_count ?? 0;
  const donationTotal = donationsAll._sum.amount ?? 0;
  const donationMonth = donationsThisMonth._sum.amount ?? 0;
  const donationLast = donationsLastMonth._sum.amount ?? 0;

  const donationGrowth =
    donationLast > 0
      ? Math.round(((donationMonth - donationLast) / donationLast) * 100)
      : donationMonth > 0
        ? 100
        : 0;

  return {
    totalArticles,
    publishedArticles,
    totalCategories,
    totalViews,
    monthlyViews,
    donationTotalRwf: donationTotal,
    donationMonthRwf: donationMonth,
    donationGrowthPercent: donationGrowth,
    categoriesDistribution: categoriesWithCounts.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      articleCount: c._count.articles
    })),
    recentArticles: recentArticles.map((a) => ({
      id: a.id,
      title: a.title,
      slug: a.slug,
      author: a.author.name,
      category: a.category.name,
      publishedAt: a.published_at,
      createdAt: a.created_at
    }))
  };
}
