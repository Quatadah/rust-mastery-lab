import {
  LayoutDashboard,
  Map,
  FlaskConical,
  FolderKanban,
  Bug,
  BookOpen,
  BarChart3,
  RotateCcw,
  Target,
} from "lucide-react";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/roadmap", label: "Roadmap", icon: Map },
  { href: "/mission", label: "Daily Mission", icon: Target },
  { href: "/lab/fix-moved-value", label: "Code Lab", icon: FlaskConical },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/compiler-coach", label: "Compiler Coach", icon: Bug },
  { href: "/concepts", label: "Concepts", icon: BookOpen },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/review", label: "Review", icon: RotateCcw },
] as const;
