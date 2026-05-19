import { z } from "zod";

export const officialLinkSchema = z.object({
  title: z.string(),
  url: z.string().url(),
});

export const hintSchema = z.object({
  order: z.number(),
  text: z.string(),
});

export const testCaseSchema = z.object({
  name: z.string(),
  expectedStdout: z.string().optional(),
  mustContain: z.array(z.string()).optional(),
});

export const missionTaskSchema = z.object({
  type: z.enum([
    "READING",
    "CODING",
    "DEBUGGING",
    "QUIZ",
    "PROJECT",
    "REFLECTION",
  ]),
  title: z.string(),
  description: z.string(),
  targetSlug: z.string().optional(),
});

export const compilerExplanationSchema = z.object({
  errorCode: z.string(),
  concept: z.string(),
  meaning: z.string(),
  commonCause: z.string(),
  minimalFix: z.string(),
  idiomaticFix: z.string(),
  relatedLesson: z.string(),
  practiceSlugs: z.array(z.string()),
});

export type OfficialLink = z.infer<typeof officialLinkSchema>;
export type Hint = z.infer<typeof hintSchema>;
export type TestCase = z.infer<typeof testCaseSchema>;
export type MissionTask = z.infer<typeof missionTaskSchema>;
export type CompilerExplanation = z.infer<typeof compilerExplanationSchema>;
