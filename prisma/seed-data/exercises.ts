import { LEVELS } from "./levels";

const FEATURED_EXERCISE = {
  slug: "fix-moved-value",
  title: "Fix moved value error",
  type: "FIX_COMPILER_ERROR" as const,
  conceptSlugs: ["ownership", "move-semantics", "vec"],
  instructions:
    "This code tries to use a Vec after moving it into a function. Fix it in the most idiomatic way without cloning unless necessary.",
  starterCode: `fn print_numbers(numbers: Vec<i32>) {
    println!("{:?}", numbers);
}

fn main() {
    let numbers = vec![1, 2, 3];
    print_numbers(numbers);
    println!("Count: {}", numbers.len());
}`,
  solutionCode: `fn print_numbers(numbers: &[i32]) {
    println!("{:?}", numbers);
}

fn main() {
    let numbers = vec![1, 2, 3];
    print_numbers(&numbers);
    println!("Count: {}", numbers.len());
}`,
  hints: [
    { order: 1, text: "Vec<T> is moved when passed by value." },
    { order: 2, text: "Can the function accept a slice instead?" },
    { order: 3, text: "Use &[i32] or &Vec<i32> in the parameter." },
  ],
  testCases: [{ name: "compiles", mustContain: ["print_numbers", "&numbers"] }],
  explanation:
    "Passing Vec<T> transfers ownership. Passing &[T] borrows the slice, allowing main to keep using the vector.",
};

const EXERCISE_TYPES = [
  "FIX_COMPILER_ERROR",
  "FILL_BLANK",
  "IMPLEMENT_FUNCTION",
  "REFACTOR_CLONE",
  "WRITE_TESTS",
  "EXPLAIN_OWNERSHIP",
  "TS_TO_RUST",
  "OPTIMIZE_ITERATOR",
] as const;

export function buildExercises() {
  const exercises: {
    levelSlug: string;
    slug: string;
    title: string;
    type: (typeof EXERCISE_TYPES)[number];
    instructions: string;
    starterCode: string;
    solutionCode: string;
    hints: { order: number; text: string }[];
    testCases: { name: string; mustContain?: string[] }[];
    explanation: string;
    order: number;
    conceptSlugs: string[];
  }[] = [];

  exercises.push({
    levelSlug: "level-2-ownership",
    ...FEATURED_EXERCISE,
    order: 0,
  });

  LEVELS.forEach((level) => {
    const count = level.number <= 10 ? 4 : 3;
    for (let i = 0; i < count; i++) {
      const slug = `${level.slug}-ex-${i + 1}`;
      if (slug === "level-2-ownership-ex-1") continue;

      const type = EXERCISE_TYPES[i % EXERCISE_TYPES.length];
      exercises.push({
        levelSlug: level.slug,
        slug,
        title: `${level.title}: Exercise ${i + 1}`,
        type,
        instructions: getInstructions(type, level.title),
        starterCode: getStarter(type, level.number),
        solutionCode: getSolution(type, level.number),
        hints: [
          { order: 1, text: "Read the compiler error carefully." },
          { order: 2, text: "Compare with the TypeScript pattern you know." },
          { order: 3, text: "Prefer borrowing over cloning." },
        ],
        testCases: [{ name: "basic", mustContain: ["fn"] }],
        explanation: `Completed ${type} exercise for ${level.title}.`,
        order: i,
        conceptSlugs: ["ownership", "borrowing"].slice(0, 1 + (i % 2)),
      });
    }
  });

  return exercises;
}

function getInstructions(type: string, title: string): string {
  const map: Record<string, string> = {
    FIX_COMPILER_ERROR: `Fix the compiler error in this ${title} exercise.`,
    FILL_BLANK: "Fill in the blanks to make the code compile and pass tests.",
    IMPLEMENT_FUNCTION: "Implement the missing function body.",
    REFACTOR_CLONE: "Remove unnecessary .clone() calls using references.",
    WRITE_TESTS: "Write unit tests for the given function.",
    EXPLAIN_OWNERSHIP: "Fix the code and add a comment explaining the ownership flow.",
    TS_TO_RUST: "Convert the TypeScript logic comment into idiomatic Rust.",
    OPTIMIZE_ITERATOR: "Replace the for-loop with iterator adapters.",
  };
  return map[type] ?? "Complete the exercise.";
}

function getStarter(type: string, levelNum: number): string {
  if (type === "TS_TO_RUST") {
    return `// TS: const doubled = items.map(x => x * 2);
fn double_all(items: &[i32]) -> Vec<i32> {
    todo!("implement")
}

fn main() {
    let v = vec![1, 2, 3];
    println!("{:?}", double_all(&v));
}`;
  }
  if (levelNum >= 3 && levelNum <= 9) {
    return `// Route domain exercise
#[derive(Debug)]
struct Node { id: String }

fn main() {
    let node = Node { id: "a".into() };
    println!("{:?}", node);
}`;
  }
  return `fn main() {
    // TODO: fix or implement
    let x = 42;
    println!("{}", x);
}`;
}

function getSolution(type: string, _levelNum: number): string {
  if (type === "TS_TO_RUST") {
    return `fn double_all(items: &[i32]) -> Vec<i32> {
    items.iter().map(|x| x * 2).collect()
}

fn main() {
    let v = vec![1, 2, 3];
    println!("{:?}", double_all(&v));
}`;
  }
  return `fn main() {
    let x = 42;
    println!("{}", x);
}`;
}
