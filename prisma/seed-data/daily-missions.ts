export function buildDailyMissions() {
  const missions: {
    dayNumber: number;
    title: string;
    description: string;
    tasks: {
      type: string;
      title: string;
      description: string;
      targetSlug?: string;
    }[];
  }[] = [];

  const templates = [
    {
      title: "Ownership foundations",
      description:
        "Today you will learn borrowing by fixing 5 compiler errors, refactoring 2 functions to use references, and adding JSON persistence to your CLI notes app.",
      tasks: [
        { type: "READING", title: "Move Semantics", description: "Read the move semantics lesson", targetSlug: "level-2-ownership-lesson-1" },
        { type: "DEBUGGING", title: "Fix E0382", description: "Complete fix-moved-value in Code Lab", targetSlug: "fix-moved-value" },
        { type: "CODING", title: "Borrowing drill", description: "Complete 2 ownership exercises", targetSlug: "level-2-ownership-ex-2" },
        { type: "QUIZ", title: "Ownership quiz", description: "Score 80%+ on level 2 quizzes", targetSlug: "level-2-ownership" },
        { type: "REFLECTION", title: "Journal", description: "Write 3 sentences: when would you clone vs borrow at work?" },
      ],
    },
    {
      title: "Cargo and toolchain",
      description: "Master cargo workflows: check, test, fmt, clippy — treat them like your CI pipeline in TypeScript repos.",
      tasks: [
        { type: "READING", title: "Cargo workflow", description: "Level 0 lessons", targetSlug: "level-0-setup-lesson-2" },
        { type: "PROJECT", title: "Hello Cargo CLI", description: "Milestone 1-2", targetSlug: "hello-cargo-cli" },
        { type: "CODING", title: "Exercise", description: "Complete one level 0 exercise", targetSlug: "level-0-setup-ex-1" },
        { type: "QUIZ", title: "Tooling quiz", description: "Answer 5 quiz questions", targetSlug: "level-0-setup" },
        { type: "REFLECTION", title: "Compare", description: "Map cargo commands to npm scripts you use daily" },
      ],
    },
    {
      title: "Route domain modeling",
      description: "Model Node, Segment, Maneuver, and Route — think DDD entities like your SaaS backend.",
      tasks: [
        { type: "READING", title: "Structs and enums", description: "Level 3 core lesson", targetSlug: "level-3-structs-enums-lesson-1" },
        { type: "PROJECT", title: "Route Planner Core", description: "Define domain types", targetSlug: "route-planner-core" },
        { type: "CODING", title: "Enum exercise", description: "Parse commands into enum variants", targetSlug: "level-3-structs-enums-ex-1" },
        { type: "QUIZ", title: "Option/Result", description: "Quiz batch for level 3", targetSlug: "level-3-structs-enums" },
        { type: "REFLECTION", title: "Invalid states", description: "List 3 invalid states you eliminated with enums" },
      ],
    },
  ];

  for (let day = 1; day <= 30; day++) {
    const t = templates[(day - 1) % templates.length];
    missions.push({
      dayNumber: day,
      title: `Day ${day}: ${t.title}`,
      description: t.description,
      tasks: t.tasks.map((task, i) => ({
        ...task,
        title: `${task.title} (Day ${day})`,
        description: `${task.description} — mission day ${day}, task ${i + 1}.`,
      })),
    });
  }

  return missions;
}
