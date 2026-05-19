import { ExternalLink } from "lucide-react";

export function ResourceLinkCard({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm transition-colors hover:border-primary/40 hover:bg-accent/50"
    >
      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-primary" />
      {title}
    </a>
  );
}
