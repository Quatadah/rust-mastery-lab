import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";
import { cn } from "@/lib/utils";
import { Lightbulb } from "lucide-react";

function isTsAnalogyParagraph(children: ReactNode): boolean {
  if (!children) return false;
  const first = Array.isArray(children) ? children[0] : children;
  if (typeof first === "object" && first !== null && "props" in first) {
    const props = (first as { props?: { children?: string } }).props;
    const text =
      typeof props?.children === "string"
        ? props.children
        : String(props?.children ?? "");
    return text.startsWith("TypeScript analogy");
  }
  return false;
}

const lessonComponents: Components = {
  h2: ({ children }) => (
    <h2 className="mt-12 scroll-mt-20 border-b border-border/60 pb-3 text-2xl font-semibold tracking-tight text-foreground first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 text-lg font-semibold tracking-tight text-foreground">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-6 text-base font-semibold text-foreground">
      {children}
    </h4>
  ),
  p: ({ children }) => {
    if (isTsAnalogyParagraph(children)) {
      return (
        <aside className="my-6 flex gap-3 rounded-lg border border-primary/25 bg-primary/5 px-4 py-4">
          <Lightbulb
            className="mt-0.5 h-5 w-5 shrink-0 text-primary"
            aria-hidden
          />
          <div className="text-[0.9375rem] leading-7 text-foreground/90 [&>strong]:font-semibold [&>strong]:text-primary">
            {children}
          </div>
        </aside>
      );
    }
    return (
      <p className="my-4 text-[1.0625rem] leading-[1.75] text-foreground/85">
        {children}
      </p>
    );
  },
  strong: ({ children }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="text-foreground/90 italic">{children}</em>
  ),
  ul: ({ children }) => (
    <ul className="my-5 list-none space-y-2 pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.65em] [&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:rounded-full [&>li]:before:bg-primary/80">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-5 list-decimal space-y-2 pl-6 text-[1.0625rem] leading-[1.75] text-foreground/85 marker:text-primary marker:font-semibold">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-[1.0625rem] leading-[1.75] text-foreground/85">
      {children}
    </li>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-2 border-primary/50 pl-4 text-[1.0625rem] italic leading-relaxed text-muted-foreground">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-10 border-border/80" />,
  code: ({ className, children, ...props }) => {
    const isBlock = className?.includes("language-");
    if (isBlock) {
      return (
        <code className={cn("font-mono text-[0.8125rem]", className)} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="rounded-md border border-border/80 bg-zinc-900/90 px-1.5 py-0.5 font-mono text-[0.875em] text-primary/95"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-xl border border-border bg-zinc-950 p-4 font-mono text-[0.8125rem] leading-relaxed text-zinc-100 shadow-inner">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[280px] border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-border bg-muted/40 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      {children}
    </thead>
  ),
  tbody: ({ children }) => <tbody className="divide-y divide-border/60">{children}</tbody>,
  tr: ({ children }) => <tr className="transition-colors hover:bg-muted/20">{children}</tr>,
  th: ({ children }) => (
    <th className="px-4 py-3 font-semibold text-foreground">{children}</th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 text-foreground/85">{children}</td>
  ),
};

const compactComponents: Components = {
  ...lessonComponents,
  h2: ({ children }) => (
    <h2 className="mt-8 text-xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  ),
  p: ({ children }) => (
    <p className="my-3 text-sm leading-relaxed text-muted-foreground">{children}</p>
  ),
};

export function LessonProse({
  content,
  variant = "lesson",
}: {
  content: string;
  variant?: "lesson" | "compact";
}) {
  return (
    <div
      className={cn(
        "lesson-prose",
        variant === "lesson" && "text-foreground",
        variant === "compact" && "text-sm"
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={variant === "lesson" ? lessonComponents : compactComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
