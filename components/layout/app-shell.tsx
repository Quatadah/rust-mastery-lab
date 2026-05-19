"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "./nav-items";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { SignOutButton } from "@/components/auth/sign-out-button";

export function AppShell({
  children,
  streak,
  levelLabel,
  userName,
}: {
  children: React.ReactNode;
  streak?: number;
  levelLabel?: string;
  userName?: string;
}) {
  const pathname = usePathname();
  const isBarePage =
    pathname === "/" || pathname === "/login" || pathname === "/register";

  if (isBarePage) return <>{children}</>;

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-56 shrink-0 border-r border-border bg-sidebar md:flex md:flex-col">
        <div className="border-b border-border p-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-lg font-semibold tracking-tight">
              Rust <span className="text-primary">Mastery</span> Lab
            </span>
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">
            Zero to production Rust
          </p>
        </div>
        <nav className="flex-1 space-y-0.5 p-2">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-sidebar-accent text-primary"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-border px-4 md:px-6">
          <div className="flex items-center gap-2 md:hidden">
            <Link href="/dashboard" className="font-semibold">
              Rust Mastery Lab
            </Link>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {userName && (
              <span className="hidden text-sm text-muted-foreground sm:inline">
                {userName}
              </span>
            )}
            {levelLabel && (
              <Badge variant="outline" className="border-primary/30 text-primary">
                {levelLabel}
              </Badge>
            )}
            {streak !== undefined && streak > 0 && (
              <Badge variant="secondary">{streak} day streak</Badge>
            )}
            <SignOutButton />
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
