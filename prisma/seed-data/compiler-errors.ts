export const COMPILER_ERRORS = [
  {
    slug: "e0382-moved-value",
    errorCode: "E0382",
    rawError: `error[E0382]: borrow of moved value: \`numbers\`
  --> src/main.rs:8:30
   |
 6 |     print_numbers(numbers);
   |                   ------- value moved here
 7 |     println!("Count: {}", numbers.len());
   |                           ^^^^^^^ value borrowed here after move`,
    concept: "ownership / move semantics",
    meaning: "You moved ownership of `numbers`, then tried to use it again.",
    commonCause: "Vec<T> does not implement Copy, so passing it by value transfers ownership.",
    minimalFix: "Clone the Vec before passing: `print_numbers(numbers.clone());`",
    idiomaticFix: "Change the function to borrow `&[i32]` or `&Vec<i32>`.",
    relatedLesson: "Level 2 — Ownership and Borrowing",
    practiceSlugs: ["fix-moved-value", "level-2-ownership-ex-2"],
  },
  {
    slug: "e0502-borrow-conflict",
    errorCode: "E0502",
    rawError: `error[E0502]: cannot borrow \`route\` as mutable because it is also borrowed as immutable`,
    concept: "borrowing rules",
    meaning: "You held an immutable reference while trying to take a mutable reference to the same data.",
    commonCause: "Iterating with &route while calling a method that needs &mut route.",
    minimalFix: "Clone the data you need from the immutable borrow before mutating.",
    idiomaticFix: "Restructure: collect indices first, then mutate; or split borrows with scopes.",
    relatedLesson: "Level 2 — Borrowing Rules",
    practiceSlugs: ["level-2-ownership-ex-3"],
  },
  {
    slug: "e0597-lifetime",
    errorCode: "E0597",
    rawError: `error[E0597]: \`segment\` does not live long enough`,
    concept: "lifetimes",
    meaning: "A reference outlived the data it pointed to.",
    commonCause: "Returning &str to data stored in a local variable.",
    minimalFix: "Return an owned String instead of &str.",
    idiomaticFix: "Add lifetime parameters or restructure to store owned data in the struct.",
    relatedLesson: "Level 8 — Lifetimes Deep Dive",
    practiceSlugs: ["level-8-lifetimes-ex-1"],
  },
  {
    slug: "e0277-trait-bound",
    errorCode: "E0277",
    rawError: `error[E0277]: the trait bound \`RouteError: std::error::Error\` is not satisfied`,
    concept: "traits",
    meaning: "A type was used where a trait implementation was required but missing.",
    commonCause: "Custom error enum without deriving or implementing required traits.",
    minimalFix: "#[derive(Debug)] on the error type for printing only.",
    idiomaticFix: "#[derive(Error, Debug)] with thiserror or manual impl std::error::Error.",
    relatedLesson: "Level 6 — Traits and Generics",
    practiceSlugs: ["level-6-traits-generics-ex-1"],
  },
  {
    slug: "e0308-mismatch",
    errorCode: "E0308",
    rawError: `error[E0308]: mismatched types
  expected enum \`Option<&str>\`
  found type \`&str\``,
    concept: "Option / types",
    meaning: "The expression type did not match the expected type.",
    commonCause: "Forgetting Some() wrapper or confusing &str with Option<&str>.",
    minimalFix: "Wrap in Some(): `Some(value)`",
    idiomaticFix: "Use .into() or change function signature to accept &str if None is impossible.",
    relatedLesson: "Level 3 — Option and Result",
    practiceSlugs: ["level-3-structs-enums-ex-2"],
  },
];
