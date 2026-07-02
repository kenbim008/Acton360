import { prisma } from "@/lib/prisma";
import { ensureAdminUser } from "@/lib/auth";

const DEFAULT_REVIEWS = [
  {
    rating: 5,
    comment:
      "Easy access to vetted vendors and service providers. acton360 saved us hours of searching.",
  },
  {
    rating: 5,
    comment:
      "Posted a job and selected a vendor based on value proposition. Smooth experience.",
  },
  {
    rating: 5,
    comment:
      "As a service provider, customer ratings on acton360 helped enhance my brand.",
  },
];

export async function seedPlatformData() {
  const admin = await ensureAdminUser();
  const reviewCount = await prisma.review.count();
  if (reviewCount === 0) {
    for (const item of DEFAULT_REVIEWS) {
      await prisma.review.create({
        data: {
          authorId: admin.id,
          rating: item.rating,
          comment: item.comment,
        },
      });
    }
  }
}
