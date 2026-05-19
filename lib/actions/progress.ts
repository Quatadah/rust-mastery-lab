"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { updateMastery } from "@/lib/spaced-repetition/review-queue";
import { recalculateUserProgress } from "@/lib/progress/recalculate";

export async function completeLesson(lessonId: string) {
  const user = await getCurrentUser();
  await prisma.userLessonCompletion.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    create: { userId: user.id, lessonId },
    update: {},
  });
  await prisma.activityLog.create({
    data: {
      userId: user.id,
      type: "LESSON_COMPLETED",
      message: "Lesson completed",
      metadata: { lessonId },
    },
  });
  await prisma.user.update({
    where: { id: user.id },
    data: { totalMinutes: { increment: 15 } },
  });
  await recalculateUserProgress(user.id);
}

const quizSchema = z.object({
  questionId: z.string(),
  answer: z.string(),
});

export async function submitQuiz(input: z.infer<typeof quizSchema>) {
  const { questionId, answer } = quizSchema.parse(input);
  const user = await getCurrentUser();
  const question = await prisma.quizQuestion.findUniqueOrThrow({
    where: { id: questionId },
  });

  const normalized = (s: string) => s.trim().toLowerCase();
  const correct =
    normalized(answer) === normalized(question.correctAnswer) ||
    normalized(question.correctAnswer).includes(normalized(answer));

  await prisma.quizAttempt.create({
    data: {
      userId: user.id,
      questionId,
      correct,
      answer,
    },
  });

  const concept = await prisma.concept.findFirst({
    where: { tags: { has: "fundamentals" } },
  });
  if (concept) await updateMastery(user.id, concept.id, correct);

  await prisma.activityLog.create({
    data: {
      userId: user.id,
      type: correct ? "QUIZ_PASSED" : "QUIZ_FAILED",
      message: correct ? "Quiz correct" : "Quiz incorrect",
    },
  });

  return { correct, explanation: question.explanation };
}

export async function toggleProjectMilestone(milestoneId: string, completed: boolean) {
  const user = await getCurrentUser();
  const milestone = await prisma.projectMilestone.findUniqueOrThrow({
    where: { id: milestoneId },
  });

  await prisma.userProjectProgress.upsert({
    where: {
      userId_projectId_milestoneId: {
        userId: user.id,
        projectId: milestone.projectId,
        milestoneId,
      },
    },
    create: {
      userId: user.id,
      projectId: milestone.projectId,
      milestoneId,
      completed,
    },
    update: { completed },
  });

  if (completed) {
    await prisma.activityLog.create({
      data: {
        userId: user.id,
        type: "PROJECT_MILESTONE",
        message: `Milestone: ${milestone.title}`,
      },
    });
  }
}

export async function submitReviewAnswer(conceptId: string, correct: boolean) {
  const user = await getCurrentUser();
  const score = await updateMastery(user.id, conceptId, correct);
  return { score };
}
