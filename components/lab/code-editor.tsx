"use client";

import dynamic from "next/dynamic";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[320px] items-center justify-center rounded-md border border-border bg-zinc-950 text-sm text-muted-foreground">
      Loading editor…
    </div>
  ),
});

export function CodeEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <MonacoEditor
      height="100%"
      language="rust"
      theme="vs-dark"
      value={value}
      onChange={(v) => onChange(v ?? "")}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        fontFamily: "var(--font-geist-mono), monospace",
        scrollBeyondLastLine: false,
        padding: { top: 12 },
      }}
    />
  );
}
