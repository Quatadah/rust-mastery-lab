import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { LessonProse } from "@/components/lesson/lesson-prose";
import { Button } from "@/components/ui/button";
import { markLessonComplete } from "@/lib/actions/lesson";
import { Clock, ChevronLeft, FlaskConical } from "lucide-react";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = await prisma.lesson.findUnique({
    where: { slug: lessonId },
    include: { level: true, exercises: { take: 3 } },
  });
  if (!lesson) notFound();

  return (
    <article className="mx-auto max-w-[42rem] pb-12">
      <Link
        href={`/level/${lesson.level.slug}`}
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Level {lesson.level.number}
      </Link>

      <header className="mb-10 border-b border-border pb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          Level {lesson.level.number} · {lesson.level.title}
        </p>
        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-[2rem] sm:leading-tight">
          {lesson.title}
        </h1>
        <p className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" aria-hidden />
          {lesson.estimatedMinutes} min read
        </p>
      </header>

      <LessonProse content={lesson.content} variant="lesson" />

      {lesson.exercises.length > 0 && (
        <section className="mt-12 rounded-xl border border-border bg-card/40 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <FlaskConical className="h-5 w-5 text-primary" aria-hidden />
            Practice in Code Lab
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Apply what you read — fix real compiler errors and ship small Rust programs.
          </p>
          <Button asChild className="mt-4">
            <Link href={`/lab/${lesson.exercises[0].slug}`}>Open exercise</Link>
          </Button>
        </section>
      )}

      <footer className="mt-10 border-t border-border pt-8">
        <form action={markLessonComplete.bind(null, lesson.id, lesson.slug)}>
          <Button type="submit" size="lg">
            Mark lesson complete
          </Button>
        </form>
      </footer>
    </article>
  );
}
