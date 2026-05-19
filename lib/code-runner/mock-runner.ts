import type { TestCase } from "@/types/curriculum";
import type { CompilerExplanation } from "@/types/curriculum";
import type { CodeRunner, RunResult } from "@/types/code-runner";

function normalize(code: string): string {
  return code.replace(/\s+/g, " ").trim();
}

export class MockCodeRunner implements CodeRunner {
  async runCode(
    source: string,
    tests: TestCase[],
    solutionCode?: string
  ): Promise<RunResult> {
    const normalized = normalize(source);

    if (source.includes("todo!") || source.includes("unimplemented!")) {
      return {
        success: false,
        compiled: false,
        stdout: "",
        stderr: "error: cannot compile — todo!() or unimplemented!() remains",
        tests: tests.map((t) => ({
          name: t.name,
          passed: false,
          message: "Complete the implementation",
        })),
      };
    }

    const results = tests.map((t) => {
      let passed = true;
      let message: string | undefined;

      if (t.mustContain) {
        for (const fragment of t.mustContain) {
          if (!source.includes(fragment)) {
            passed = false;
            message = `Expected code to contain: ${fragment}`;
            break;
          }
        }
      }

      if (solutionCode && passed) {
        const solNorm = normalize(solutionCode);
        const similarity =
          normalized.length > 0
            ? [...new Set(normalized.split(" "))].filter((w) =>
                solNorm.includes(w)
              ).length / Math.max(normalized.split(" ").length, 1)
            : 0;
        if (similarity < 0.5 && !normalized.includes("&")) {
          passed = false;
          message = "Solution may be incomplete — compare with borrowing patterns";
        }
      }

      return { name: t.name, passed, message };
    });

    const allPassed = results.every((r) => r.passed);

    return {
      success: allPassed,
      compiled: true,
      stdout: allPassed
        ? "    Finished mock run\n     Running tests...\n\ntest result: ok. 1 passed"
        : "",
      stderr: allPassed ? "" : "error: tests failed (mock runner)",
      tests: results,
    };
  }

  async explainError(error: string): Promise<CompilerExplanation> {
    const codeMatch = error.match(/E\d{4}/);
    return {
      errorCode: codeMatch?.[0] ?? "UNKNOWN",
      concept: "See Compiler Error Coach",
      meaning: "The mock runner detected a compile-style issue in your submission.",
      commonCause: error.slice(0, 200),
      minimalFix: "Read the error line number and fix the type or ownership issue.",
      idiomaticFix: "Prefer borrowing and Result over clone and unwrap.",
      relatedLesson: "Level 2 — Ownership",
      practiceSlugs: ["fix-moved-value"],
    };
  }
}
