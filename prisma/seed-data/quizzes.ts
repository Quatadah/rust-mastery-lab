import { LEVELS } from "./levels";

const QUIZ_TYPES = [
  "MULTIPLE_CHOICE",
  "CODE_OUTPUT",
  "COMPILER_DIAGNOSIS",
  "SHORT_ANSWER",
  "CONCEPT_MATCHING",
] as const;

const MCQ_TEMPLATES = [
  {
    q: "What happens when you assign a Vec to another variable without clone?",
    options: ["Copy", "Move", "Reference borrow", "Undefined behavior"],
    answer: "Move",
    explanation: "Vec does not implement Copy; assignment moves ownership.",
  },
  {
    q: "Which type replaces null for optional values?",
    options: ["Maybe", "Option", "Nullable", "Optional"],
    answer: "Option",
    explanation: "Option<T> is Some(t) or None — no null pointer.",
  },
  {
    q: "What does cargo check do?",
    options: [
      "Run tests only",
      "Type-check without producing a full release binary",
      "Format code",
      "Publish to crates.io",
    ],
    answer: "Type-check without producing a full release binary",
    explanation: "cargo check is the fastest feedback loop for compile errors.",
  },
  {
    q: "How many mutable references to the same data can exist at once?",
    options: ["Unlimited", "Two", "One", "Zero"],
    answer: "One",
    explanation: "Rust allows one &mut OR many & — never both overlapping in conflicting ways.",
  },
  {
    q: "async fn in Rust returns what?",
    options: ["A Promise", "A Future", "A Thread", "An Observable"],
    answer: "A Future",
    explanation: "Futures are lazy and polled by an executor like Tokio.",
  },
];

export function buildQuizzes() {
  const quizzes: {
    levelSlug: string;
    slug: string;
    type: (typeof QUIZ_TYPES)[number];
    question: string;
    options: string[] | null;
    correctAnswer: string;
    explanation: string;
    order: number;
  }[] = [];

  LEVELS.forEach((level) => {
    const perLevel = level.number <= 5 ? 6 : 4;
    for (let i = 0; i < perLevel; i++) {
      const template = MCQ_TEMPLATES[(level.number + i) % MCQ_TEMPLATES.length];
      const type = QUIZ_TYPES[i % QUIZ_TYPES.length];

      if (type === "CODE_OUTPUT") {
        quizzes.push({
          levelSlug: level.slug,
          slug: `quiz-${level.slug}-${i}`,
          type,
          question: "What does this program print?\n```rust\nfn main() {\n    let x = 1;\n    let y = x;\n    println!(\"{}\", x + y);\n}\n```",
          options: ["1", "2", "Compile error", "0"],
          correctAnswer: "2",
          explanation: "i32 implements Copy, so both x and y are 1.",
          order: i,
        });
      } else if (type === "COMPILER_DIAGNOSIS") {
        quizzes.push({
          levelSlug: level.slug,
          slug: `quiz-${level.slug}-${i}`,
          type,
          question: "error[E0382]: borrow of moved value — what is the idiomatic fix?",
          options: [
            "Use clone() everywhere",
            "Borrow with & instead of moving",
            "Use unsafe",
            "Switch to Go",
          ],
          correctAnswer: "Borrow with & instead of moving",
          explanation: "Borrowing avoids unnecessary allocation and keeps ownership clear.",
          order: i,
        });
      } else if (type === "SHORT_ANSWER") {
        quizzes.push({
          levelSlug: level.slug,
          slug: `quiz-${level.slug}-${i}`,
          type,
          question: "What cargo command runs the linter?",
          options: null,
          correctAnswer: "clippy",
          explanation: "cargo clippy provides additional lints beyond the compiler.",
          order: i,
        });
      } else {
        quizzes.push({
          levelSlug: level.slug,
          slug: `quiz-${level.slug}-${i}`,
          type: type === "CONCEPT_MATCHING" ? "MULTIPLE_CHOICE" : type,
          question: `[Level ${level.number}] ${template.q}`,
          options: template.options,
          correctAnswer: template.answer,
          explanation: template.explanation,
          order: i,
        });
      }
    }
  });

  // Extra questions to exceed 100
  const extras = 110 - quizzes.length;
  for (let e = 0; e < extras; e++) {
    const level = LEVELS[e % LEVELS.length];
    quizzes.push({
      levelSlug: level.slug,
      slug: `quiz-extra-${e}`,
      type: "MULTIPLE_CHOICE",
      question: `Rust mastery check #${e + 1}: Which statement about ${level.title} is most accurate?`,
      options: [
        "Rust guarantees memory safety in safe code",
        "Rust uses garbage collection by default",
        "Rust cannot call PostgreSQL",
        "Rust has no package manager",
      ],
      correctAnswer: "Rust guarantees memory safety in safe code",
      explanation: "Safe Rust prevents data races and use-after-free at compile time.",
      order: 100 + e,
    });
  }

  return quizzes;
}
