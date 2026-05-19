import type { TestCase } from "./curriculum";
import type { CompilerExplanation } from "./curriculum";

export interface RunResult {
  success: boolean;
  stdout: string;
  stderr: string;
  tests: { name: string; passed: boolean; message?: string }[];
  compiled: boolean;
}

export interface CodeRunner {
  runCode(source: string, tests: TestCase[]): Promise<RunResult>;
  explainError(error: string): Promise<CompilerExplanation>;
}
