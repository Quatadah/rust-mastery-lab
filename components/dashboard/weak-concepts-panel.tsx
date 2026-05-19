import Link from "next/link";
import { DashboardCard } from "./dashboard-card";
import { ConceptBadge } from "@/components/concepts/concept-badge";

export function WeakConceptsPanel({
  concepts,
}: {
  concepts: { slug: string; title: string; score: number }[];
}) {
  return (
    <DashboardCard title="Weak areas">
      {concepts.length === 0 ? (
        <p className="text-sm text-muted-foreground">No weak concepts — keep going.</p>
      ) : (
        <ul className="space-y-2">
          {concepts.map((c) => (
            <li key={c.slug} className="flex items-center justify-between">
              <Link href={`/concepts/${c.slug}`}>
                <ConceptBadge title={c.title} score={c.score} weak />
              </Link>
              <span className="text-xs text-muted-foreground">{c.score}%</span>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}
