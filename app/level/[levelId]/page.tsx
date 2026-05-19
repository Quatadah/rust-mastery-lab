import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { LessonCard } from "@/components/roadmap/lesson-card";
import { ResourceLinkCard } from "@/components/concepts/resource-link-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QuizCard } from "@/components/quiz/quiz-card";
import { getCurrentUser } from "@/lib/auth/get-current-user";

export default async function LevelPage({
  params,
}: {
  params: Promise<{ levelId: string }>;
}) {
  const { levelId } = await params;
  const user = await getCurrentUser();
  const level = await prisma.level.findUnique({
    where: { slug: levelId },
    include: {
      lessons: { orderBy: { order: "asc" } },
      exercises: { orderBy: { order: "asc" }, take: 6 },
      projects: true,
      quizQuestions: { take: 3 },
    },
  });
  if (!level) notFound();

  const completions = await prisma.userLessonCompletion.findMany({
    where: { userId: user.id, lessonId: { in: level.lessons.map((l) => l.id) } },
  });
  const completedIds = new Set(completions.map((c) => c.lessonId));
  const topics = level.topics as string[];
  const links = level.officialLinks as { title: string; url: string }[];

  return (
    <div className="space-y-8">
      <header>
        <Badge variant="outline" className="mb-2">
          Level {level.number}
        </Badge>
        <h1 className="text-2xl font-bold">{level.title}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{level.summary}</p>
      </header>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Topics</h2>
        <ul className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <li key={t}>
              <Badge variant="secondary">{t}</Badge>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Official resources</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {links.map((l) => (
            <ResourceLinkCard key={l.url} title={l.title} url={l.url} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Lessons</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {level.lessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              slug={lesson.slug}
              title={lesson.title}
              estimatedMinutes={lesson.estimatedMinutes}
              completed={completedIds.has(lesson.id)}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Exercises</h2>
        <ul className="space-y-2">
          {level.exercises.map((ex) => (
            <li key={ex.id}>
              <Link
                href={`/lab/${ex.slug}`}
                className="text-sm text-primary hover:underline"
              >
                {ex.title} →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {level.quizQuestions.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold">Quiz</h2>
          <div className="space-y-4">
            {level.quizQuestions.map((q) => (
              <QuizCard
                key={q.id}
                questionId={q.id}
                question={q.question}
                type={q.type}
                options={q.options as string[] | null}
              />
            ))}
          </div>
        </section>
      )}

      {level.projects[0] && (
        <section>
          <h2 className="mb-3 text-lg font-semibold">Project</h2>
          <p className="text-sm text-muted-foreground">{level.projects[0].title}</p>
          <Button asChild className="mt-2" variant="outline">
            <Link href={`/projects/${level.projects[0].slug}`}>Open project</Link>
          </Button>
        </section>
      )}

      <section className="rounded-lg border border-primary/30 bg-primary/5 p-4">
        <h2 className="font-semibold">Checkpoint</h2>
        <p className="mt-2 text-sm text-muted-foreground">{level.checkpointText}</p>
      </section>
    </div>
  );
}
