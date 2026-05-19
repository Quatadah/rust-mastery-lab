"use client";

import { toggleProjectMilestone } from "@/lib/actions/progress";
export function ProjectMilestoneList({
  milestones,
  completedIds,
}: {
  milestones: { id: string; title: string; description: string }[];
  completedIds: string[];
}) {
  return (
    <ul className="space-y-3">
      {milestones.map((m) => {
        const done = completedIds.includes(m.id);
        return (
          <li
            key={m.id}
            className="flex items-start gap-3 rounded-md border border-border p-3"
          >
            <input
              type="checkbox"
              checked={done}
              onChange={(e) =>
                toggleProjectMilestone(m.id, e.target.checked)
              }
              className="mt-1"
            />
            <div>
              <p className="font-medium">{m.title}</p>
              <p className="text-sm text-muted-foreground">{m.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
