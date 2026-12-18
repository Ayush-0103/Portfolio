import {
  Binary,
  Box,
  Cloud,
  Container,
  Database,
  Gauge,
  GitBranch,
  Github,
  Globe,
  Layers,
  MessagesSquare,
  Network,
  Puzzle,
  Search,
  ServerCog,
  Sparkles,
  Terminal,
} from "lucide-react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/FadeIn";
import {
  CppIcon,
  JavaIcon,
  JavaScriptIcon,
  MySqlIcon,
  NextjsIcon,
  PythonIcon,
  ReactIcon,
  TypeScriptIcon,
} from "@/components/icons/TechIcons";

interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: <PythonIcon /> },
      { name: "Java", icon: <JavaIcon /> },
      { name: "C++", icon: <CppIcon /> },
      { name: "JavaScript", icon: <JavaScriptIcon /> },
      { name: "TypeScript", icon: <TypeScriptIcon /> },
      { name: "SQL", icon: <Database size={22} /> },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "FastAPI", icon: <ServerCog size={22} /> },
      { name: "Flask", icon: <Layers size={22} /> },
      { name: "SQLAlchemy", icon: <Database size={22} /> },
      { name: "REST APIs", icon: <Globe size={22} /> },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React", icon: <ReactIcon /> },
      { name: "Next.js", icon: <NextjsIcon /> },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: <Database size={22} /> },
      { name: "MySQL", icon: <MySqlIcon /> },
      { name: "SQLite", icon: <Database size={22} /> },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "LangGraph", icon: <GitBranch size={22} /> },
      { name: "Scikit-learn", icon: <Sparkles size={22} /> },
      { name: "LLM Integration", icon: <MessagesSquare size={22} /> },
      { name: "FAISS", icon: <Search size={22} /> },
      { name: "Sentence Transformers", icon: <Binary size={22} /> },
    ],
  },
  {
    title: "Computer Science Fundamentals",
    skills: [
      { name: "Data Structures & Algorithms", icon: <Network size={22} /> },
      { name: "Object-Oriented Design", icon: <Box size={22} /> },
      { name: "Operating Systems", icon: <Terminal size={22} /> },
      { name: "Complexity Analysis", icon: <Gauge size={22} /> },
      { name: "Problem Solving", icon: <Puzzle size={22} /> },
    ],
  },
  {
    title: "Development Tools & Cloud",
    skills: [
      { name: "Git", icon: <GitBranch size={22} /> },
      { name: "GitHub", icon: <Github size={22} /> },
      { name: "Docker", icon: <Container size={22} /> },
      { name: "Linux (RHEL)", icon: <Terminal size={22} /> },
      { name: "Oracle Cloud Infrastructure", icon: <Cloud size={22} /> },
    ],
  },
];

function SkillTile({ skill }: { skill: Skill }) {
  return (
    <div className="flex flex-col items-center gap-2.5 rounded-lg border border-transparent px-2 py-3 text-center transition-colors duration-200 hover:border-border hover:bg-surface">
      <div className="text-foreground/80">{skill.icon}</div>
      <span className="text-xs leading-tight text-muted-foreground">{skill.name}</span>
    </div>
  );
}

function SkillCategoryCard({ category }: { category: SkillCategory }) {
  return (
    <StaggerItem className="card-surface p-6">
      <h3 className="mb-5 font-mono text-xs uppercase tracking-wider text-primary">
        {category.title}
      </h3>
      <div className="grid grid-cols-3 gap-1 sm:grid-cols-4">
        {category.skills.map((skill) => (
          <SkillTile key={skill.name} skill={skill} />
        ))}
      </div>
    </StaggerItem>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="section-container border-t border-border">
        <FadeIn>
          <p className="section-eyebrow">
            <span className="text-border">02</span> / Skills
          </p>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Languages, frameworks and tools I use to design, build and ship software.
          </p>
        </FadeIn>

        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <SkillCategoryCard key={category.title} category={category} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
