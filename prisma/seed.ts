import "dotenv/config";
import { prisma } from "../lib/prisma";
import { LEVELS } from "./seed-data/levels";
import { buildLessons } from "./seed-data/lessons";
import { buildConcepts } from "./seed-data/concepts";
import { buildExercises } from "./seed-data/exercises";
import { buildQuizzes } from "./seed-data/quizzes";
import { PROJECTS, projectFileStructure } from "./seed-data/projects";
import { COMPILER_ERRORS } from "./seed-data/compiler-errors";
import { buildDailyMissions } from "./seed-data/daily-missions";

async function main() {
  console.log("Seeding Rust Mastery Lab...");

  await prisma.activityLog.deleteMany();
  await prisma.userLessonCompletion.deleteMany();
  await prisma.exerciseAttempt.deleteMany();
  await prisma.quizAttempt.deleteMany();
  await prisma.userProjectProgress.deleteMany();
  await prisma.userDailyMission.deleteMany();
  await prisma.reviewItem.deleteMany();
  await prisma.userLevelStatus.deleteMany();
  await prisma.userProgress.deleteMany();
  await prisma.exerciseConcept.deleteMany();
  await prisma.conceptOnLesson.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.quizQuestion.deleteMany();
  await prisma.projectMilestone.deleteMany();
  await prisma.project.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.level.deleteMany();
  await prisma.concept.deleteMany();
  await prisma.compilerErrorExample.deleteMany();
  await prisma.dailyMission.deleteMany();
  await prisma.user.deleteMany();

  const levelRecords = await Promise.all(
    LEVELS.map((l) =>
      prisma.level.create({
        data: {
          number: l.number,
          slug: l.slug,
          title: l.title,
          summary: l.summary,
          estimatedHours: l.estimatedHours,
          topics: l.topics,
          officialLinks: l.officialLinks,
          checkpointText: l.checkpointText,
          order: l.number,
        },
      })
    )
  );
  const levelBySlug = Object.fromEntries(levelRecords.map((l) => [l.slug, l]));

  const conceptRecords = await Promise.all(
    buildConcepts().map((c) =>
      prisma.concept.create({
        data: {
          slug: c.slug,
          title: c.title,
          explanation: c.explanation,
          tsAnalogy: c.tsAnalogy,
          rustExample: c.rustExample,
          commonErrors: c.commonErrors,
          antiPatterns: c.antiPatterns,
          officialLinks: c.officialLinks,
          relatedLevelIds: c.relatedLevelIds,
          tags: c.tags,
        },
      })
    )
  );
  const conceptBySlug = Object.fromEntries(conceptRecords.map((c) => [c.slug, c]));

  for (const lesson of buildLessons()) {
    const level = levelBySlug[lesson.levelSlug];
    const created = await prisma.lesson.create({
      data: {
        levelId: level.id,
        slug: lesson.slug,
        title: lesson.title,
        content: lesson.content,
        order: lesson.order,
        officialLinks: lesson.officialLinks,
        estimatedMinutes: lesson.estimatedMinutes,
      },
    });
    const concept = conceptBySlug["ownership"] ?? conceptRecords[0];
    if (concept) {
      await prisma.conceptOnLesson.create({
        data: { lessonId: created.id, conceptId: concept.id },
      });
    }
  }

  for (const ex of buildExercises()) {
    const level = levelBySlug[ex.levelSlug];
    const created = await prisma.exercise.create({
      data: {
        levelId: level.id,
        slug: ex.slug,
        title: ex.title,
        type: ex.type,
        instructions: ex.instructions,
        starterCode: ex.starterCode,
        solutionCode: ex.solutionCode,
        hints: ex.hints,
        testCases: ex.testCases,
        explanation: ex.explanation,
        order: ex.order,
      },
    });
    for (const slug of ex.conceptSlugs) {
      const c = conceptBySlug[slug] ?? conceptRecords.find((x) => x.slug.includes(slug.split("-")[0]));
      if (c) {
        await prisma.exerciseConcept.create({
          data: { exerciseId: created.id, conceptId: c.id },
        });
      }
    }
  }

  for (const q of buildQuizzes()) {
    const level = levelBySlug[q.levelSlug];
    await prisma.quizQuestion.create({
      data: {
        levelId: level.id,
        slug: q.slug,
        type: q.type,
        question: q.question,
        options: q.options ?? undefined,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        order: q.order,
      },
    });
  }

  for (const p of PROJECTS) {
    const level = p.levelSlug ? levelBySlug[p.levelSlug] : null;
    const project = await prisma.project.create({
      data: {
        levelId: level?.id,
        slug: p.slug,
        title: p.title,
        overview: p.overview,
        goals: p.goals,
        fileStructure: projectFileStructure(p.slug),
        tasks: p.milestones.map((m, i) => ({ order: i, title: m })),
        testsToPass: ["cargo test", "cargo clippy -- -D warnings"],
        hints: [{ text: "Start with domain types before IO." }],
        extensions: ["Add OpenAPI docs", "Add metrics"],
        isCapstone: p.isCapstone,
        order: PROJECTS.indexOf(p),
      },
    });
    for (let i = 0; i < p.milestones.length; i++) {
      await prisma.projectMilestone.create({
        data: {
          projectId: project.id,
          title: p.milestones[i],
          description: `Complete: ${p.milestones[i]}`,
          order: i,
        },
      });
    }
  }

  for (const err of COMPILER_ERRORS) {
    await prisma.compilerErrorExample.create({ data: err });
  }

  for (const m of buildDailyMissions()) {
    await prisma.dailyMission.create({
      data: {
        dayNumber: m.dayNumber,
        title: m.title,
        description: m.description,
        tasks: m.tasks,
      },
    });
  }

  console.log("Seed complete (curriculum only — no demo users).");
  console.log(`  Levels: ${levelRecords.length}`);
  console.log(`  Concepts: ${conceptRecords.length}`);
  console.log(`  Lessons: ${await prisma.lesson.count()}`);
  console.log(`  Exercises: ${await prisma.exercise.count()}`);
  console.log(`  Quizzes: ${await prisma.quizQuestion.count()}`);
  console.log(`  Projects: ${await prisma.project.count()}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
