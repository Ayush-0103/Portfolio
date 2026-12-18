import { Award, Calendar, GraduationCap } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";

const coursework = [
  "Data Structures and Algorithms",
  "Operating Systems",
  "Database Management Systems",
  "Software Engineering",
  "Computer Networks",
];

export function Education() {
  return (
    <section id="education" className="relative">
      <div className="section-container border-t border-border">
        <FadeIn>
          <p className="section-eyebrow">
            <span className="text-border">05</span> / Education
          </p>
          <h2 className="section-title">Education</h2>
        </FadeIn>

        <FadeIn delay={0.1} className="mx-auto max-w-3xl">
          <div className="card-surface flex flex-col gap-6 p-7 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/50 bg-primary/10 text-primary">
              <GraduationCap size={22} />
            </div>

            <div className="flex-1">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-foreground">
                  SRM Institute of Science and Technology
                </h3>
                <span className="rounded-full bg-primary/10 px-3 py-0.5 font-mono text-[11px] uppercase tracking-wide text-primary">
                  Current
                </span>
              </div>
              <p className="mb-4 text-sm font-medium text-primary">
                B.Tech – Computer Science and Engineering
              </p>

              <div className="mb-5 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5">
                  <Calendar size={14} className="text-primary/70" />
                  2024 – 2028
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5">
                  <Award size={14} className="text-primary/70" />
                  CGPA: 9.83 / 10
                </div>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">Achievement:</span> Top
                Achiever — First Year B.Tech CSE (2024–2025).
              </p>

              <div>
                <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span key={course} className="tech-chip">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
