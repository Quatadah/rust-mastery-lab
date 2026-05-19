"use client";

import { ConceptBadge } from "@/components/concepts/concept-badge";
import { Button } from "@/components/ui/button";
import { submitReviewAnswer } from "@/lib/actions/progress";

export function ReviewQueue({
  items,
}: {
  items: {
    id: string;
    masteryScore: number;
    concept: { id: string; slug: string; title: string; explanation: string };
  }[];
}) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li
          key={item.id}
          className="rounded-lg border border-border bg-card/50 p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <ConceptBadge title={item.concept.title} score={item.masteryScore} weak />
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => submitReviewAnswer(item.concept.id, true)}
              >
                Got it
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => submitReviewAnswer(item.concept.id, false)}
              >
                Still shaky
              </Button>
            </div>
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {item.concept.explanation}
          </p>
        </li>
      ))}
    </ul>
  );
}
