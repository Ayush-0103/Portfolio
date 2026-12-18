import { Building2, Calendar, CircleCheck, Clock } from "lucide-react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";

interface Certification {
  title: string;
  organization: string;
  date: string;
  status: "Completed" | "In Progress";
}

const certificationsData: Certification[] = [
  {
    title: "Oracle Cloud Infrastructure – Data Science Professional",
    organization: "Oracle",
    date: "December 2025",
    status: "Completed",
  },
  {
    title: "Oracle Cloud Infrastructure – Generative AI Professional",
    organization: "Oracle",
    date: "November 2025",
    status: "Completed",
  },
  {
    title: "Agentic AI",
    organization: "DeepLearning.AI",
    date: "June 2026",
    status: "Completed",
  },
  {
    title: "Evaluation & Customization of LLMs",
    organization: "NVIDIA",
    date: "May 2025",
    status: "Completed",
  },
  {
    title: "Revelstoke Training & Certification Pathway",
    organization: "Guidewire Education",
    date: "Expected",
    status: "In Progress",
  },
];

function CertificationCard({ cert }: { cert: Certification }) {
  const inProgress = cert.status === "In Progress";

  return (
    <StaggerItem className="card-surface p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-primary">
          <Building2 size={18} />
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[11px] uppercase tracking-wide",
            inProgress
              ? "bg-amber-500/10 text-amber-400"
              : "bg-emerald-500/10 text-emerald-400"
          )}
        >
          {inProgress ? <Clock size={11} /> : <CircleCheck size={11} />}
          {cert.status}
        </span>
      </div>

      <h3 className="mb-3 text-base font-semibold leading-snug text-foreground">
        {cert.title}
      </h3>

      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Building2 size={13} className="text-primary/70" />
          {cert.organization}
        </span>
        <span className="flex items-center gap-1.5">
          <Calendar size={13} className="text-primary/70" />
          {cert.date}
        </span>
      </div>
    </StaggerItem>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="relative">
      <div className="section-container border-t border-border">
        <FadeIn>
          <p className="section-eyebrow">
            <span className="text-border">06</span> / Certifications
          </p>
          <h2 className="section-title">Certifications</h2>
        </FadeIn>

        <StaggerGroup className="grid gap-6 sm:grid-cols-2">
          {certificationsData.map((cert) => (
            <CertificationCard key={cert.title} cert={cert} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
