import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ConceptBadge({
  title,
  score,
  weak,
}: {
  title: string;
  score?: number;
  weak?: boolean;
}) {
  return (
    <Badge
      variant={weak ? "destructive" : "secondary"}
      className={cn(weak && "bg-destructive/20 text-destructive")}
    >
      {title}
      {score !== undefined && ` · ${score}%`}
    </Badge>
  );
}
