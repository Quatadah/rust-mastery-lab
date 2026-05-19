import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";

export function LessonCard({
  slug,
  title,
  estimatedMinutes,
  completed,
}: {
  slug: string;
  title: string;
  estimatedMinutes: number;
  completed?: boolean;
}) {
  return (
    <Link href={`/lesson/${slug}`}>
      <Card className="transition-colors hover:border-primary/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">
            {completed && <span className="mr-2 text-primary">✓</span>}
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          {estimatedMinutes} min
        </CardContent>
      </Card>
    </Link>
  );
}
