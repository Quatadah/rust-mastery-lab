import { prisma } from "@/lib/prisma";

export async function updateMastery(
  userId: string,
  conceptId: string,
  correct: boolean
) {
  const delta = correct ? 8 : -12;
  const existing = await prisma.reviewItem.findUnique({
    where: { userId_conceptId: { userId, conceptId } },
  });

  const score = Math.max(
    0,
    Math.min(100, (existing?.masteryScore ?? 50) + delta)
  );

  await prisma.reviewItem.upsert({
    where: { userId_conceptId: { userId, conceptId } },
    create: {
      userId,
      conceptId,
      masteryScore: score,
      lastReviewedAt: new Date(),
      nextReviewAt: new Date(Date.now() + 86400000),
    },
    update: {
      masteryScore: score,
      lastReviewedAt: new Date(),
      nextReviewAt: new Date(Date.now() + 86400000),
    },
  });

  return score;
}

export async function getReviewQueue(userId: string) {
  return prisma.reviewItem.findMany({
    where: { userId, masteryScore: { lt: 70 } },
    include: { concept: true },
    orderBy: { masteryScore: "asc" },
    take: 20,
  });
}

export async function getWeakConcepts(userId: string) {
  return prisma.reviewItem.findMany({
    where: { userId, masteryScore: { lt: 40 } },
    include: { concept: true },
    orderBy: { masteryScore: "asc" },
  });
}
