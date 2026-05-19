import { prisma } from "@/lib/prisma";
import type { CompilerExplanation } from "@/types/curriculum";

export async function explainPastedError(
  rawError: string
): Promise<CompilerExplanation> {
  const codeMatch = rawError.match(/E\d{4}/);
  const errorCode = codeMatch?.[0];

  if (errorCode) {
    const example = await prisma.compilerErrorExample.findFirst({
      where: { errorCode },
    });
    if (example) {
      return {
        errorCode: example.errorCode,
        concept: example.concept,
        meaning: example.meaning,
        commonCause: example.commonCause,
        minimalFix: example.minimalFix,
        idiomaticFix: example.idiomaticFix,
        relatedLesson: example.relatedLesson,
        practiceSlugs: example.practiceSlugs as string[],
      };
    }
  }

  return {
    errorCode: errorCode ?? "UNKNOWN",
    concept: "General compiler error",
    meaning: "Rust rejected the program before it could run.",
    commonCause: rawError.split("\n")[0] ?? "Unknown",
    minimalFix: "Read the first error in the output — later errors are often cascading.",
    idiomaticFix: "Fix ownership and types at the source location the compiler points to.",
    relatedLesson: "The Rust Book — Error Index",
    practiceSlugs: ["fix-moved-value"],
  };
}
