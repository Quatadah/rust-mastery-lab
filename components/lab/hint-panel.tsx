"use client";

import { Button } from "@/components/ui/button";

export function HintPanel({
  hints,
  visibleCount,
  onRequestHint,
}: {
  hints: { order: number; text: string }[];
  visibleCount: number;
  onRequestHint: () => void;
}) {
  const shown = hints.filter((h) => h.order <= visibleCount);
  return (
    <div className="space-y-2 rounded-md border border-border bg-card/50 p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">Hints</span>
        <Button variant="ghost" size="sm" onClick={onRequestHint}>
          I&apos;m stuck
        </Button>
      </div>
      {shown.length === 0 ? (
        <p className="text-xs text-muted-foreground">Click when you need a nudge.</p>
      ) : (
        <ul className="space-y-1 text-sm">
          {shown.map((h) => (
            <li key={h.order}>• {h.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
