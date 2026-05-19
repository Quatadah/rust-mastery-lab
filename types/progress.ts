export type SkillDimension =
  | "ownership"
  | "types"
  | "traits"
  | "async"
  | "errors"
  | "tooling"
  | "concurrency"
  | "unsafe";

export interface SkillRadarData {
  dimension: string;
  score: number;
  fullMark: number;
}

export interface DashboardStats {
  currentLevel: number;
  currentLevelTitle: string;
  currentLessonTitle: string | null;
  currentProjectTitle: string | null;
  progressPercent: number;
  streak: number;
  totalMinutes: number;
  completedChallenges: number;
  weakConcepts: { slug: string; title: string; score: number }[];
  recommendedExercise: { slug: string; title: string } | null;
}
