import { Github } from "lucide-react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/FadeIn";

type VisualVariant = "layers" | "graph" | "tree" | "index";

interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  github: string;
  liveUrl?: string;
  visual: VisualVariant;
}

const projectsData: Project[] = [
  {
    title: "ResumeForge AI",
    category: "Full-Stack Resume Optimisation Platform",
    description:
      "A full-stack platform that helps candidates optimise their resumes against job descriptions using an asynchronous backend and retrieval-augmented AI workflows.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "TypeScript", "Next.js", "LangGraph", "ChromaDB"],
    highlights: [
      "Designed an asynchronous backend with 22 REST API endpoints.",
      "Implemented separate API, service, model and schema layers.",
      "Designed a five-table PostgreSQL schema with indexed foreign keys and connection pooling.",
      "Implemented JWT authentication and bcrypt security.",
      "Added background processing and failure handling.",
    ],
    github: "https://github.com/Ayush-0103/ResumeForge-AI",
    visual: "layers",
  },
  {
    title: "ReconAgent+",
    category: "AI Exception Resolution Agent · Razorpay AI Buildathon 2026",
    description:
      "A multi-agent reconciliation system that cross-checks Razorpay, bank and ledger records, automatically resolving low-risk exceptions and escalating the rest.",
    technologies: ["Python", "FastAPI", "Pandas", "SQLite", "React", "LangGraph", "Razorpay API"],
    highlights: [
      "Developed payment reconciliation across Razorpay, bank and ledger records.",
      "Designed a multi-agent workflow for exception classification.",
      "Automated low-risk resolutions and escalated other cases for approval.",
      "Implemented verification checks and audit trails.",
    ],
    github: "https://github.com/Ayush-0103/Razorpay-ReconAgent",
    visual: "graph",
  },
  {
    title: "Missionaries and Cannibals Solver",
    category: "State-Space Search Application",
    description:
      "A classic AI search problem modelled as a graph and solved with breadth-first search, guaranteeing the shortest possible solution path.",
    technologies: ["Python", "Flask", "Breadth-First Search", "Object-Oriented Design"],
    highlights: [
      "Modelled the puzzle as a graph containing at most 32 states.",
      "Implemented BFS to guarantee the shortest solution.",
      "Achieved an 11-move solution.",
      "Used queues and visited sets to prevent repeated state expansion.",
    ],
    github: "https://github.com/Ayush-0103/Missionary-and-Cannibals",
    visual: "tree",
  },
  {
    title: "Planora",
    category: "Adaptive Study Planner Backend",
    description:
      "A backend service that indexes study material and generates an adaptive, personalised revision schedule using semantic retrieval.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "FAISS", "Sentence Transformers", "OpenAI API"],
    highlights: [
      "Developed a document indexing and query service.",
      "Implemented PDF chunking and embedding generation.",
      "Used FAISS for nearest-neighbour semantic retrieval.",
      "Built a rule-based adaptive scheduler.",
    ],
    github: "https://github.com/Ayush-0103/Planora",
    visual: "index",
  },
];

function ProjectVisual({ variant }: { variant: VisualVariant }) {
  return (
    <svg
      viewBox="0 0 400 140"
      className="h-full w-full"
      stroke="hsl(var(--border))"
      fill="none"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      {variant === "layers" && (
        <>
          <rect x="40" y="20" width="320" height="26" rx="4" className="stroke-border" />
          <rect x="40" y="57" width="320" height="26" rx="4" className="stroke-primary/50" />
          <rect x="40" y="94" width="320" height="26" rx="4" className="stroke-border" />
        </>
      )}
      {variant === "graph" && (
        <>
          <circle cx="70" cy="70" r="10" className="stroke-primary/60" />
          <circle cx="200" cy="30" r="10" className="stroke-border" />
          <circle cx="200" cy="110" r="10" className="stroke-border" />
          <circle cx="330" cy="70" r="10" className="stroke-primary/60" />
          <path d="M80 70 L190 32 M80 70 L190 108 M210 30 L320 68 M210 110 L320 72" />
        </>
      )}
      {variant === "tree" && (
        <>
          <circle cx="200" cy="24" r="9" className="stroke-primary/60" />
          <circle cx="110" cy="70" r="9" className="stroke-border" />
          <circle cx="200" cy="70" r="9" className="stroke-border" />
          <circle cx="290" cy="70" r="9" className="stroke-border" />
          <circle cx="70" cy="116" r="9" className="stroke-border" />
          <circle cx="150" cy="116" r="9" className="stroke-primary/60" />
          <path d="M200 33 L112 62 M200 33 L200 61 M200 33 L288 62 M110 79 L72 108 M110 79 L148 108" />
        </>
      )}
      {variant === "index" && (
        <>
          <rect x="40" y="25" width="90" height="90" rx="4" className="stroke-border" />
          <circle cx="60" cy="48" r="3" className="stroke-primary/70" />
          <circle cx="85" cy="60" r="3" className="stroke-primary/70" />
          <circle cx="65" cy="80" r="3" className="stroke-primary/70" />
          <circle cx="100" cy="90" r="3" className="stroke-border" />
          <path d="M150 70 L250 70" strokeDasharray="4 4" />
          <rect x="260" y="35" width="100" height="70" rx="4" className="stroke-primary/50" />
          <path d="M280 55 H340 M280 70 H340 M280 85 H320" />
        </>
      )}
    </svg>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <StaggerItem className="card-surface flex h-full flex-col overflow-hidden">
      <div className="flex h-36 items-center justify-center border-b border-border bg-surface px-6">
        <ProjectVisual variant={project.visual} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-1.5 font-mono text-xs uppercase tracking-wider text-primary">
          {project.category}
        </p>
        <h3 className="mb-3 text-xl font-semibold text-foreground">{project.title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mb-5 space-y-2">
          {project.highlights.map((point, i) => (
            <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Github size={16} />
            GitHub
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </StaggerItem>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative">
      <div className="section-container border-t border-border">
        <FadeIn>
          <p className="section-eyebrow">
            <span className="text-border">04</span> / Projects
          </p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of backend, AI and systems projects — each built end-to-end.
          </p>
        </FadeIn>

        <StaggerGroup className="grid gap-8 md:grid-cols-2">
          {projectsData.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
