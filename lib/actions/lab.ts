"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getCodeRunner } from "@/lib/code-runner";
import { explainPastedError } from "@/lib/compiler-coach/explain";
import type { TestCase } from "@/types/curriculum";

const runSchema = z.object({
  exerciseId: z.string(),
  code: z.string(),
});

export async function runExerciseCode(input: z.infer<typeof runSchema>) {
  const { exerciseId, code } = runSchema.parse(input);
  const user = await getCurrentUser();
  const exercise = await prisma.exercise.findUniqueOrThrow({
    where: { id: exerciseId },
  });

  const tests = exercise.testCases as TestCase[];
  const runner = getCodeRunner();
  const mockRunner = runner as {
    runCode: (s: string, t: TestCase[], sol?: string) => ReturnType<typeof runner.runCode>;
  };
  const result = await mockRunner.runCode(code, tests, exercise.solutionCode);

  const attemptCount = await prisma.exerciseAttempt.count({
    where: { userId: user.id, exerciseId },
  });

  await prisma.exerciseAttempt.create({
    data: {
      userId: user.id,
      exerciseId,
      passed: result.success,
      code,
      output: result.stdout || result.stderr,
      attemptNumber: attemptCount + 1,
    },
  });

  if (result.success) {
    await prisma.user.update({
      where: { id: user.id },
      data: { completedChallenges: { increment: 1 } },
    });
    await prisma.activityLog.create({
      data: {
        userId: user.id,
        type: "EXERCISE_PASSED",
        message: `Passed exercise: ${exercise.title}`,
      },
    });
  } else {
    await prisma.activityLog.create({
      data: {
        userId: user.id,
        type: "EXERCISE_FAILED",
        message: `Failed exercise: ${exercise.title}`,
      },
    });
  }

  return result;
}

export async function explainCompilerOutput(error: string) {
  return explainPastedError(error);
}

export async function getNextHint(exerciseId: string, hintIndex: number) {
  const exercise = await prisma.exercise.findUniqueOrThrow({
    where: { id: exerciseId },
  });
  const hints = exercise.hints as { order: number; text: string }[];
  return hints.find((h) => h.order === hintIndex + 1) ?? hints[hints.length - 1];
}
