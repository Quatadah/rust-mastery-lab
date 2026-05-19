import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { ProjectMilestoneList } from "@/components/projects/project-milestone-list";
import { MarkdownContent } from "@/components/markdown-content";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const user = await getCurrentUser();
  const project = await prisma.project.findUnique({
    where: { slug: projectId },
    include: { milestones: { orderBy: { order: "asc" } } },
  });
  if (!project) notFound();

  const progress = await prisma.userProjectProgress.findMany({
    where: { userId: user.id, projectId: project.id, completed: true },
  });
  const completedIds = progress
    .map((p) => p.milestoneId)
    .filter((id): id is string => id !== null);

  const goals = project.goals as string[];
  const fileStructure = project.fileStructure as {
    crates: { path: string; role: string }[];
  };

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="text-2xl font-bold">{project.title}</h1>
        <MarkdownContent content={project.overview} />
      </header>

      <section>
        <h2 className="mb-2 font-semibold">Goals</h2>
        <ul className="list-inside list-disc text-sm text-muted-foreground">
          {goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 font-semibold">File structure</h2>
        <pre className="rounded-md border border-border bg-zinc-950 p-3 font-mono text-xs">
          {fileStructure.crates?.map((c) => `${c.path}  # ${c.role}`).join("\n")}
        </pre>
      </section>

      <section>
        <h2 className="mb-4 font-semibold">Milestones</h2>
        <ProjectMilestoneList
          milestones={project.milestones}
          completedIds={completedIds}
        />
      </section>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Review my solution</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Solution review</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Automated review is coming soon. For now, compare your solution against
            the milestone checklist and run cargo test / clippy locally.
          </p>
        </DialogContent>
      </Dialog>
    </article>
  );
}
