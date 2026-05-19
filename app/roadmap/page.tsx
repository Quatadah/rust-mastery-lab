import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { RoadmapLevelCard } from "@/components/roadmap/roadmap-level-card";
import type { LevelStatus } from "@/lib/generated/prisma/client";

export default async function RoadmapPage() {
  const user = await getCurrentUser();
  const levels = await prisma.level.findMany({ orderBy: { order: "asc" } });
  const statuses = await prisma.userLevelStatus.findMany({
    where: { userId: user.id },
  });
  const statusMap = Object.fromEntries(
    statuses.map((s) => [s.levelId, s.status as LevelStatus])
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Curriculum roadmap</h1>
        <p className="text-muted-foreground">
          21 levels from toolchain setup to SaaS capstone. Complete checkpoints to unlock the next level.
        </p>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {levels.map((level) => (
          <RoadmapLevelCard
            key={level.id}
            number={level.number}
            slug={level.slug}
            title={level.title}
            summary={level.summary}
            estimatedHours={level.estimatedHours}
            status={statusMap[level.id] ?? "LOCKED"}
          />
        ))}
      </section>
    </div>
  );
}
