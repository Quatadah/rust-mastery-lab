import { LessonProse } from "@/components/lesson/lesson-prose";

/** @deprecated Use LessonProse directly. Kept for concept/project pages. */
export function MarkdownContent({
  content,
  variant = "compact",
}: {
  content: string;
  variant?: "lesson" | "compact";
}) {
  return <LessonProse content={content} variant={variant} />;
}
