import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export function CompilerOutput({
  stdout,
  stderr,
  success,
}: {
  stdout?: string;
  stderr?: string;
  success?: boolean;
}) {
  const text = stderr || stdout || "Run your code to see output.";
  return (
    <ScrollArea className="h-40 rounded-md border border-border bg-zinc-950 p-3 font-mono text-xs">
      <pre
        className={cn(
          success === true && "text-green-400",
          success === false && "text-red-400",
          success === undefined && "text-muted-foreground"
        )}
      >
        {text}
      </pre>
    </ScrollArea>
  );
}
