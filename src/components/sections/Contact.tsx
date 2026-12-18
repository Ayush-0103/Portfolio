import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/button";

const contactInfo = {
  email: "saxenaayush0103@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayush-saxena-ab36a432a/",
  github: "https://github.com/Ayush-0103",
};

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(contactInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative">
      <div className="section-container border-t border-border">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow justify-center">
            <span className="text-border">09</span> / Contact
          </p>
          <h2 className="section-title">Let&apos;s Build Something Together.</h2>
          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-muted-foreground">
            I&apos;m always interested in connecting with developers, exploring interesting
            technical problems and discussing opportunities in software engineering and AI.
          </p>

          <div className="mb-8 flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3.5">
            <Mail size={16} className="text-primary" />
            <span className="font-mono text-sm text-foreground">{contactInfo.email}</span>
            <button
              onClick={handleCopy}
              aria-label="Copy email address"
              className="ml-1 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
            >
              {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a href={`mailto:${contactInfo.email}`}>
                <Mail size={16} className="mr-2" />
                Email Me
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border hover:border-primary/50">
              <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
                <Github size={16} className="mr-2" />
                GitHub
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border hover:border-primary/50">
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={16} className="mr-2" />
                LinkedIn
              </a>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
