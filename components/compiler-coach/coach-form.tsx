"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { explainPastedErrorAction } from "@/lib/actions/coach";
import type { CompilerExplanation } from "@/types/curriculum";

export function CoachForm({
  examples,
}: {
  examples: { slug: string; errorCode: string; rawError: string }[];
}) {
  const [error, setError] = useState("");
  const [result, setResult] = useState<CompilerExplanation | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleExplain() {
    setLoading(true);
    try {
      const exp = await explainPastedErrorAction({ error });
      setResult(exp);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <Textarea
        placeholder="Paste rustc error output here…"
        className="min-h-[160px] font-mono text-xs"
        value={error}
        onChange={(e) => setError(e.target.value)}
      />
      <div className="flex flex-wrap gap-2">
        <Button onClick={handleExplain} disabled={loading || error.length < 10}>
          Explain error
        </Button>
        {examples.map((ex) => (
          <Button
            key={ex.slug}
            variant="outline"
            size="sm"
            onClick={() => setError(ex.rawError)}
          >
            {ex.errorCode}
          </Button>
        ))}
      </div>
      {result && (
        <article className="space-y-3 rounded-lg border border-border bg-card p-4 text-sm">
          <p className="font-mono text-primary">{result.errorCode}</p>
          <p>
            <strong>Concept:</strong> {result.concept}
          </p>
          <p>{result.meaning}</p>
          <p>
            <strong>Common cause:</strong> {result.commonCause}
          </p>
          <p>
            <strong>Minimal fix:</strong> {result.minimalFix}
          </p>
          <p>
            <strong>Idiomatic fix:</strong> {result.idiomaticFix}
          </p>
          <p className="text-muted-foreground">
            Related: {result.relatedLesson}
          </p>
        </article>
      )}
    </div>
  );
}
