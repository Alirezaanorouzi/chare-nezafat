import { PrismaClient } from "@prisma/client";
import { BLOG_SEED_POSTS } from "./blog-seed-data";

export async function seedBlogs(prisma: PrismaClient) {
  for (const post of BLOG_SEED_POSTS) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        metaDescription: post.metaDescription,
        excerpt: post.excerpt,
        sections: post.sections,
        relatedLandingHref: post.relatedLandingHref,
        relatedLandingLabel: post.relatedLandingLabel,
        publishedAt: post.publishedAt,
        published: true,
      },
      create: {
        ...post,
        sections: post.sections,
        published: true,
      },
    });
  }
}

async function main() {
  const prisma = new PrismaClient();
  await seedBlogs(prisma);
  await prisma.$disconnect();
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("prisma/seed-blogs.ts")) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}