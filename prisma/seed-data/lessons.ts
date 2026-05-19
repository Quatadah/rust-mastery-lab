import { LEVELS } from "./levels";

const LESSON_TEMPLATES: Record<number, { titles: string[]; contents: string[] }> = {
  0: {
    titles: ["Rust in Your Stack", "Toolchain Setup", "Cargo Workflow"],
    contents: [
      `## Why Rust for a full-stack developer

Rust excels where TypeScript hits limits: predictable latency, memory safety without GC pauses, and fearless concurrency.

**TypeScript analogy:** Think of Rust's compiler as TypeScript's type checker turned up to eleven — it rejects entire classes of runtime bugs before deploy.

### When to choose Rust
- CLI tools and devops binaries
- High-throughput APIs and workers
- Systems adjacent to PostgreSQL (sqlx)
- WASM hot paths in the browser

### When to keep TypeScript
- Rapid UI iteration
- Ecosystem-specific npm packages
- Teams without Rust capacity yet`,
      `## Installing rustup and first project

\`\`\`bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup default stable
cargo new hello-cargo --bin
cd hello-cargo && cargo run
\`\`\`

**Unlike npm:** \`cargo\` manages toolchains, dependencies, builds, tests, and docs in one tool.

### Essential commands
| Command | Purpose |
|---------|---------|
| \`cargo check\` | Fast type-check without binary |
| \`cargo run\` | Build and run |
| \`cargo test\` | Run tests |
| \`cargo fmt\` | Format (like Prettier) |
| \`cargo clippy\` | Lint (like ESLint) |`,
      `## Project structure and Cargo.toml

\`\`\`toml
[package]
name = "hello-cargo"
version = "0.1.0"
edition = "2024"

[dependencies]
serde = { version = "1", features = ["derive"] }
\`\`\`

**Crates** are packages. Your binary or library lives in \`src/main.rs\` or \`src/lib.rs\`.

Modules (\`mod\`) organize code within a crate — similar to folders + \`export\` in TS, but enforced by the compiler.`,
    ],
  },
  2: {
    titles: ["Move Semantics", "Borrowing Rules", "Slices and Strings"],
    contents: [
      `## Move semantics

In TypeScript, objects are always references. In Rust, assignment **moves** ownership for non-Copy types.

\`\`\`rust
let v = vec![1, 2, 3];
let w = v; // v is no longer valid
// println!("{:?}", v); // E0382
\`\`\`

**Mental model:** Think of move as transferring a unique handle, not copying a pointer.`,
      `## Borrowing

\`\`\`rust
fn len(s: &String) -> usize { s.len() }
let name = String::from("api");
let n = len(&name);
println!("{}", name); // still valid
\`\`\`

Rules:
1. Many immutable borrows OR one mutable borrow
2. Borrows must not outlive the owner`,
      `## &str vs String

| Type | Owns data? | Use when |
|------|------------|----------|
| \`String\` | Yes | Building/growing text |
| \`&str\` | No | Function args, literals |

Like \`string\` vs a read-only view in TS — but enforced at compile time.`,
    ],
  },
};

function defaultLessons(levelNum: number, levelTitle: string) {
  const base = [
    {
      title: `${levelTitle}: Core Concepts`,
      content: `## Level ${levelNum} — Core concepts

Build on your full-stack experience. This lesson connects Rust ideas to patterns you know from TypeScript and Node.

### Learning goals
- Understand the mental model shift
- Read official docs with context
- Complete exercises in the Code Lab

### Next steps
Open the exercises for this level and fix compiler errors deliberately — each error teaches ownership or types.`,
    },
    {
      title: `${levelTitle}: Hands-on Patterns`,
      content: `## Practical patterns

\`\`\`rust
// Idiomatic Rust favors explicit types and error handling
fn process(input: &str) -> Result<String, String> {
    if input.is_empty() {
        return Err("empty input".into());
    }
    Ok(input.to_uppercase())
}
\`\`\`

Compare to TypeScript:
\`\`\`typescript
function process(input: string): string {
  if (!input) throw new Error("empty input");
  return input.toUpperCase();
}
\`\`\`

Rust forces you to decide: panic, Result, or Option at the boundary.`,
    },
    {
      title: `${levelTitle}: Checkpoint Prep`,
      content: `## Prepare for the checkpoint

Review weak concepts in your dashboard. Complete the level project milestones before marking the checkpoint done.

### Reflection
1. What surprised you vs TypeScript?
2. Which compiler errors appeared most?
3. What would you build first in Rust at work?`,
    },
  ];
  return base;
}

export function buildLessons() {
  const lessons: {
    levelSlug: string;
    slug: string;
    title: string;
    content: string;
    order: number;
    officialLinks: { title: string; url: string }[];
    estimatedMinutes: number;
  }[] = [];

  for (const level of LEVELS) {
    const custom = LESSON_TEMPLATES[level.number];
    const items = custom
      ? custom.titles.map((title, i) => ({
          title,
          content: custom.contents[i] ?? custom.contents[0],
        }))
      : defaultLessons(level.number, level.title);

    items.forEach((item, order) => {
      lessons.push({
        levelSlug: level.slug,
        slug: `${level.slug}-lesson-${order + 1}`,
        title: item.title,
        content: item.content,
        order,
        officialLinks: [...level.officialLinks],
        estimatedMinutes: 20 + (order === 0 ? 10 : 0),
      });
    });
  }

  return lessons;
}
