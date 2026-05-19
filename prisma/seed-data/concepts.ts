const CORE_CONCEPTS = [
  {
    slug: "ownership",
    title: "Ownership",
    tags: ["memory", "fundamentals"],
    explanation:
      "Every value has exactly one owner. When the owner goes out of scope, the value is dropped. Assignment moves ownership for non-Copy types.",
    tsAnalogy:
      "Unlike JS references, you cannot have two owners of the same Vec. Use borrowing (&T) when you need shared read access without transfer.",
    rustExample: `let s = String::from("api");
let t = s; // move
// println!("{}", s); // error`,
    commonErrors: ["E0382 borrow of moved value"],
    antiPatterns: ["Cloning everything to appease the borrow checker"],
    relatedLevelIds: [2, 3, 7],
  },
  {
    slug: "borrowing",
    title: "Borrowing",
    tags: ["memory", "fundamentals"],
    explanation:
      "References (&T, &mut T) let you use data without taking ownership. The borrow checker enforces aliasing rules at compile time.",
    tsAnalogy:
      "Like passing a read-only or exclusive-write handle — but checked statically, not at runtime.",
    rustExample: `fn read(s: &str) { println!("{}", s); }
let x = String::from("hi");
read(&x);`,
    commonErrors: ["E0502 cannot borrow as mutable"],
    antiPatterns: ["Holding &mut across await points without care"],
    relatedLevelIds: [2, 8],
  },
  {
    slug: "lifetimes",
    title: "Lifetimes",
    tags: ["memory", "advanced"],
    explanation:
      "Lifetime annotations tell the compiler how long references are valid. Most functions use elision rules and need no explicit annotations.",
    tsAnalogy:
      "No direct equivalent — closest is ensuring a callback doesn't capture a reference to freed data, but Rust proves it.",
    rustExample: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}`,
    commonErrors: ["E0597 borrowed value does not live long enough"],
    antiPatterns: ["Adding 'a everywhere instead of returning owned data"],
    relatedLevelIds: [8],
  },
  {
    slug: "traits",
    title: "Traits",
    tags: ["abstraction"],
    explanation:
      "Traits define shared behavior — similar to TypeScript interfaces but can have default implementations and be used for static/dynamic dispatch.",
    tsAnalogy: `interface Repository<T> { find(id: string): Promise<T | null> }`,
    rustExample: `trait Repository {
    fn find(&self, id: &str) -> Option<String>;
}`,
    commonErrors: ["E0277 trait bound not satisfied"],
    antiPatterns: ["dyn Trait everywhere when generics would work"],
    relatedLevelIds: [6],
  },
  {
    slug: "result-option",
    title: "Result and Option",
    tags: ["errors", "types"],
    explanation:
      "Option<T> replaces null; Result<T, E> replaces thrown exceptions for recoverable errors.",
    tsAnalogy: "`T | null` → `Option<T>`. `throw` → `Result` with explicit handling.",
    rustExample: `fn parse_id(s: &str) -> Result<u64, std::num::ParseIntError> {
    s.parse()
}`,
    commonErrors: ["E0308 mismatched types"],
    antiPatterns: ["unwrap() in library code paths"],
    relatedLevelIds: [3, 4, 9],
  },
  {
    slug: "async-tokio",
    title: "Async and Tokio",
    tags: ["async", "concurrency"],
    explanation:
      "async fn returns a Future executed by a runtime (Tokio). .await yields control without blocking OS threads.",
    tsAnalogy:
      "Like Promises + event loop, but Futures are lazy and zero-cost at compile time. No async stack by default in std.",
    rustExample: `#[tokio::main]
async fn main() {
    let body = reqwest::get("https://example.com").await.unwrap().text().await.unwrap();
}`,
    commonErrors: ["future cannot be sent between threads"],
    antiPatterns: ["Blocking std::thread::sleep inside async fn"],
    relatedLevelIds: [12],
  },
  {
    slug: "axum",
    title: "Axum",
    tags: ["web", "backend"],
    explanation:
      "Axum is an ergonomic web framework built on tower/hyper. Handlers are async functions with typed extractors.",
    tsAnalogy: "Express/Fastify routes with middleware, but types flow from extractors to handlers.",
    rustExample: `async fn health() -> &'static str { "ok" }`,
    commonErrors: ["handler trait not satisfied"],
    antiPatterns: ["Clone entire AppState per request unnecessarily"],
    relatedLevelIds: [13],
  },
  {
    slug: "sqlx",
    title: "SQLx",
    tags: ["database", "postgres"],
    explanation:
      "Compile-time checked SQL for PostgreSQL. Similar goals to Prisma but queries are SQL strings verified at build time.",
    tsAnalogy: "Prisma without codegen runtime — SQL is checked when you compile.",
    rustExample: `let row = sqlx::query!("SELECT id FROM nodes WHERE id = $1", id)
    .fetch_one(&pool).await?;`,
    commonErrors: ["pool timed out", "type decode errors"],
    antiPatterns: ["String concatenation for SQL"],
    relatedLevelIds: [14],
  },
  {
    slug: "cargo",
    title: "Cargo",
    tags: ["tooling"],
    explanation: "Rust's package manager and build system — dependencies, workspaces, features, and publishing.",
    tsAnalogy: "npm + webpack + jest + prettier in one toolchain.",
    rustExample: `cargo test --workspace`,
    commonErrors: ["version resolution conflicts"],
    antiPatterns: ["Pinning git deps without lockfile discipline"],
    relatedLevelIds: [0, 5],
  },
  {
    slug: "unsafe-rust",
    title: "Unsafe Rust",
    tags: ["advanced"],
    explanation:
      "unsafe opts out of some checks — you must uphold invariants manually. Prefer safe abstractions wrapping unsafe code.",
    tsAnalogy: "Like FFI or writing raw buffer code in Node — power with responsibility.",
    rustExample: `unsafe fn deref_raw(ptr: *const i32) -> i32 { *ptr }`,
    commonErrors: ["undefined behavior at runtime"],
    antiPatterns: ["unsafe to avoid learning ownership"],
    relatedLevelIds: [19],
  },
];

const EXTRA_SLUGS = [
  "generics", "iterators", "closures", "macros", "wasm", "concurrency", "send-sync",
  "box-rc-arc", "refcell-mutex", "serde", "clap", "testing", "modules", "workspaces",
  "pattern-matching", "structs", "enums", "slices", "strings", "hashmap", "vecdeque",
  "pin-unpin", "futures", "channels", "mutex", "rwlock", "thiserror", "anyhow",
  "display-debug", "from-tryfrom", "partial-eq", "ordering", "iterator-adapters",
  "cow", "pin", "ffi", "raw-pointers", "derive-macros", "proc-macros",
  "dotenvy", "tracing", "tower", "middleware", "extractors", "connection-pools",
  "migrations", "transactions", "property-testing", "criterion", "docker-rust",
  "github-actions-rust", "cross-compilation", "domain-modeling", "ddd-rust",
  "clean-architecture", "smart-pointers", "interior-mutability", "scoped-threads",
  "atomics", "select-macro", "timeout", "cancellation", "json-serde",
  "config-toml", "error-context", "route-domain", "fake-edge", "maneuver",
  "segment", "validation-pipeline", "repository-pattern", "api-design",
  "cli-design", "exit-codes", "wasm-bindgen", "elision", "copy-clone",
  "move-semantics", "stack-heap", "mutability", "control-flow", "match-exhaustive",
];

export function buildConcepts() {
  const concepts = CORE_CONCEPTS.map((c) => ({
    ...c,
    officialLinks: [{ title: "The Rust Book", url: "https://doc.rust-lang.org/book/" }],
    relatedLevelIds: c.relatedLevelIds,
  }));

  EXTRA_SLUGS.forEach((slug, i) => {
    if (concepts.some((c) => c.slug === slug)) return;
    const title = slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    concepts.push({
      slug,
      title,
      tags: ["curriculum"],
      explanation: `${title} is a core Rust topic covered in the Rust Mastery Lab curriculum. Study the related level lessons and complete exercises to build intuition.`,
      tsAnalogy: `Compare ${title} to the closest TypeScript/Node pattern you use in production APIs and CLIs.`,
      rustExample: `// See level exercises for ${slug}`,
      commonErrors: [],
      antiPatterns: ["Skipping exercises and only reading"],
      relatedLevelIds: [Math.min(20, Math.floor(i / 4))],
      officialLinks: [{ title: "Rust Learn", url: "https://www.rust-lang.org/learn/" }],
    });
  });

  return concepts;
}
