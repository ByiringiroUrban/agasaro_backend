-- CreateEnum
CREATE TYPE "ArticleContentType" AS ENUM ('ARTICLE', 'VIDEO');

-- AlterTable
ALTER TABLE "Article" ADD COLUMN "video_url" TEXT,
ADD COLUMN "content_type" "ArticleContentType" NOT NULL DEFAULT 'ARTICLE',
ADD COLUMN "is_featured" BOOLEAN NOT NULL DEFAULT false;
