import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getDashboardStats } from "@/lib/progress/dashboard";
import { getTodayMission } from "@/lib/daily-mission/get-today-mission";
import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { ProgressRing } from "@/components/dashboard/progress-ring";
import { DailyMissionCard } from "@/components/dashboard/daily-mission-card";
import { WeakConceptsPanel } from "@/components/dashboard/weak-concepts-panel";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const stats = await getDashboardStats(user.id);
  const mission = await getTodayMission(user.id);
  const missionTasks = (mission?.tasks ?? []) as {
    type: string;
    title: string;
    description: string;
    targetSlug?: string;
  }[];

  const continueHref = stats.recommendedExercise
    ? `/lab/${stats.recommendedExercise.slug}`
    : "/roadmap";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user.name}. Continue your Rust mastery path.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <DashboardCard title="Overall progress">
          <div className="flex justify-center py-2">
            <ProgressRing value={stats.progressPercent} label="Curriculum" />
          </div>
        </DashboardCard>

        <DashboardCard title="Current focus">
          <p className="text-lg font-semibold">Level {stats.currentLevel}</p>
          <p className="text-sm text-muted-foreground">{stats.currentLevelTitle}</p>
          {stats.currentLessonTitle && (
            <p className="mt-2 text-sm">Lesson: {stats.currentLessonTitle}</p>
          )}
          {stats.currentProjectTitle && (
            <p className="text-sm">Project: {stats.currentProjectTitle}</p>
          )}
        </DashboardCard>

        <DashboardCard title="Stats">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Streak</dt>
              <dd className="font-medium">{stats.streak} days</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Time spent</dt>
              <dd className="font-medium">{stats.totalMinutes} min</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Challenges</dt>
              <dd className="font-medium">{stats.completedChallenges}</dd>
            </div>
          </dl>
        </DashboardCard>

        {mission && (
          <div className="md:col-span-2">
            <DailyMissionCard
              title={mission.title}
              description={mission.description}
              tasks={missionTasks}
            />
          </div>
        )}

        <WeakConceptsPanel concepts={stats.weakConcepts} />
      </div>

      <DashboardCard title="Continue learning">
        <p className="mb-4 text-sm text-muted-foreground">
          {stats.recommendedExercise
            ? `Recommended: ${stats.recommendedExercise.title}`
            : "Pick up where you left off on the roadmap."}
        </p>
        <Button asChild>
          <Link href={continueHref}>Continue learning →</Link>
        </Button>
      </DashboardCard>
    </div>
  );
}
