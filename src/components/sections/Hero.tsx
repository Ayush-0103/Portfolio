import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const techStrip = ["Python", "Java", "C++", "FastAPI", "PostgreSQL", "React", "LangGraph"];

const terminalLines = [
  { prompt: "$", text: "whoami" },
  { output: true, text: "ayush_saxena — backend & ai engineer" },
  { prompt: "$", text: "status --current" },
  { output: true, text: "AI Engineer Intern @ Idealabs" },
  { prompt: "$", text: "focus" },
  { output: true, text: '["backend systems", "scalable apis", "agentic ai"]' },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function TerminalCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
      className="card-surface w-full max-w-md overflow-hidden"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-primary/50" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">system.sh</span>
      </div>
      <div className="space-y-2.5 px-5 py-6 font-mono text-[13px] leading-relaxed">
        {terminalLines.map((line, i) =>
          line.prompt ? (
            <p key={i} className="text-foreground">
              <span className="text-primary">{line.prompt}</span> {line.text}
            </p>
          ) : (
            <p key={i} className="pl-4 text-muted-foreground">
              {line.text}
            </p>
          )
        )}
        <p className="pt-1 text-foreground">
          <span className="text-primary">$</span>{" "}
          <span className="inline-block h-4 w-2 translate-y-0.5 bg-primary animate-blink" />
        </p>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-16">
      <div className="section-container w-full !py-16 sm:!py-20">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 font-mono text-sm text-primary"
            >
              Hi, I&apos;m Ayush Saxena.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Building Software.
              <br />
              <span className="text-primary">Engineering Intelligent Systems.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I&apos;m a Computer Science undergraduate at SRM IST, focused on backend
              engineering, scalable software systems and AI-powered applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-border bg-card py-1.5 pl-1.5 pr-4 text-sm text-muted-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Currently: AI Engineer Intern @ Idealabs
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button
                size="lg"
                className="group bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => scrollToSection("projects")}
              >
                Explore My Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button asChild size="lg" variant="outline" className="border-border hover:border-primary/50">
                <a href="/Ayush_Saxena_Resume.pdf" download="Ayush_Saxena_Resume.pdf">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex items-center gap-5"
            >
              <a
                href="https://github.com/Ayush-0103"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/ayush-saxena-ab36a432a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:saxenaayush0103@gmail.com"
                aria-label="Email"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail size={20} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-6 font-mono text-xs text-muted-foreground"
            >
              {techStrip.map((tech, i) => (
                <span key={tech} className="flex items-center gap-3">
                  {tech}
                  {i < techStrip.length - 1 && <span className="text-border">/</span>}
                </span>
              ))}
            </motion.div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <TerminalCard />
          </div>
        </div>
      </div>
    </section>
  );
}
