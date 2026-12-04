import { FilePlus, Library, Globe, Bot, Grid3x3, Network, GitCompareArrows, History, type LucideIcon } from "lucide-react";

export type Module = { slug: string; title: string; description: string; icon: LucideIcon };

export const modules: Module[] = [
  { slug: "analysis", title: "New Regulatory Analysis", description: "Describe a product or operation and the jurisdictions it touches to start an analysis.", icon: FilePlus },
  { slug: "corpus", title: "Legal Corpus", description: "Upload and organise the statutes, regulations and guidance your analyses draw on.", icon: Library },
  { slug: "jurisdictions", title: "Jurisdiction Explorer", description: "Browse jurisdictions and the regulatory regimes that apply in each.", icon: Globe },
  { slug: "agents", title: "Multi-Agent Workspace", description: "Watch specialist agents research, compare and verify obligations side by side.", icon: Bot },
  { slug: "conflicts", title: "Conflict Matrix", description: "See where obligations in different jurisdictions contradict or overlap.", icon: Grid3x3 },
  { slug: "architecture", title: "Compliance Architecture", description: "Design controls that satisfy every jurisdiction at once.", icon: Network },
  { slug: "amendments", title: "Amendment Simulator", description: "Test how a proposed law change would ripple through your compliance posture.", icon: GitCompareArrows },
  { slug: "history", title: "Analysis History", description: "Revisit past analyses, their findings and review status.", icon: History },
];
