import { Medal, TrendingUp, Trophy } from "lucide-react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/FadeIn";

const achievements = [
  {
    icon: Trophy,
    title: "Top Achiever",
    subtitle: "First Year B.Tech CSE, SRM IST (2024–2025)",
  },
  {
    icon: TrendingUp,
    title: "9.83 / 10 CGPA",
    subtitle: "Cumulative academic performance",
  },
  {
    icon: Medal,
    title: "Razorpay AI Buildathon 2026",
    subtitle: "Built ReconAgent+, an AI exception resolution agent",
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative">
      <div className="section-container border-t border-border">
        <FadeIn>
          <p className="section-eyebrow">
            <span className="text-border">07</span> / Achievements
          </p>
          <h2 className="section-title">Achievements</h2>
        </FadeIn>

        <StaggerGroup className="grid gap-6 sm:grid-cols-3">
          {achievements.map((item) => (
            <StaggerItem key={item.title} className="card-surface flex flex-col gap-4 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
                <item.icon size={20} />
              </div>
              <div>
                <h3 className="mb-1 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.subtitle}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
