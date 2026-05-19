import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { MarkdownContent } from "@/components/markdown-content";
import { ResourceLinkCard } from "@/components/concepts/resource-link-card";

export default async function ConceptDetailPage({
  params,
}: {
  params: Promise<{ conceptId: string }>;
}) {
  const { conceptId } = await params;
  const concept = await prisma.concept.findUnique({ where: { slug: conceptId } });
  if (!concept) notFound();

  const errors = concept.commonErrors as string[];
  const anti = concept.antiPatterns as string[];
  const links = concept.officialLinks as { title: string; url: string }[];

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="text-2xl font-bold">{concept.title}</h1>
        <div className="mt-2 flex flex-wrap gap-1">
          {concept.tags.map((t) => (
            <span key={t} className="text-xs text-muted-foreground">
              #{t}
            </span>
          ))}
        </div>
      </header>

      <section>
        <h2 className="mb-2 font-semibold">Explanation</h2>
        <MarkdownContent content={concept.explanation} variant="lesson" />
      </section>

      <section className="rounded-lg border border-border bg-card/50 p-4">
        <h2 className="mb-2 font-semibold text-primary">TypeScript analogy</h2>
        <MarkdownContent content={concept.tsAnalogy} variant="lesson" />
      </section>

      <section>
        <h2 className="mb-2 font-semibold">Rust example</h2>
        <pre className="overflow-x-auto rounded-md border border-border bg-zinc-950 p-4 font-mono text-sm">
          {concept.rustExample}
        </pre>
      </section>

      {errors.length > 0 && (
        <section>
          <h2 className="mb-2 font-semibold">Common compiler errors</h2>
          <ul className="list-inside list-disc text-sm">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <Link href="/compiler-coach" className="mt-2 inline-block text-sm text-primary">
            Open Compiler Coach →
          </Link>
        </section>
      )}

      <section>
        <h2 className="mb-2 font-semibold">Anti-patterns</h2>
        <ul className="list-inside list-disc text-sm text-muted-foreground">
          {anti.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 font-semibold">Official docs</h2>
        <div className="grid gap-2">
          {links.map((l) => (
            <ResourceLinkCard key={l.url} title={l.title} url={l.url} />
          ))}
        </div>
      </section>
    </article>
  );
}
