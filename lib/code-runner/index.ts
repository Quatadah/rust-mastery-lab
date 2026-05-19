import { MockCodeRunner } from "./mock-runner";
import type { CodeRunner } from "@/types/code-runner";

let runner: CodeRunner | null = null;

export function getCodeRunner(): CodeRunner {
  if (!runner) runner = new MockCodeRunner();
  return runner;
}
