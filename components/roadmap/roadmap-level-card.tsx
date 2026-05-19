import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Lock, CheckCircle2, Circle, PlayCircle } from "lucide-react";

const statusConfig = {
  LOCKED: { icon: Lock, label: "Locked", variant: "outline" as const },
  AVAILABLE: { icon: Circle, label: "Available", variant: "secondary" as const },
  IN_PROGRESS: { icon: PlayCircle, label: "In progress", variant: "default" as const },
  COMPLETED: { icon: CheckCircle2, label: "Completed", variant: "default" as const },
};

export function RoadmapLevelCard({
  number,
  slug,
  title,
  summary,
  estimatedHours,
  status,
}: {
  number: number;
  slug: string;
  title: string;
  summary: string;
  estimatedHours: number;
  status: keyof typeof statusConfig;
}) {
  const cfg = statusConfig[status];
  const Icon = cfg.icon;
  const locked = status === "LOCKED";

  const content = (
    <Card
      className={cn(
        "h-full transition-colors",
        locked && "opacity-50",
        !locked && "hover:border-primary/40"
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline" className="font-mono">
            L{number}
          </Badge>
          <Badge variant={cfg.variant} className="gap-1">
            <Icon className="h-3 w-3" />
            {cfg.label}
          </Badge>
        </div>
        <CardTitle className="text-base leading-snug">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="line-clamp-2 text-xs text-muted-foreground">{summary}</p>
        <p className="mt-2 text-xs text-muted-foreground">~{estimatedHours}h</p>
      </CardContent>
    </Card>
  );

  if (locked) return content;
  return <Link href={`/level/${slug}`}>{content}</Link>;
}
