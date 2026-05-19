import Link from "next/link";
import { DashboardCard } from "./dashboard-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function DailyMissionCard({
  title,
  description,
  tasks,
}: {
  title: string;
  description: string;
  tasks: { type: string; title: string; description: string; targetSlug?: string }[];
}) {
  return (
    <DashboardCard title="Today's mission">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <ul className="mt-4 space-y-2">
        {tasks.slice(0, 5).map((t, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <Badge variant="outline" className="shrink-0 text-xs">
              {t.type}
            </Badge>
            <span>{t.title}</span>
          </li>
        ))}
      </ul>
      <Button asChild className="mt-4 w-full" size="sm">
        <Link href="/mission">View full mission</Link>
      </Button>
    </DashboardCard>
  );
}
