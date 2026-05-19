import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  missionTaskHref,
  type MissionTask,
} from "@/lib/daily-mission/task-link";
import {
  BookOpen,
  Code2,
  Bug,
  HelpCircle,
  FolderKanban,
  PenLine,
  CheckCircle2,
} from "lucide-react";

const TYPE_META: Record<
  string,
  { icon: typeof BookOpen; label: string; className: string }
> = {
  READING: {
    icon: BookOpen,
    label: "Reading",
    className: "border-blue-500/30 bg-blue-500/10 text-blue-300",
  },
  CODING: {
    icon: Code2,
    label: "Coding",
    className: "border-primary/30 bg-primary/10 text-primary",
  },
  DEBUGGING: {
    icon: Bug,
    label: "Debugging",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  },
  QUIZ: {
    icon: HelpCircle,
    label: "Quiz",
    className: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  },
  PROJECT: {
    icon: FolderKanban,
    label: "Project",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  REFLECTION: {
    icon: PenLine,
    label: "Reflection",
    className: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
  },
};

export function DailyMissionView({
  dayNumber,
  title,
  description,
  tasks,
  completed,
}: {
  dayNumber: number;
  title: string;
  description: string;
  tasks: MissionTask[];
  completed?: boolean;
}) {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          Day {dayNumber} mission
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
        {completed && (
          <p className="mt-3 flex items-center gap-2 text-sm text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            Mission marked complete
          </p>
        )}
      </header>

      <ol className="space-y-4">
        {tasks.map((task, index) => {
          const meta = TYPE_META[task.type] ?? TYPE_META.READING;
          const Icon = meta.icon;
          const href = missionTaskHref(task);

          return (
            <li key={`${task.type}-${index}`}>
              <Card className="border-border/80 bg-card/40 transition-colors hover:border-primary/30">
                <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                      {index + 1}
                    </span>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant="outline"
                          className={`gap-1 ${meta.className}`}
                        >
                          <Icon className="h-3 w-3" />
                          {meta.label}
                        </Badge>
                      </div>
                      <h2 className="text-base font-semibold text-foreground">
                        {task.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {task.description}
                      </p>
                    </div>
                  </div>
                  {href ? (
                    <Button asChild variant="outline" size="sm" className="shrink-0">
                      <Link href={href}>Start task</Link>
                    </Button>
                  ) : (
                    <span className="text-xs text-muted-foreground sm:pt-2">
                      Journal in your notes
                    </span>
                  )}
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
