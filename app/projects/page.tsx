import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Project builder</h1>
        <p className="text-muted-foreground">
          Ship real Rust projects from CLI tools to the SaaS capstone.
        </p>
      </div>
      <section className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Link key={p.id} href={`/projects/${p.slug}`}>
            <Card className="h-full transition-colors hover:border-primary/40">
              <CardHeader>
                {p.isCapstone && <Badge className="mb-2 w-fit">Capstone</Badge>}
                <CardTitle>{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-sm text-muted-foreground">
                  {p.overview}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
