import { prisma } from "@/lib/prisma";
import type { SkillRadarData } from "@/types/progress";

const DIMENSION_TAGS: Record<string, string[]> = {
  Ownership: ["ownership", "borrowing", "move-semantics", "lifetimes"],
  Types: ["result-option", "structs", "enums", "pattern-matching"],
  Traits: ["traits", "generics", "from-tryfrom"],
  Async: ["async-tokio", "futures", "channels"],
  Errors: ["result-option", "thiserror", "errors"],
  Tooling: ["cargo", "testing", "modules", "workspaces"],
};

export async function getSkillRadarData(userId: string): Promise<SkillRadarData[]> {
  const items = await prisma.reviewItem.findMany({
    where: { userId },
    include: { concept: true },
  });

  return Object.entries(DIMENSION_TAGS).map(([dimension, tags]) => {
    const matching = items.filter((item) =>
      item.concept.tags.some((t) => tags.includes(t))
    );
    const score =
      matching.length > 0
        ? Math.round(
            matching.reduce((s, i) => s + i.masteryScore, 0) / matching.length
          )
        : 0;
    return { dimension, score, fullMark: 100 };
  });
}
