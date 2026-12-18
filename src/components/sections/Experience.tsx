import { Briefcase } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";

const experienceData = [
  {
    role: "AI Engineer Intern",
    company: "Idealabs",
    period: "December 2026 – Present",
    current: true,
    points: [
      "Own the AI model selection workstream within a four-member team developing an assignment evaluation platform.",
      "Compared large language models against platform requirements and recommended a model for the pilot.",
      "Designing the next-stage validation process using 150–200 real assignments, comparing model scores against human grading.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "eClerx Services Ltd.",
    period: "May 2025 – June 2025",
    current: false,
    points: [
      "Automated recurring manual business processes using Python pipelines to extract, clean and consolidate operational data.",
      "Built a monitoring dashboard on a live API to validate operational data and flag errors and discrepancies in real time.",
      "Documented technical workflows and communicated progress and findings to managers.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative">
      <div className="section-container border-t border-border">
        <FadeIn>
          <p className="section-eyebrow">
            <span className="text-border">03</span> / Experience
          </p>
          <h2 className="section-title">Professional Experience</h2>
        </FadeIn>

        <div className="mx-auto max-w-3xl">
          {experienceData.map((item, index) => (
            <FadeIn key={item.company} delay={index * 0.1}>
              <div className="relative flex gap-6">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border",
                      item.current
                        ? "border-primary/50 bg-primary/10 text-primary"
                        : "border-border bg-card text-muted-foreground"
                    )}
                  >
                    <Briefcase size={20} />
                  </div>
                  {index < experienceData.length - 1 && (
                    <div className="w-px flex-1 bg-border" />
                  )}
                </div>

                <div className="flex-1 pb-12">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-semibold text-foreground">{item.role}</h3>
                    {item.current && (
                      <span className="rounded-full bg-primary/10 px-3 py-0.5 font-mono text-[11px] uppercase tracking-wide text-primary">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mb-1 text-sm font-medium text-primary">{item.company}</p>
                  <p className="mb-4 font-mono text-xs text-muted-foreground">{item.period}</p>
                  <ul className="space-y-2.5">
                    {item.points.map((point, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
