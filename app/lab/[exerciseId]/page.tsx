import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ExerciseRunner } from "@/components/lab/exercise-runner";

export default async function LabPage({
  params,
}: {
  params: Promise<{ exerciseId: string }>;
}) {
  const { exerciseId } = await params;
  const exercise = await prisma.exercise.findUnique({
    where: { slug: exerciseId },
  });
  if (!exercise) notFound();

  const hints = exercise.hints as { order: number; text: string }[];

  return (
    <section className="space-y-4">
      <header>
        <p className="text-sm text-primary font-mono">Code Lab</p>
        <h1 className="text-xl font-bold">{exercise.title}</h1>
      </header>
      <ExerciseRunner
        exerciseId={exercise.id}
        title={exercise.title}
        instructions={exercise.instructions}
        starterCode={exercise.starterCode}
        hints={hints}
      />
    </section>
  );
}
