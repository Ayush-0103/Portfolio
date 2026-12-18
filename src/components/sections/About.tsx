import { FadeIn } from "@/components/motion/FadeIn";

const highlights = [
  { label: "CGPA", value: "9.83 / 10" },
  { label: "Graduation", value: "2028" },
  { label: "Education", value: "SRM IST" },
  { label: "Current Role", value: "AI Engineer Intern" },
  { label: "Primary Focus", value: "Backend & AI Engineering" },
];

export function About() {
  return (
    <section id="about" className="relative">
      <div className="section-container border-t border-border">
        <FadeIn>
          <p className="section-eyebrow">
            <span className="text-border">01</span> / About
          </p>
          <h2 className="section-title">A little about me.</h2>
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <FadeIn delay={0.1} className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              I&apos;m Ayush Saxena, a Computer Science undergraduate at SRM Institute of
              Science and Technology.
            </p>
            <p>
              I enjoy building software that solves practical problems, with a particular
              interest in backend engineering, API architecture, database systems and
              AI-powered applications.
            </p>
            <p>
              My experience includes developing REST APIs, designing relational database
              schemas, automating business workflows and experimenting with multi-agent AI
              systems.
            </p>
            <p>
              I focus on understanding how systems work internally, writing maintainable
              code and building reliable applications.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="card-surface divide-y divide-border">
              {highlights.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-4 px-6 py-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="text-right text-sm font-medium text-foreground">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
