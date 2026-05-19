export type MissionTask = {
  type: string;
  title: string;
  description: string;
  targetSlug?: string;
};

export function missionTaskHref(task: MissionTask): string | null {
  if (!task.targetSlug) return null;

  switch (task.type) {
    case "READING":
      return `/lesson/${task.targetSlug}`;
    case "CODING":
    case "DEBUGGING":
      return `/lab/${task.targetSlug}`;
    case "QUIZ":
      return task.targetSlug.startsWith("level-")
        ? `/level/${task.targetSlug}`
        : `/roadmap`;
    case "PROJECT":
      return `/projects/${task.targetSlug}`;
    case "REFLECTION":
      return null;
    default:
      return null;
  }
}
