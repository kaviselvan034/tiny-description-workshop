import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { modules } from "../components/modules";

export const Route = createFileRoute("/m/$module")({
  loader: ({ params }) => {
    const mod = modules.find((m) => m.slug === params.module);
    if (!mod) throw notFound();
    return { slug: mod.slug, title: mod.title, description: mod.description };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — LexForge` },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: `${loaderData.title} — LexForge` },
          { property: "og:description", content: loaderData.description },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Module not found — LexForge" }, { name: "robots", content: "noindex" }],
  }),
  component: ModulePage,
  notFoundComponent: () => (
    <div>
      <h1 className="font-display text-2xl font-semibold">Module not found</h1>
      <Link to="/" className="mt-4 inline-block text-accent">Back to overview</Link>
    </div>
  ),
  errorComponent: () => <p>Something went wrong loading this module.</p>,
});

function ModulePage() {
  const data = Route.useLoaderData();
  const Icon = modules.find((m) => m.slug === data.slug)?.icon;
  return (
    <div>
      <div className="flex items-center gap-3">
        {Icon && <Icon className="size-6 text-accent" />}
        <h1 className="font-display text-3xl font-bold">{data.title}</h1>
      </div>
      <p className="mt-3 max-w-2xl text-muted-foreground">{data.description}</p>
      <div className="mt-8 rounded-xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
        This section is coming soon.
      </div>
    </div>
  );
}
