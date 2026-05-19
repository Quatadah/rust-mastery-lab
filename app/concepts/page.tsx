import { prisma } from "@/lib/prisma";
import { ConceptsSearch } from "@/components/concepts/concepts-search";

export default async function ConceptsPage() {
  const concepts = await prisma.concept.findMany({
    orderBy: { title: "asc" },
    select: { slug: true, title: true, tags: true },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Concept library</h1>
        <p className="text-muted-foreground">
          Searchable Rust concepts with TypeScript analogies and compiler error patterns.
        </p>
      </div>
      <ConceptsSearch concepts={concepts} />
    </div>
  );
}
