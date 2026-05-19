import Link from "next/link";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  const session = await auth();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.62_0.2_35_/_0.12),transparent_50%)]" />
      <div className="relative z-10 max-w-2xl text-center">
        <p className="mb-4 font-mono text-sm text-primary">rust-mastery-lab</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Become dangerous with{" "}
          <span className="text-primary">Rust</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A guided mastery path for experienced full-stack developers. Build CLIs,
          APIs, async services, and PostgreSQL backends — not passive reading.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {session?.user ? (
            <Button asChild size="lg">
              <Link href="/dashboard">Go to dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild size="lg">
                <Link href="/register">Create account</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/login">Sign in</Link>
              </Button>
            </>
          )}
        </div>
        <p className="mt-12 text-xs text-muted-foreground">
          Your progress is saved per account · Levels 0–20 · Mock code runner
        </p>
      </div>
    </section>
  );
}
