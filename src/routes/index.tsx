import { createFileRoute, Link } from "@tanstack/react-router";
import { modules } from "../components/modules";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LexForge — Navigate Legal Complexity" },
      { name: "description", content: "Overview of your regulatory analyses, documents, conflicts and reviews." },
      { property: "og:title", content: "LexForge — Navigate Legal Complexity" },
      { property: "og:description", content: "Overview of your regulatory analyses, documents, conflicts and reviews." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = ["Total analyses", "Legal documents uploaded", "Detected conflicts", "Verified citations", "Pending legal reviews"];

function Index() {
  return (
    <div>
      <p className="text-sm text-accent">Cross-Jurisdictional Regulatory Conflict Resolver</p>
      <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
        Navigate Legal Complexity.
        <br />
        <span className="text-gradient-headline">Engineer Global Compliance.</span>
      </h1>
      <Link to="/m/$module" params={{ module: "analysis" }} className="mt-6 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
        Start an analysis
      </Link>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s} className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs text-muted-foreground">{s}</p>
            <p className="mt-3 font-display text-2xl font-semibold">—</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_2fr]">
        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-semibold">Recent activity</h2>
          <p className="mt-3 text-sm text-muted-foreground">No activity yet. Analyses you run will appear here.</p>
        </section>
        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-semibold">Modules</h2>
          <div className="mt-4 grid gap-1 sm:grid-cols-2">
            {modules.map((m) => (
              <Link key={m.slug} to="/m/$module" params={{ module: m.slug }} className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-muted">
                <m.icon className="size-4 shrink-0 text-accent" /> {m.title}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
