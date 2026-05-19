"use server";

import { completeLesson } from "./progress";
import { revalidatePath } from "next/cache";

export async function markLessonComplete(lessonId: string, lessonSlug: string) {
  await completeLesson(lessonId);
  revalidatePath(`/lesson/${lessonSlug}`);
  revalidatePath("/dashboard");
}
