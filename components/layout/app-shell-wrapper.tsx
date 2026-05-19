import { getCurrentUserOptional } from "@/lib/auth/get-current-user";
import { AppShell } from "./app-shell";

export async function AppShellWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUserOptional();

  if (!user) {
    return <>{children}</>;
  }

  return (
      <AppShell
        streak={user.streak}
        levelLabel={`Level ${user.currentLevelNum}`}
        userName={user.name}
      >
      {children}
    </AppShell>
  );
}
