import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { SkillRadar } from "@/components/analytics/skill-radar";
import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { getSkillRadarData } from "@/lib/progress/skill-radar";

export default async function AnalyticsPage() {
  const user = await getCurrentUser();
  const attempts = await prisma.exerciseAttempt.groupBy({
    by: ["passed"],
    where: { userId: user.id },
    _count: true,
  });
  const quizAttempts = await prisma.quizAttempt.findMany({
    where: { userId: user.id },
  });
  const correct = quizAttempts.filter((a) => a.correct).length;
  const accuracy =
    quizAttempts.length > 0
      ? Math.round((correct / quizAttempts.length) * 100)
      : 0;

  const radar = await getSkillRadarData(user.id);

  const activities = await prisma.activityLog.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const levels = await prisma.level.findMany({
    orderBy: { number: "asc" },
    include: {
      userStatuses: { where: { userId: user.id } },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Progress analytics</h1>
        <p className="text-muted-foreground">
          Track mastery, quiz accuracy, and activity over time.
        </p>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Skill radar">
          <SkillRadar data={radar} />
        </DashboardCard>
        <DashboardCard title="Summary">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt>Quiz accuracy</dt>
              <dd>{accuracy}%</dd>
            </div>
            <div className="flex justify-between">
              <dt>Exercise attempts</dt>
              <dd>
                {attempts.reduce((s, a) => s + a._count, 0)}
              </dd>
            </div>
          </dl>
        </DashboardCard>
      </section>

      <DashboardCard title="Progress by level">
        <ul className="space-y-1 text-sm">
          {levels.map((l) => (
            <li key={l.id} className="flex justify-between">
              <span>L{l.number} {l.title}</span>
              <span className="text-muted-foreground">
                {l.userStatuses[0]?.status ?? "LOCKED"}
              </span>
            </li>
          ))}
        </ul>
      </DashboardCard>

      <DashboardCard title="Recent activity">
        <ul className="space-y-2 text-sm text-muted-foreground">
          {activities.map((a) => (
            <li key={a.id}>{a.message}</li>
          ))}
        </ul>
      </DashboardCard>
    </div>
  );
}
