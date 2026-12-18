import { Bot, GitMerge, Network, ScanSearch, Workflow } from "lucide-react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/FadeIn";

const topics = [
  { label: "Agentic AI and Multi-Agent Systems", icon: Bot },
  { label: "Backend System Design", icon: Workflow },
  { label: "Distributed Systems", icon: Network },
  { label: "LLM Evaluation", icon: ScanSearch },
  { label: "Scalable API Architecture", icon: GitMerge },
];

export function CurrentlyExploring() {
  return (
    <section id="currently-exploring" className="relative">
      <div className="section-container border-t border-border">
        <FadeIn>
          <p className="section-eyebrow">
            <span className="text-border">08</span> / Currently Exploring
          </p>
          <h2 className="section-title">Currently Exploring</h2>
        </FadeIn>

        <StaggerGroup className="flex flex-wrap gap-4">
          {topics.map((topic) => (
            <StaggerItem key={topic.label}>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-3.5 transition-colors duration-200 hover:border-primary/40">
                <topic.icon size={18} className="shrink-0 text-primary" />
                <span className="text-sm font-medium text-foreground">{topic.label}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
