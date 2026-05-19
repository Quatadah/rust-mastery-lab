"use client";

import { useState } from "react";
import { CodeEditor } from "./code-editor";
import { CompilerOutput } from "./compiler-output";
import { HintPanel } from "./hint-panel";
import { Button } from "@/components/ui/button";
import { runExerciseCode, explainCompilerOutput, getNextHint } from "@/lib/actions/lab";
import type { RunResult } from "@/types/code-runner";
import type { CompilerExplanation } from "@/types/curriculum";
import { MarkdownContent } from "@/components/markdown-content";
import { DashboardCard } from "@/components/dashboard/dashboard-card";

export function ExerciseRunner({
  exerciseId,
  title,
  instructions,
  starterCode,
  hints,
}: {
  exerciseId: string;
  title: string;
  instructions: string;
  starterCode: string;
  hints: { order: number; text: string }[];
}) {
  const [code, setCode] = useState(starterCode);
  const [result, setResult] = useState<RunResult | null>(null);
  const [hintCount, setHintCount] = useState(0);
  const [explanation, setExplanation] = useState<CompilerExplanation | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleRun() {
    setLoading(true);
    try {
      const r = await runExerciseCode({ exerciseId, code });
      setResult(r);
    } finally {
      setLoading(false);
    }
  }

  async function handleExplain() {
    const err = result?.stderr || "error[E0382]: borrow of moved value";
    const exp = await explainCompilerOutput(err);
    setExplanation(exp);
  }

  async function handleHint() {
    const next = await getNextHint(exerciseId, hintCount);
    if (next) setHintCount((c) => c + 1);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <DashboardCard title={title}>
          <MarkdownContent content={instructions} />
        </DashboardCard>
        <HintPanel
          hints={hints}
          visibleCount={hintCount}
          onRequestHint={handleHint}
        />
        <div className="flex flex-wrap gap-2">
          <Button onClick={handleRun} disabled={loading}>
            {loading ? "Running…" : "Run tests"}
          </Button>
          <Button variant="outline" onClick={handleExplain}>
            Explain compiler error
          </Button>
        </div>
        {explanation && (
          <div className="rounded-md border border-primary/30 bg-primary/5 p-3 text-sm">
            <p className="font-mono text-primary">{explanation.errorCode}</p>
            <p className="mt-2">{explanation.meaning}</p>
            <p className="mt-2 text-muted-foreground">
              Idiomatic fix: {explanation.idiomaticFix}
            </p>
          </div>
        )}
      </div>
      <div className="flex min-h-[480px] flex-col gap-2">
        <div className="min-h-[360px] flex-1 overflow-hidden rounded-md border border-border">
          <CodeEditor value={code} onChange={setCode} />
        </div>
        <CompilerOutput
          stdout={result?.stdout}
          stderr={result?.stderr}
          success={result?.success}
        />
        {result?.tests && (
          <ul className="text-xs text-muted-foreground">
            {result.tests.map((t) => (
              <li key={t.name} className={t.passed ? "text-green-500" : "text-red-500"}>
                {t.passed ? "✓" : "✗"} {t.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
