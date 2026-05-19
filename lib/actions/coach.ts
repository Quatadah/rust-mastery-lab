"use server";

import { z } from "zod";
import { explainPastedError } from "@/lib/compiler-coach/explain";

const schema = z.object({ error: z.string().min(10) });

export async function explainPastedErrorAction(input: z.infer<typeof schema>) {
  const { error } = schema.parse(input);
  return explainPastedError(error);
}
