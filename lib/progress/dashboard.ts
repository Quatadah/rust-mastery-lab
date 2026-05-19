import { prisma } from "@/lib/prisma";
import type { DashboardStats } from "@/types/progress";
import { getWeakConcepts } from "@/lib/spaced-repetition/review-queue";

export async function getDashboardStats(userId: string): Promise<DashboardStats> {
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    include: {
      progress: true,
      levelStatuses: {
        where: { status: "IN_PROGRESS" },
        include: { level: true },
        take: 1,
      },
    },
  });

  const currentLevel = await prisma.level.findFirst({
    where: { number: user.currentLevelNum },
  });

  let currentLessonTitle: string | null = null;
  if (user.progress?.currentLessonId) {
    const lesson = await prisma.lesson.findUnique({
      where: { id: user.progress.currentLessonId },
    });
    currentLessonTitle = lesson?.title ?? null;
  }

  let currentProjectTitle: string | null = null;
  if (user.progress?.currentProjectId) {
    const project = await prisma.project.findUnique({
      where: { id: user.progress.currentProjectId },
    });
    currentProjectTitle = project?.title ?? null;
  }

  const weak = await getWeakConcepts(userId);

  let recommendedExercise: { slug: string; title: string } | null = null;
  const recSlug = user.progress?.recommendedExerciseSlug;
  if (recSlug) {
    const ex = await prisma.exercise.findUnique({ where: { slug: recSlug } });
    if (ex) recommendedExercise = { slug: ex.slug, title: ex.title };
  }

  return {
    currentLevel: user.currentLevelNum,
    currentLevelTitle: currentLevel?.title ?? `Level ${user.currentLevelNum}`,
    currentLessonTitle,
    currentProjectTitle,
    progressPercent: user.progress?.progressPercent ?? 0,
    streak: user.streak,
    totalMinutes: user.totalMinutes,
    completedChallenges: user.completedChallenges,
    weakConcepts: weak.map((w) => ({
      slug: w.concept.slug,
      title: w.concept.title,
      score: w.masteryScore,
    })),
    recommendedExercise,
  };
}
