"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { ConceptBadge } from "./concept-badge";

export function ConceptsSearch({
  concepts,
}: {
  concepts: { slug: string; title: string; tags: string[] }[];
}) {
  const [q, setQ] = useState("");
  const filtered = concepts.filter(
    (c) =>
      c.title.toLowerCase().includes(q.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <>
      <Input
        placeholder="Search concepts…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="max-w-md"
      />
      <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <li key={c.slug}>
            <Link href={`/concepts/${c.slug}`}>
              <ConceptBadge title={c.title} />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
