"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { SkillRadarData } from "@/types/progress";

export function SkillRadar({ data }: { data: SkillRadarData[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={data}>
        <PolarGrid stroke="oklch(1 0 0 / 10%)" />
        <PolarAngleAxis dataKey="dimension" tick={{ fill: "oklch(0.65 0 0)", fontSize: 11 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
        <Radar
          name="Mastery"
          dataKey="score"
          stroke="oklch(0.62 0.2 35)"
          fill="oklch(0.62 0.2 35)"
          fillOpacity={0.35}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
