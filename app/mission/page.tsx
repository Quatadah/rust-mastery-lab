import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getTodayMission } from "@/lib/daily-mission/get-today-mission";
import { DailyMissionView } from "@/components/mission/daily-mission-view";
import type { MissionTask } from "@/lib/daily-mission/task-link";
import { Button } from "@/components/ui/button";
import { differenceInDays } from "date-fns";

export default async function DailyMissionPage() {
  const user = await getCurrentUser();
  const mission = await getTodayMission(user.id);

  if (!mission) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 text-center py-12">
        <h1 className="text-2xl font-bold">Daily mission</h1>
        <p className="text-muted-foreground">No mission available yet.</p>
        <Button asChild>
          <Link href="/roadmap">Browse roadmap</Link>
        </Button>
      </div>
    );
  }

  const dayNumber = Math.min(
    30,
    Math.max(1, differenceInDays(new Date(), user.createdAt) + 1)
  );
  const tasks = mission.tasks as MissionTask[];
  const userMission = mission.userMissions[0];

  return (
    <div className="mx-auto max-w-3xl">
      <DailyMissionView
        dayNumber={dayNumber}
        title={mission.title}
        description={mission.description}
        tasks={tasks}
        completed={userMission?.completed}
      />
    </div>
  );
}
