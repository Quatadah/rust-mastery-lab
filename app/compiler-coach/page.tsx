import { prisma } from "@/lib/prisma";
import { CoachForm } from "@/components/compiler-coach/coach-form";

export default async function CompilerCoachPage() {
  const examples = await prisma.compilerErrorExample.findMany({
    orderBy: { errorCode: "asc" },
  });

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Compiler Error Coach</h1>
        <p className="text-muted-foreground">
          Paste a rustc error. Get structured explanations mapped to your curriculum.
        </p>
      </div>
      <CoachForm examples={examples} />
    </div>
  );
}
