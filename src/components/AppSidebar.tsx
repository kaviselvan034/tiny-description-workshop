import { Link } from "@tanstack/react-router";
import { LayoutGrid, Scale } from "lucide-react";
import { modules } from "./modules";

const linkCls =
  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent/60";
const activeCls = "bg-sidebar-accent text-sidebar-accent-foreground";

export function AppSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-sidebar-border bg-sidebar p-4 md:block">
      <Link to="/" className="mb-6 flex items-center gap-2 px-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-linear-to-br from-primary to-accent text-primary-foreground">
          <Scale className="size-4" />
        </span>
        <span className="font-display text-lg font-semibold">LexForge</span>
      </Link>
      <nav className="space-y-1">
        <Link to="/" className={linkCls} activeProps={{ className: activeCls }} activeOptions={{ exact: true }}>
          <LayoutGrid className="size-4 shrink-0" /> Overview
        </Link>
        {modules.map((m) => (
          <Link key={m.slug} to="/m/$module" params={{ module: m.slug }} className={linkCls} activeProps={{ className: activeCls }}>
            <m.icon className="size-4 shrink-0" /> {m.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
