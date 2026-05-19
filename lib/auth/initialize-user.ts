import { prisma } from "@/lib/prisma";
import { LevelStatus } from "@/lib/generated/prisma/client";

/** Fresh account: level 0 available, everything else locked, 0% progress. */
export async function initializeUserProgress(userId: string) {
  const levels = await prisma.level.findMany({ orderBy: { number: "asc" } });
  const level0 = levels.find((l) => l.number === 0);

  const firstLesson = level0
    ? await prisma.lesson.findFirst({
        where: { levelId: level0.id },
        orderBy: { order: "asc" },
      })
    : null;

  const firstExercise = level0
    ? await prisma.exercise.findFirst({
        where: { levelId: level0.id },
        orderBy: { order: "asc" },
      })
    : null;

  for (const level of levels) {
    await prisma.userLevelStatus.create({
      data: {
        userId,
        levelId: level.id,
        status:
          level.number === 0 ? LevelStatus.AVAILABLE : LevelStatus.LOCKED,
      },
    });
  }

  await prisma.userProgress.create({
    data: {
      userId,
      currentLevelId: level0?.id,
      currentLessonId: firstLesson?.id,
      progressPercent: 0,
      weakConceptSlugs: [],
      recommendedExerciseSlug: firstExercise?.slug,
    },
  });
}
