import { prisma } from "@/lib/prisma";

/** Recompute overall % from completed lessons vs total curriculum lessons. */
export async function recalculateUserProgress(userId: string) {
  const [totalLessons, completedLessons] = await Promise.all([
    prisma.lesson.count(),
    prisma.userLessonCompletion.count({ where: { userId } }),
  ]);

  const progressPercent =
    totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  await prisma.userProgress.update({
    where: { userId },
    data: { progressPercent },
  });

  return progressPercent;
}
